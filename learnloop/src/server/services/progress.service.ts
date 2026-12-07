import "server-only";

import type { Types } from "mongoose";

import type { CompleteLessonResult } from "@/features/courses/types";
import { getVisibleStreak } from "@/features/habits/lib/streak";
import { XP_REWARDS } from "@/features/habits/lib/level";
import { getUserToday } from "../mappers/user.mapper";
import { Course } from "../models/course.model";
import { CourseModule } from "../models/course-module.model";
import { Lesson, type LessonDocument } from "../models/lesson.model";
import type { UserDocument } from "../models/user.model";
import { checkBadges, giveCourseAward, giveModuleAward, removeAward } from "./award.service";
import { addXpToday, recordLessonDone, recordLessonUndone } from "./habit.service";
import { findOwned } from "./ownership";

async function countUnfinished(filter: { moduleId?: Types.ObjectId; courseId?: Types.ObjectId }) {
  return Lesson.countDocuments({ ...filter, status: { $ne: "done" } });
}

/** Studying a lesson means the user has started the course, so a draft becomes active. */
async function startDraftCourse(lesson: LessonDocument) {
  await Course.updateOne({ _id: lesson.courseId, status: "draft" }, { status: "active" });
}

/** "YYYY-MM-DD" keys compare correctly as plain strings. */
function isOnOrBeforeDeadline(today: string, targetDate: string | null) {
  return targetDate !== null && today <= targetDate;
}

/** Marks the module (and maybe the course) complete if this lesson was the last one. */
async function completeParentsIfFinished(user: UserDocument, lesson: LessonDocument, today: string) {
  const courseModule = await CourseModule.findById(lesson.moduleId);
  const course = await Course.findById(lesson.courseId);
  if (!courseModule || !course) return { xp: 0, completedModule: null, courseCompleted: false };

  let xp = 0;
  let completedModule: CompleteLessonResult["completedModule"] = null;
  let courseCompleted = false;

  if (!courseModule.completedAt && (await countUnfinished({ moduleId: courseModule._id })) === 0) {
    // Adding a lesson re-opens a finished module but keeps its flag, so the bonus is only paid once.
    const alreadyGotBonus = courseModule.finishedOnTime;
    const finishedOnTime = alreadyGotBonus || isOnOrBeforeDeadline(today, courseModule.targetDate);
    courseModule.completedAt = new Date();
    courseModule.finishedOnTime = finishedOnTime;
    await courseModule.save();

    const award = await giveModuleAward(user, course, courseModule);
    completedModule = { id: courseModule.id, ...award, finishedOnTime };
    xp += XP_REWARDS.module;
    if (finishedOnTime && !alreadyGotBonus) xp += XP_REWARDS.moduleOnTime;
  }

  if (course.status !== "completed" && (await countUnfinished({ courseId: course._id })) === 0) {
    course.status = "completed";
    course.completedAt = new Date();
    await course.save();

    await giveCourseAward(user, course);
    courseCompleted = true;
    xp += XP_REWARDS.course;
  }

  return { xp, completedModule, courseCompleted };
}

export async function completeLesson(user: UserDocument, lessonId: string): Promise<CompleteLessonResult> {
  const lesson = await findOwned(Lesson, lessonId, user._id, "Lesson");
  const today = getUserToday(user);

  if (lesson.status === "done") {
    return {
      xpEarned: 0,
      streak: getVisibleStreak(user.streak, today),
      dailyGoalReached: false,
      completedModule: null,
      courseCompleted: false,
      newBadges: [],
    };
  }

  lesson.status = "done";
  lesson.completedAt = new Date();
  lesson.completedOn = today;
  await lesson.save();

  await startDraftCourse(lesson);
  const { goalJustMet } = await recordLessonDone(user, today);
  const parents = await completeParentsIfFinished(user, lesson, today);

  const xpEarned = XP_REWARDS.lesson + parents.xp;
  user.xp += xpEarned;
  await user.save();
  await addXpToday(user, today, xpEarned);

  const newBadges = await checkBadges(user);

  return {
    xpEarned,
    streak: getVisibleStreak(user.streak, today),
    dailyGoalReached: goalJustMet,
    completedModule: parents.completedModule,
    courseCompleted: parents.courseCompleted,
    newBadges,
  };
}

/** Undo "done". Takes back the XP, and the module or course award if it was just given. */
export async function uncompleteLesson(user: UserDocument, lessonId: string) {
  const lesson = await findOwned(Lesson, lessonId, user._id, "Lesson");
  if (lesson.status !== "done") return;

  if (lesson.completedOn) {
    await recordLessonUndone(user, lesson.completedOn);
  }

  lesson.status = "not_started";
  lesson.completedAt = null;
  lesson.completedOn = null;
  await lesson.save();

  let xpLost = XP_REWARDS.lesson;

  const courseModule = await CourseModule.findById(lesson.moduleId);
  if (courseModule?.completedAt) {
    if (courseModule.finishedOnTime) xpLost += XP_REWARDS.moduleOnTime;
    courseModule.completedAt = null;
    courseModule.finishedOnTime = false;
    await courseModule.save();
    await removeAward(user, "module", courseModule.id);
    xpLost += XP_REWARDS.module;
  }

  const course = await Course.findById(lesson.courseId);
  if (course?.status === "completed") {
    course.status = "active";
    course.completedAt = null;
    await course.save();
    await removeAward(user, "course", course.id);
    xpLost += XP_REWARDS.course;
  }

  user.xp = Math.max(0, user.xp - xpLost);
  await user.save();
}

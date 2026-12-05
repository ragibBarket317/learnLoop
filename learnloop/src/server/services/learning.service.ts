import "server-only";

import { Course, type CourseDocument } from "../models/course.model";
import { CourseModule } from "../models/course-module.model";
import { Lesson } from "../models/lesson.model";
import type { UserDocument } from "../models/user.model";
import { findOwned } from "./ownership";

async function getCoursesToCheck(user: UserDocument, courseId?: string) {
  if (courseId) return [await findOwned(Course, courseId, user._id, "Course")];
  return Course.find({ userId: user._id, status: "active" }).sort({ createdAt: 1 });
}

async function describeNextLesson(course: CourseDocument) {
  const lesson = await Lesson.findOne({ courseId: course._id, status: { $ne: "done" } }).sort({
    order: 1,
  });
  if (!lesson) return null;

  const courseModule = await CourseModule.findById(lesson.moduleId);
  if (!courseModule) return null;

  const [moduleNumber, lessonNumber, totalLessons] = await Promise.all([
    CourseModule.countDocuments({ courseId: course._id, order: { $lte: courseModule.order } }),
    Lesson.countDocuments({ courseId: course._id, order: { $lte: lesson.order } }),
    Lesson.countDocuments({ courseId: course._id }),
  ]);

  return { course, courseModule, moduleNumber, lesson, lessonNumber, totalLessons };
}

/**
 * The first unfinished lesson. Without a course id it looks through
 * active courses in the order they were added.
 */
export async function findNextLesson(user: UserDocument, courseId?: string) {
  const courses = await getCoursesToCheck(user, courseId);

  for (const course of courses) {
    const next = await describeNextLesson(course);
    if (next) return next;
  }

  return null;
}

/** Notes from the last finished lessons, so a new chat can pick up where the last one stopped. */
export async function getRecentNotes(user: UserDocument, courseId: string, limit = 3) {
  return Lesson.find({
    userId: user._id,
    courseId,
    status: "done",
    notes: { $ne: "" },
  })
    .sort({ completedAt: -1 })
    .limit(limit);
}

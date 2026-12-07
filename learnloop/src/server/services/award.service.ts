import "server-only";

import { BADGES, isBadgeEarned, type BadgeStats } from "@/features/awards/lib/badge-definitions";
import { pickNextBadge } from "@/features/awards/lib/next-badge";
import type { Award as AwardDto, Badge } from "@/features/awards/types";
import type { Types } from "mongoose";

import { getDateKeyInTimeZone } from "@/lib/dates";
import { Award, type AwardDocument, type AwardFields } from "../models/award.model";
import type { CourseDocument } from "../models/course.model";
import { CourseModule, type CourseModuleDocument } from "../models/course-module.model";
import { Lesson } from "../models/lesson.model";
import type { UserDocument } from "../models/user.model";
import { createNotification } from "./notification.service";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

function toAwardDto(award: AwardDocument, timeZone: string): AwardDto {
  return {
    id: award.id,
    type: award.type === "course" ? "course" : "module",
    title: award.title,
    courseTitle: award.courseTitle,
    lessonsCount: award.lessonsCount,
    daysTaken: award.daysTaken,
    earnedAt: getDateKeyInTimeZone(award.earnedAt, timeZone),
  };
}

/** Days from the first finished lesson to now, counting both ends. */
async function countDaysTaken(filter: { moduleId?: Types.ObjectId; courseId?: Types.ObjectId }) {
  const firstLesson = await Lesson.findOne({ ...filter, status: "done" }).sort({ completedAt: 1 });
  if (!firstLesson?.completedAt) return 1;

  return Math.floor((Date.now() - firstLesson.completedAt.getTime()) / DAY_IN_MS) + 1;
}

type NewAward = {
  type: AwardFields["type"];
  key: string;
  refId?: string;
  title: string;
  courseTitle?: string;
  lessonsCount?: number;
  daysTaken?: number;
};

/** Saves the award once. Returns true only the first time. */
async function saveAward(user: UserDocument, award: NewAward) {
  const { type, key, refId = "", ...details } = award;

  const result = await Award.updateOne(
    { userId: user._id, type, key, refId },
    { $setOnInsert: { ...details, earnedAt: new Date() } },
    { upsert: true },
  );

  return result.upsertedCount > 0;
}

export async function giveModuleAward(
  user: UserDocument,
  course: CourseDocument,
  courseModule: CourseModuleDocument,
) {
  const lessonsCount = await Lesson.countDocuments({ moduleId: courseModule._id });

  const isNew = await saveAward(user, {
    type: "module",
    key: "module",
    refId: courseModule.id,
    title: courseModule.title,
    courseTitle: course.title,
    lessonsCount,
    daysTaken: await countDaysTaken({ moduleId: courseModule._id }),
  });

  if (isNew) {
    await createNotification(user, {
      type: "award",
      title: "মডিউল খতম! 🏆",
      body: `${course.title} কোর্সের "${courseModule.title}" শেষ করে ফেলেছ।`,
      href: "/awards",
      dedupeKey: `award:module:${courseModule.id}`,
    });
  }

  return { title: courseModule.title, lessonsCount };
}

export async function giveCourseAward(user: UserDocument, course: CourseDocument) {
  const isNew = await saveAward(user, {
    type: "course",
    key: "course",
    refId: course.id,
    title: course.title,
    courseTitle: course.title,
    lessonsCount: await Lesson.countDocuments({ courseId: course._id }),
    daysTaken: await countDaysTaken({ courseId: course._id }),
  });

  if (isNew) {
    await createNotification(user, {
      type: "award",
      title: "পুরো কোর্স শেষ! 🎓",
      body: `${course.title}-এর সব লেসন শেষ। তুমি তো লিজেন্ড!`,
      href: "/awards",
      dedupeKey: `award:course:${course.id}`,
    });
  }
}

export async function removeAward(user: UserDocument, type: "module" | "course", refId: string) {
  await Award.deleteOne({ userId: user._id, type, refId });
}

async function getBadgeStats(user: UserDocument): Promise<BadgeStats> {
  const [lessonsDone, modulesDone, modulesOnTime, coursesDone] = await Promise.all([
    Lesson.countDocuments({ userId: user._id, status: "done" }),
    Award.countDocuments({ userId: user._id, type: "module" }),
    CourseModule.countDocuments({ userId: user._id, finishedOnTime: true, completedAt: { $ne: null } }),
    Award.countDocuments({ userId: user._id, type: "course" }),
  ]);

  return { lessonsDone, modulesDone, modulesOnTime, coursesDone, longestStreak: user.streak.longest };
}

/** The badge the user is closest to earning, or null when they have them all. */
export async function getNextBadge(user: UserDocument) {
  const [stats, earned] = await Promise.all([
    getBadgeStats(user),
    Award.find({ userId: user._id, type: "badge" }).select("key"),
  ]);

  return pickNextBadge(
    stats,
    earned.map((award) => award.key),
  );
}

/** Gives every badge the user has earned but doesn't have yet. Returns the new ones. */
export async function checkBadges(user: UserDocument) {
  const stats = await getBadgeStats(user);
  const newBadges: string[] = [];

  for (const badge of BADGES) {
    if (!isBadgeEarned(badge, stats)) continue;

    const isNew = await saveAward(user, { type: "badge", key: badge.key, title: badge.title });
    if (!isNew) continue;

    newBadges.push(badge.title);
    await createNotification(user, {
      type: "award",
      title: `নতুন ব্যাজ: ${badge.title} 🏅`,
      body: badge.description,
      href: "/awards",
      dedupeKey: `badge:${badge.key}`,
    });
  }

  return newBadges;
}

export async function listBadges(user: UserDocument): Promise<Badge[]> {
  const earned = await Award.find({ userId: user._id, type: "badge" });

  return BADGES.map((badge) => {
    const award = earned.find((item) => item.key === badge.key);

    return {
      key: badge.key,
      title: badge.title,
      description: badge.description,
      icon: badge.icon,
      earnedAt: award ? getDateKeyInTimeZone(award.earnedAt, user.timezone) : undefined,
    };
  });
}

export async function listAwards(user: UserDocument) {
  const awards = await Award.find({ userId: user._id, type: { $in: ["module", "course"] } }).sort({
    earnedAt: -1,
  });

  return awards.map((award) => toAwardDto(award, user.timezone));
}

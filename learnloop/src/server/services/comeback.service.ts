import "server-only";

import { getVisibleStreak } from "@/features/habits/lib/streak";
import { daysBetween, getDateKeyInTimeZone } from "@/lib/dates";
import { comebackEmail, type ComebackEmailInput, type ComebackNextLesson } from "../email/comeback-email";
import { sendEmail } from "../email/send-email";
import { Course } from "../models/course.model";
import { DailyActivity } from "../models/daily-activity.model";
import { Lesson } from "../models/lesson.model";
import { Notification, type NotificationDocument } from "../models/notification.model";
import type { UserDocument } from "../models/user.model";
import { findNextLesson } from "./learning.service";
import { createNotification } from "./notification.service";

// Missed days that get a come-back message. Daily at first, when it matters most, then spaced out.
const COMEBACK_DAYS = [1, 2, 3, 5, 7, 10, 14, 21, 30];

export type Comeback = {
  notification: NotificationDocument;
  email: ComebackEmailInput;
};

/** Whole days without a lesson before today. Negative when the user learned today. */
async function countMissedDays(user: UserDocument, today: string) {
  const lastActiveDay = await DailyActivity.findOne({ userId: user._id, lessonsDone: { $gt: 0 } }).sort({
    date: -1,
  });
  const since = lastActiveDay?.date ?? getDateKeyInTimeZone(user.createdAt, user.timezone);

  return daysBetween(since, today) - 1;
}

async function describeNextLesson(user: UserDocument, today: string): Promise<ComebackNextLesson | null> {
  const next = await findNextLesson(user);
  if (!next) return null;

  const [lessonsDone, lessonsTotal] = await Promise.all([
    Lesson.countDocuments({ moduleId: next.courseModule._id, status: "done" }),
    Lesson.countDocuments({ moduleId: next.courseModule._id }),
  ]);
  const targetDate = next.courseModule.targetDate;

  return {
    courseId: next.course.id,
    courseTitle: next.course.title,
    moduleNumber: next.moduleNumber,
    moduleTitle: next.courseModule.title,
    lessonTitle: next.lesson.title,
    moduleLessonsDone: lessonsDone,
    moduleLessonsTotal: lessonsTotal,
    moduleDaysLeft: targetDate ? daysBetween(today, targetDate) : null,
  };
}

function describeGap(missedDays: number) {
  return `${missedDays} দিন কোনো লেসন হয়নি।`;
}

/**
 * A come-back reminder for a user who has been away on one of the COMEBACK_DAYS.
 * It takes the place of the daily reminder (same dedupeKey), so the user still gets one reminder a day.
 */
export async function createComebackReminder(user: UserDocument, today: string): Promise<Comeback | null> {
  const hasActiveCourse = await Course.exists({ userId: user._id, status: "active" });
  if (!hasActiveCourse) return null;

  const missedDays = await countMissedDays(user, today);
  if (!COMEBACK_DAYS.includes(missedDays)) return null;

  const next = await describeNextLesson(user, today);

  const notification = await createNotification(user, {
    type: "reminder",
    title: missedDays === 1 ? "দুইবার মিস করা চলবে না! 🙅" : "কোর্সটা তোমাকে মিস করছে 🥹",
    body: next ? `${describeGap(missedDays)} পরের লেসন: ${next.lessonTitle}` : describeGap(missedDays),
    href: next ? `/courses/${next.courseId}` : "/dashboard",
    dedupeKey: `daily:${today}`,
  });
  if (!notification) return null;

  return {
    notification,
    email: {
      name: user.name,
      missedDays,
      today,
      motivation: user.motivation ?? "",
      streak: { current: getVisibleStreak(user.streak, today), longest: user.streak.longest },
      next,
      otherReminders: [],
    },
  };
}

/** Sends the Bangla come-back email. Other reminders of the day go at the bottom of it. */
export async function sendComebackEmail(
  user: UserDocument,
  comeback: Comeback,
  notifications: NotificationDocument[],
) {
  if (!user.notifications.emailEnabled) return;

  const otherReminders = notifications
    .filter((item) => !item._id.equals(comeback.notification._id))
    .map((item) => ({ title: item.title, body: item.body }));

  const result = await sendEmail(user, comebackEmail({ ...comeback.email, otherReminders }));
  if (!result.ok) return;

  await Notification.updateMany(
    { _id: { $in: notifications.map((item) => item._id) } },
    { emailedAt: new Date() },
  );
}

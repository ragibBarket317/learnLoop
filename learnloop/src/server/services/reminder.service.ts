import "server-only";

import { getVisibleStreak } from "@/features/habits/lib/streak";
import { addDays, daysBetween } from "@/lib/dates";
import { sendEmail } from "../email/send-email";
import { reminderDigestEmail, weeklyReportEmail } from "../email/templates";
import { getUserToday } from "../mappers/user.mapper";
import { Course } from "../models/course.model";
import { CourseModule } from "../models/course-module.model";
import { DailyActivity } from "../models/daily-activity.model";
import { Lesson } from "../models/lesson.model";
import { Notification, type NotificationDocument } from "../models/notification.model";
import { User, type UserDocument } from "../models/user.model";
import { createNotification } from "./notification.service";

const DUE_SOON_DAYS = 2;
const OVERDUE_REMINDER_DAYS = [1, 3, 7];

async function createDailyReminder(user: UserDocument, today: string) {
  const hasActiveCourse = await Course.exists({ userId: user._id, status: "active" });
  if (!hasActiveCourse) return null;

  const activity = await DailyActivity.findOne({ userId: user._id, date: today });
  if (activity && activity.lessonsDone >= user.dailyGoal) return null;

  const streak = getVisibleStreak(user.streak, today);
  const body =
    streak > 0
      ? `Finish today's lesson to keep your ${streak}-day streak.`
      : "One lesson today starts a new streak.";

  return createNotification(user, {
    type: "reminder",
    title: "Today's lesson is waiting",
    body,
    href: "/dashboard",
    dedupeKey: `daily:${today}`,
  });
}

async function createDeadlineReminders(user: UserDocument, today: string) {
  const activeCourses = await Course.find({ userId: user._id, status: "active" });
  const modules = await CourseModule.find({
    courseId: { $in: activeCourses.map((course) => course._id) },
    completedAt: null,
    targetDate: { $ne: null },
  });

  const created: NotificationDocument[] = [];

  for (const courseModule of modules) {
    const daysLeft = daysBetween(today, courseModule.targetDate!);
    const isDueSoon = daysLeft >= 0 && daysLeft <= DUE_SOON_DAYS;
    const isOverdueReminderDay = OVERDUE_REMINDER_DAYS.includes(-daysLeft);
    if (!isDueSoon && !isOverdueReminderDay) continue;

    const lessonsLeft = await Lesson.countDocuments({
      moduleId: courseModule._id,
      status: { $ne: "done" },
    });
    const href = `/courses/${courseModule.courseId.toString()}`;

    const notification = isDueSoon
      ? await createNotification(user, {
          type: "deadline",
          title: "Module deadline is close",
          body: `${lessonsLeft} lessons left in "${courseModule.title}". Due ${daysLeft === 0 ? "today" : `in ${daysLeft} days`}.`,
          href,
          dedupeKey: `deadline-soon:${courseModule.id}:${today}`,
        })
      : await createNotification(user, {
          type: "deadline",
          title: "Deadline passed",
          body: `"${courseModule.title}" was due ${-daysLeft} days ago. ${lessonsLeft} lessons left.`,
          href,
          dedupeKey: `deadline-overdue:${courseModule.id}:${-daysLeft}`,
        });

    if (notification) created.push(notification);
  }

  return created;
}

async function emailNotifications(user: UserDocument, notifications: NotificationDocument[]) {
  if (!user.notifications.emailEnabled || notifications.length === 0) return;

  const sent = await sendEmail({ to: user.email, ...reminderDigestEmail(user.name, notifications) });
  if (!sent) return;

  await Notification.updateMany(
    { _id: { $in: notifications.map((item) => item._id) } },
    { emailedAt: new Date() },
  );
}

/** Runs once a day from Vercel Cron. Creates reminders and sends one email per user. */
export async function runDailyReminders() {
  let usersReminded = 0;

  for await (const user of User.find()) {
    const today = getUserToday(user);
    const created: NotificationDocument[] = [];

    if (user.notifications.dailyReminder) {
      const reminder = await createDailyReminder(user, today);
      if (reminder) created.push(reminder);
    }

    if (user.notifications.deadlineAlerts) {
      created.push(...(await createDeadlineReminders(user, today)));
    }

    await emailNotifications(user, created);
    if (created.length > 0) usersReminded += 1;
  }

  return { usersReminded };
}

/** Runs once a week. Gives back the streak freeze and sends the weekly report. */
export async function runWeeklyReports() {
  let reportsSent = 0;

  for await (const user of User.find()) {
    user.streak.freezesLeft = 1;
    await user.save();

    if (!user.notifications.weeklyReport) continue;

    const today = getUserToday(user);
    const days = await DailyActivity.find({
      userId: user._id,
      date: { $gte: addDays(today, -6), $lte: today },
    });

    const report = {
      lessons: days.reduce((sum, day) => sum + day.lessonsDone, 0),
      activeDays: days.filter((day) => day.lessonsDone > 0).length,
      streak: getVisibleStreak(user.streak, today),
      xp: user.xp,
    };

    const notification = await createNotification(user, {
      type: "report",
      title: "Your week in review",
      body: `${report.lessons} lessons on ${report.activeDays} days. Streak: ${report.streak} days.`,
      href: "/stats",
      dedupeKey: `weekly:${today}`,
    });

    if (notification && user.notifications.emailEnabled) {
      await sendEmail({ to: user.email, ...weeklyReportEmail(user.name, report) });
      reportsSent += 1;
    }
  }

  return { reportsSent };
}

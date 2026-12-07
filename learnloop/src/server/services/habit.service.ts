import "server-only";

import { getStreakAfterGoal } from "@/features/habits/lib/streak";
import type { DailyActivity as DailyActivityDto } from "@/features/habits/types";
import { addDays } from "@/lib/dates";
import { getUserToday } from "../mappers/user.mapper";
import { DailyActivity } from "../models/daily-activity.model";
import type { UserDocument } from "../models/user.model";

/** Counts a finished lesson for today and updates the streak when the daily goal is reached. */
export async function recordLessonDone(user: UserDocument, today: string) {
  const activity = await DailyActivity.findOneAndUpdate(
    { userId: user._id, date: today },
    { $inc: { lessonsDone: 1 } },
    { upsert: true, returnDocument: "after" },
  );

  const goalJustMet = !activity.goalMet && activity.lessonsDone >= user.dailyGoal;

  if (goalJustMet) {
    activity.goalMet = true;
    await activity.save();
    user.streak = getStreakAfterGoal(user.streak, today);
  }

  return { goalJustMet };
}

/** Undo for a lesson that was finished on `date`. The streak stays as it is. */
export async function recordLessonUndone(user: UserDocument, date: string) {
  await DailyActivity.updateOne(
    { userId: user._id, date, lessonsDone: { $gt: 0 } },
    { $inc: { lessonsDone: -1 } },
  );
}

export async function addXpToday(user: UserDocument, today: string, xp: number) {
  await DailyActivity.updateOne({ userId: user._id, date: today }, { $inc: { xpEarned: xp } });
}

/** The last `days` days, oldest first. Days without activity are filled with zeros. */
export async function getActivity(user: UserDocument, days: number): Promise<DailyActivityDto[]> {
  const today = getUserToday(user);
  const firstDay = addDays(today, -(days - 1));

  const saved = await DailyActivity.find({
    userId: user._id,
    date: { $gte: firstDay, $lte: today },
  });

  const savedByDate = new Map(saved.map((day) => [day.date, day]));

  return Array.from({ length: days }, (_, index) => {
    const date = addDays(firstDay, index);
    const day = savedByDate.get(date);
    return { date, lessonsDone: day?.lessonsDone ?? 0, pagesRead: day?.pagesRead ?? 0 };
  });
}

export async function getTodayActivity(user: UserDocument) {
  const [today] = await getActivity(user, 1);
  return today;
}

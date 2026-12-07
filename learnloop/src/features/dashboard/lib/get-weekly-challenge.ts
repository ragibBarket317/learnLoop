import type { DailyActivity } from "@/features/habits/types";
import type { WeeklyChallenge } from "../types";

const DAYS_PER_WEEK = 7;
// With no lessons in the week before, beating "0" would be too easy to feel like a challenge.
const MIN_TARGET = 3;

function sumLessons(days: DailyActivity[]) {
  return days.reduce((sum, day) => sum + day.lessonsDone, 0);
}

/**
 * "Beat last week": the last 7 days against the 7 days before them.
 * `days` are the last 14 days, oldest first.
 */
export function getWeeklyChallenge(days: DailyActivity[]): WeeklyChallenge {
  const thisWeek = sumLessons(days.slice(-DAYS_PER_WEEK));
  const lastWeek = sumLessons(days.slice(-DAYS_PER_WEEK * 2, -DAYS_PER_WEEK));
  const target = Math.max(lastWeek + 1, MIN_TARGET);

  return {
    thisWeek,
    lastWeek,
    target,
    beaten: thisWeek >= target,
  };
}

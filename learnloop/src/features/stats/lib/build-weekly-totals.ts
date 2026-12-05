import { formatDate } from "@/lib/dates";
import type { DailyActivity } from "@/features/habits/types";

export type WeeklyTotal = {
  week: string;
  lessons: number;
  totalLessons: number;
};

export function buildWeeklyTotals(activity: DailyActivity[], weekCount: number) {
  const recentDays = activity.slice(-weekCount * 7);
  const totals: WeeklyTotal[] = [];
  let runningTotal = 0;

  for (let start = 0; start < recentDays.length; start += 7) {
    const week = recentDays.slice(start, start + 7);
    const lessons = week.reduce((sum, day) => sum + day.lessonsDone, 0);
    runningTotal += lessons;

    totals.push({
      week: formatDate(week[0].date),
      lessons,
      totalLessons: runningTotal,
    });
  }

  return totals;
}

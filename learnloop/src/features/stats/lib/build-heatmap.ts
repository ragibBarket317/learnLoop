import { parseDateKey } from "@/lib/dates";
import type { DailyActivity } from "@/features/habits/types";

export type HeatmapCell = DailyActivity & {
  level: 0 | 1 | 2 | 3 | 4;
};

function getLevel(lessonsDone: number): HeatmapCell["level"] {
  if (lessonsDone === 0) return 0;
  if (lessonsDone === 1) return 1;
  if (lessonsDone === 2) return 2;
  if (lessonsDone === 3) return 3;
  return 4;
}

/**
 * Groups days into weeks (columns) that start on Sunday,
 * the same layout as the GitHub contribution graph.
 */
export function buildHeatmapWeeks(activity: DailyActivity[]) {
  const weeks: (HeatmapCell | null)[][] = [];
  let currentWeek: (HeatmapCell | null)[] = [];

  const firstDay = activity[0] ? parseDateKey(activity[0].date).getDay() : 0;
  for (let i = 0; i < firstDay; i++) currentWeek.push(null);

  for (const day of activity) {
    currentWeek.push({ ...day, level: getLevel(day.lessonsDone) });

    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) weeks.push(currentWeek);

  return weeks;
}

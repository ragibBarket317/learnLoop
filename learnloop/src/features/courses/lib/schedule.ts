import { addDays, daysBetween } from "@/lib/dates";

/**
 * Spreads module deadlines between two dates.
 * Bigger modules get more days, because time is split by lesson count.
 * Returns one "YYYY-MM-DD" target date per module.
 */
export function scheduleModules(lessonCounts: number[], startDate: string, endDate: string) {
  const totalDays = Math.max(daysBetween(startDate, endDate), lessonCounts.length);
  const totalLessons = lessonCounts.reduce((sum, count) => sum + count, 0) || 1;

  let lessonsSoFar = 0;

  return lessonCounts.map((count) => {
    lessonsSoFar += count;
    const dayOffset = Math.round((lessonsSoFar / totalLessons) * totalDays);
    return addDays(startDate, dayOffset);
  });
}

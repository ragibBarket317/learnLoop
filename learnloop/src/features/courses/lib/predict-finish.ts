import { addDays, daysBetween } from "@/lib/dates";
import type { Course } from "../types";

/** Only recent days count, so the prediction follows the user's current speed. */
export const PACE_WINDOW_DAYS = 14;

export type LearningPace = {
  lessonsPerDay: number;
  source: "recent" | "daily_goal";
};

export type FinishPrediction = {
  courseDate: string | null;
  moduleDates: Record<string, string>;
};

/** Lessons per day in this course over the last two weeks. Falls back to the daily goal. */
export function getLearningPace(course: Course, today: string, dailyGoal: number): LearningPace {
  const windowStart = addDays(today, -(PACE_WINDOW_DAYS - 1));

  const recentDays: string[] = [];
  for (const courseModule of course.modules) {
    for (const lesson of courseModule.lessons) {
      const day = lesson.completedAt;
      if (day && day >= windowStart && day <= today) recentDays.push(day);
    }
  }

  if (recentDays.length === 0) {
    return { lessonsPerDay: Math.max(dailyGoal, 1), source: "daily_goal" };
  }

  // Measure from the first study day in the window, so a course started
  // three days ago isn't averaged over fourteen.
  const firstDay = recentDays.reduce((earliest, day) => (day < earliest ? day : earliest));
  const daysMeasured = daysBetween(firstDay, today) + 1;

  return { lessonsPerDay: recentDays.length / daysMeasured, source: "recent" };
}

function daysNeeded(lessons: number, lessonsPerDay: number) {
  return Math.max(Math.ceil(lessons / lessonsPerDay) - 1, 0);
}

/** Expected finish date of the course and of every unfinished module, lesson by lesson in order. */
export function predictFinishDates(
  course: Course,
  lessonsPerDay: number,
  today: string,
): FinishPrediction {
  const moduleDates: Record<string, string> = {};
  let lessonsLeft = 0;

  for (const courseModule of course.modules) {
    const leftInModule = courseModule.lessons.filter((lesson) => lesson.status !== "done").length;
    if (leftInModule === 0) continue;

    lessonsLeft += leftInModule;
    moduleDates[courseModule.id] = addDays(today, daysNeeded(lessonsLeft, lessonsPerDay));
  }

  const courseDate = lessonsLeft === 0 ? null : addDays(today, daysNeeded(lessonsLeft, lessonsPerDay));

  return { courseDate, moduleDates };
}

/** "2.5" lessons a day, or "0.3" for slow weeks. */
export function formatPace(lessonsPerDay: number) {
  return String(Number(lessonsPerDay.toFixed(1)));
}

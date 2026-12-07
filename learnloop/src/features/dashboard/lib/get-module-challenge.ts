import { getModuleProgress, getNextLesson } from "@/features/courses/lib/progress";
import type { Course } from "@/features/courses/types";
import { daysUntil } from "@/lib/dates";
import type { ModuleChallenge } from "../types";

/** The module the user is working on, framed as a race against its deadline. */
export function getModuleChallenge(course: Course): ModuleChallenge | null {
  const next = getNextLesson(course);
  if (!next) return null;

  const { done, total } = getModuleProgress(next.module);
  const lessonsLeft = total - done;
  const base = {
    courseId: course.id,
    courseTitle: course.title,
    moduleNumber: next.moduleNumber,
    moduleTitle: next.module.title,
    lessonsDone: done,
    lessonsTotal: total,
    lessonsLeft,
  };

  if (!next.module.targetDate) return { ...base, state: "no_deadline" };

  const daysLeft = daysUntil(next.module.targetDate);
  if (daysLeft < 0) return { ...base, state: "overdue", daysLeft };

  // Today counts as a day to learn, so a deadline today still leaves one day.
  const lessonsPerDay = Math.ceil(lessonsLeft / (daysLeft + 1));
  return { ...base, state: "racing", daysLeft, lessonsPerDay };
}

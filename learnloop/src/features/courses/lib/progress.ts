import { daysUntil } from "@/lib/dates";
import type { Course, DeadlineState, Module, NextLesson } from "../types";

const DUE_SOON_DAYS = 3;

export function getPercent(done: number, total: number) {
  if (total === 0) return 0;
  return Math.round((done / total) * 100);
}

export function getModuleProgress(module: Module) {
  const total = module.lessons.length;
  const done = module.lessons.filter((lesson) => lesson.status === "done").length;

  return { done, total, percent: getPercent(done, total) };
}

export function getCourseProgress(course: Course) {
  const lessons = course.modules.flatMap((module) => module.lessons);
  const total = lessons.length;
  const done = lessons.filter((lesson) => lesson.status === "done").length;

  return { done, total, remaining: total - done, percent: getPercent(done, total) };
}

export function isModuleComplete(module: Module) {
  return module.lessons.every((lesson) => lesson.status === "done");
}

export function getNextLesson(course: Course): NextLesson | null {
  for (const [index, module] of course.modules.entries()) {
    const lesson = module.lessons.find((item) => item.status !== "done");

    if (lesson) {
      return { lesson, module, moduleNumber: index + 1 };
    }
  }

  return null;
}

export function getUpcomingLessons(course: Course, count: number) {
  return course.modules
    .flatMap((module) => module.lessons)
    .filter((lesson) => lesson.status !== "done")
    .slice(0, count);
}

export function getDeadlineState(module: Module): DeadlineState {
  if (isModuleComplete(module)) return "done";
  if (!module.targetDate) return "none";

  const days = daysUntil(module.targetDate);

  if (days < 0) return "overdue";
  if (days <= DUE_SOON_DAYS) return "due_soon";
  return "on_track";
}

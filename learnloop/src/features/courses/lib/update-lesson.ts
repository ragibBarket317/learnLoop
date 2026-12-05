import { toDateKey } from "@/lib/dates";
import type { Course, Lesson } from "../types";

export function updateLesson(course: Course, lessonId: string, changes: Partial<Lesson>): Course {
  return {
    ...course,
    modules: course.modules.map((module) => ({
      ...module,
      lessons: module.lessons.map((lesson) =>
        lesson.id === lessonId ? { ...lesson, ...changes } : lesson,
      ),
    })),
  };
}

export function getToggledLessonChanges(lesson: Lesson): Partial<Lesson> {
  if (lesson.status === "done") {
    return { status: "not_started", completedAt: undefined };
  }

  return { status: "done", completedAt: toDateKey(new Date()) };
}

export function findLesson(course: Course, lessonId: string) {
  for (const courseModule of course.modules) {
    const lesson = courseModule.lessons.find((item) => item.id === lessonId);
    if (lesson) return { lesson, module: courseModule };
  }

  return null;
}

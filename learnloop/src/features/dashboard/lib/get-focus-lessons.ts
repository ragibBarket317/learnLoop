import type { Course } from "@/features/courses/types";
import type { FocusLesson } from "../types";

export function getFocusLessons(course: Course, count: number): FocusLesson[] {
  const lessons: FocusLesson[] = [];

  course.modules.forEach((module, index) => {
    module.lessons
      .filter((lesson) => lesson.status !== "done")
      .forEach((lesson) => {
        lessons.push({
          id: lesson.id,
          title: lesson.title,
          moduleTitle: module.title,
          moduleNumber: index + 1,
        });
      });
  });

  return lessons.slice(0, count);
}

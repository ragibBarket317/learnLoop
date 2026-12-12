import { api } from "@/lib/api-client";
import type { AddLessonFileInput, CreateModuleInput, ImportCourseInput, UpdateCourseInput } from "./schemas";
import type { CompleteLessonResult, Course, Lesson } from "./types";

export function importCourse(input: ImportCourseInput) {
  return api<{ course: Course }>("/courses", { method: "POST", body: input });
}

export function updateCourse(courseId: string, input: UpdateCourseInput) {
  return api<{ course: Course }>(`/courses/${courseId}`, { method: "PATCH", body: input });
}

export function deleteCourse(courseId: string) {
  return api(`/courses/${courseId}`, { method: "DELETE" });
}

export function autoScheduleCourse(courseId: string) {
  return api<{ course: Course }>(`/courses/${courseId}/auto-schedule`, { method: "POST" });
}

export function completeLesson(lessonId: string) {
  return api<CompleteLessonResult>(`/lessons/${lessonId}/complete`, { method: "POST" });
}

export function uncompleteLesson(lessonId: string) {
  return api(`/lessons/${lessonId}/uncomplete`, { method: "POST" });
}

export function addModule(courseId: string, input: CreateModuleInput) {
  return api<{ moduleId: string }>(`/courses/${courseId}/modules`, { method: "POST", body: input });
}

export function renameModule(moduleId: string, title: string) {
  return api(`/modules/${moduleId}`, { method: "PATCH", body: { title } });
}

export function deleteModule(moduleId: string) {
  return api(`/modules/${moduleId}`, { method: "DELETE" });
}

export function addLesson(moduleId: string, title: string) {
  return api(`/modules/${moduleId}/lessons`, { method: "POST", body: { title } });
}

export function renameLesson(lessonId: string, title: string) {
  return api(`/lessons/${lessonId}`, { method: "PATCH", body: { title } });
}

export function deleteLesson(lessonId: string) {
  return api(`/lessons/${lessonId}`, { method: "DELETE" });
}

export function saveLessonNotes(lessonId: string, notes: string) {
  return api(`/lessons/${lessonId}`, { method: "PATCH", body: { notes } });
}

export function addLessonFile(lessonId: string, input: AddLessonFileInput) {
  return api<{ lesson: Lesson }>(`/lessons/${lessonId}/files`, { method: "POST", body: input });
}

export function deleteLessonFile(lessonId: string, fileId: string) {
  return api<{ lesson: Lesson }>(`/lessons/${lessonId}/files/${fileId}`, { method: "DELETE" });
}

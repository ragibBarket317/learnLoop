import "server-only";

import type { Course, Lesson, LessonFile, Module } from "@/features/courses/types";
import type { CourseDocument } from "../models/course.model";
import type { CourseModuleDocument } from "../models/course-module.model";
import type { LessonDocument, LessonFileFields } from "../models/lesson.model";

export function toLessonDto(lesson: LessonDocument): Lesson {
  return {
    id: lesson.id,
    title: lesson.title,
    status: lesson.status,
    completedAt: lesson.completedOn ?? undefined,
    notes: lesson.notes || undefined,
    files: (lesson.files ?? []).map(toLessonFileDto),
  };
}

function toLessonFileDto(file: LessonFileFields): LessonFile {
  return {
    id: file._id.toString(),
    publicId: file.publicId,
    version: file.version,
    cloudName: file.cloudName,
    format: file.format,
    pages: file.pages,
    bytes: file.bytes,
    originalName: file.originalName,
    uploadedAt: file.uploadedAt.toISOString(),
  };
}

function toModuleDto(courseModule: CourseModuleDocument, lessons: LessonDocument[]): Module {
  return {
    id: courseModule.id,
    title: courseModule.title,
    targetDate: courseModule.targetDate ?? undefined,
    lessons: lessons
      .filter((lesson) => lesson.moduleId.equals(courseModule._id))
      .map(toLessonDto),
  };
}

export function toCourseDto(
  course: CourseDocument,
  modules: CourseModuleDocument[],
  lessons: LessonDocument[],
): Course {
  return {
    id: course.id,
    title: course.title,
    author: course.author ?? undefined,
    sourceUrl: course.sourceUrl ?? undefined,
    status: course.status,
    startDate: course.startDate,
    targetEndDate: course.targetEndDate ?? undefined,
    modules: modules
      .filter((courseModule) => courseModule.courseId.equals(course._id))
      .map((courseModule) => toModuleDto(courseModule, lessons)),
  };
}

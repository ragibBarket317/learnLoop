import "server-only";

import type { UpdateLessonInput } from "@/features/courses/schemas";
import { CourseModule } from "../models/course-module.model";
import { Lesson } from "../models/lesson.model";
import type { UserDocument } from "../models/user.model";
import { deleteFilesOfLessons } from "./lesson-file.service";
import { findOwned } from "./ownership";

export async function addLesson(user: UserDocument, moduleId: string, title: string) {
  const courseModule = await findOwned(CourseModule, moduleId, user._id, "Module");
  const lastLesson = await Lesson.findOne({ moduleId: courseModule._id }).sort({ order: -1 });

  // A new lesson means the module is no longer complete.
  if (courseModule.completedAt) {
    courseModule.completedAt = null;
    await courseModule.save();
  }

  return Lesson.create({
    userId: user._id,
    courseId: courseModule.courseId,
    moduleId: courseModule._id,
    title,
    order: lastLesson ? lastLesson.order + 1 : 0,
  });
}

export async function updateLesson(user: UserDocument, lessonId: string, input: UpdateLessonInput) {
  const lesson = await findOwned(Lesson, lessonId, user._id, "Lesson");

  if (input.title !== undefined) lesson.title = input.title;
  if (input.notes !== undefined) lesson.notes = input.notes;

  await lesson.save();
  return lesson;
}

export async function deleteLesson(user: UserDocument, lessonId: string) {
  const lesson = await findOwned(Lesson, lessonId, user._id, "Lesson");
  await deleteFilesOfLessons(user, { _id: lesson._id });
  await lesson.deleteOne();
}

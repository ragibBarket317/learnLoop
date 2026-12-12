import "server-only";

import type { CreateModuleInput, UpdateModuleInput } from "@/features/courses/schemas";
import { Course } from "../models/course.model";
import { CourseModule } from "../models/course-module.model";
import { Lesson } from "../models/lesson.model";
import type { UserDocument } from "../models/user.model";
import { deleteFilesOfLessons } from "./lesson-file.service";
import { findOwned } from "./ownership";

export async function addModule(user: UserDocument, courseId: string, input: CreateModuleInput) {
  const course = await findOwned(Course, courseId, user._id, "Course");
  const lastModule = await CourseModule.findOne({ courseId: course._id }).sort({ order: -1 });

  const courseModule = await CourseModule.create({
    userId: user._id,
    courseId: course._id,
    title: input.title,
    order: lastModule ? lastModule.order + 1 : 0,
  });

  const lessons = input.lessons ?? [];
  if (lessons.length > 0) {
    await Lesson.insertMany(
      lessons.map((lessonTitle, index) => ({
        userId: user._id,
        courseId: course._id,
        moduleId: courseModule._id,
        title: lessonTitle,
        order: index,
      })),
    );
  }

  return courseModule;
}

export async function updateModule(user: UserDocument, moduleId: string, input: UpdateModuleInput) {
  const courseModule = await findOwned(CourseModule, moduleId, user._id, "Module");

  if (input.title !== undefined) courseModule.title = input.title;
  if (input.targetDate !== undefined) courseModule.targetDate = input.targetDate;

  await courseModule.save();
  return courseModule;
}

export async function deleteModule(user: UserDocument, moduleId: string) {
  const courseModule = await findOwned(CourseModule, moduleId, user._id, "Module");

  await deleteFilesOfLessons(user, { moduleId: courseModule._id });
  await Lesson.deleteMany({ moduleId: courseModule._id });
  await courseModule.deleteOne();
}

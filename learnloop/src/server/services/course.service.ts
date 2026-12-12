import "server-only";

import type { ImportCourseInput, UpdateCourseInput } from "@/features/courses/schemas";
import { scheduleModules } from "@/features/courses/lib/schedule";
import { badRequest } from "../http/app-error";
import { toCourseDto } from "../mappers/course.mapper";
import { getUserToday } from "../mappers/user.mapper";
import { Course, type CourseDocument } from "../models/course.model";
import { CourseModule } from "../models/course-module.model";
import { Lesson } from "../models/lesson.model";
import type { UserDocument } from "../models/user.model";
import { deleteFilesOfLessons } from "./lesson-file.service";
import { findOwned } from "./ownership";

export async function listCourses(user: UserDocument, status?: CourseDocument["status"]) {
  const courseFilter = status ? { userId: user._id, status } : { userId: user._id };

  const courses = await Course.find(courseFilter).sort({ createdAt: 1 });
  if (courses.length === 0) return [];

  // Load modules and lessons only for the listed courses, not every course the user ever added.
  const courseIds = courses.map((course) => course._id);
  const [modules, lessons] = await Promise.all([
    CourseModule.find({ courseId: { $in: courseIds } }).sort({ order: 1 }),
    Lesson.find({ courseId: { $in: courseIds } }).sort({ order: 1 }),
  ]);

  return courses.map((course) => toCourseDto(course, modules, lessons));
}

export async function getCourse(user: UserDocument, courseId: string) {
  const course = await findOwned(Course, courseId, user._id, "Course");

  const [modules, lessons] = await Promise.all([
    CourseModule.find({ courseId: course._id }).sort({ order: 1 }),
    Lesson.find({ courseId: course._id }).sort({ order: 1 }),
  ]);

  return toCourseDto(course, modules, lessons);
}

export async function importCourse(user: UserDocument, input: ImportCourseInput) {
  const course = await Course.create({
    userId: user._id,
    title: input.title,
    author: input.author || null,
    sourceUrl: input.sourceUrl || null,
    startDate: input.startDate || getUserToday(user),
    targetEndDate: input.targetEndDate || null,
    status: input.asDraft ? "draft" : "active",
  });

  const modules = await CourseModule.insertMany(
    input.modules.map((moduleInput, index) => ({
      userId: user._id,
      courseId: course._id,
      title: moduleInput.title,
      order: index,
    })),
  );

  let lessonOrder = 0;
  const lessons = input.modules.flatMap((moduleInput, moduleIndex) =>
    moduleInput.lessons.map((lessonTitle) => ({
      userId: user._id,
      courseId: course._id,
      moduleId: modules[moduleIndex]._id,
      title: lessonTitle,
      order: lessonOrder++,
    })),
  );

  await Lesson.insertMany(lessons);

  if (course.targetEndDate) {
    await autoScheduleCourse(user, course.id);
  }

  return getCourse(user, course.id);
}

export async function updateCourse(user: UserDocument, courseId: string, input: UpdateCourseInput) {
  const course = await findOwned(Course, courseId, user._id, "Course");

  if (input.title !== undefined) course.title = input.title;
  if (input.author !== undefined) course.author = input.author || null;
  if (input.sourceUrl !== undefined) course.sourceUrl = input.sourceUrl || null;
  if (input.status !== undefined) course.status = input.status;
  if (input.targetEndDate !== undefined) course.targetEndDate = input.targetEndDate;

  await course.save();
  return getCourse(user, course.id);
}

export async function deleteCourse(user: UserDocument, courseId: string) {
  const course = await findOwned(Course, courseId, user._id, "Course");

  await deleteFilesOfLessons(user, { courseId: course._id });
  await Promise.all([
    Lesson.deleteMany({ courseId: course._id }),
    CourseModule.deleteMany({ courseId: course._id }),
  ]);
  await course.deleteOne();
}

/** Sets a target date on every unfinished module, from today until the course end date. */
export async function autoScheduleCourse(user: UserDocument, courseId: string) {
  const course = await findOwned(Course, courseId, user._id, "Course");
  if (!course.targetEndDate) throw badRequest("আগে কোর্স শেষ করার তারিখ ঠিক করো।");

  const modules = await CourseModule.find({ courseId: course._id, completedAt: null }).sort({
    order: 1,
  });

  const lessonCounts = await Promise.all(
    modules.map((courseModule) =>
      Lesson.countDocuments({ moduleId: courseModule._id, status: { $ne: "done" } }),
    ),
  );

  const today = getUserToday(user);
  const startDate = course.startDate > today ? course.startDate : today;
  const targetDates = scheduleModules(lessonCounts, startDate, course.targetEndDate);

  await Promise.all(
    modules.map((courseModule, index) =>
      CourseModule.updateOne({ _id: courseModule._id }, { targetDate: targetDates[index] }),
    ),
  );

  return getCourse(user, course.id);
}

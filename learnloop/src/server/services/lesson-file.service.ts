import "server-only";

import type { Types } from "mongoose";

import type { AddLessonFileInput } from "@/features/courses/schemas";
import { isAllowedLessonFormat, MAX_FILES_PER_LESSON } from "@/features/courses/lib/lesson-files";
import { badRequest, notFound } from "../http/app-error";
import { Lesson } from "../models/lesson.model";
import type { UserDocument } from "../models/user.model";
import { deleteUploadedFiles, getUploadedFile } from "./cloudinary.service";
import { findOwned } from "./ownership";

/** Which lessons: one lesson, all lessons of a module, or all lessons of a course. */
type LessonScope = { _id: Types.ObjectId } | { moduleId: Types.ObjectId } | { courseId: Types.ObjectId };

/** Adds a file the browser already uploaded to the user's Cloudinary account to a lesson. */
export async function addLessonFile(user: UserDocument, lessonId: string, input: AddLessonFileInput) {
  const lesson = await findOwned(Lesson, lessonId, user._id, "Lesson");

  if (lesson.files.length >= MAX_FILES_PER_LESSON) {
    throw badRequest(`একটা লেসনে সর্বোচ্চ ${MAX_FILES_PER_LESSON}টা ফাইল রাখা যায়। পুরনো কোনোটা মুছে জায়গা করো।`);
  }
  if (lesson.files.some((file) => file.publicId === input.publicId)) {
    throw badRequest("এই ফাইলটা আগেই এই লেসনে আছে।");
  }

  const uploaded = await getUploadedFile(user, input.publicId);

  // The browser can be tricked into uploading anything, so the real format is checked here.
  if (!isAllowedLessonFormat(uploaded.format)) {
    await deleteUploadedFiles(user, [uploaded.publicId]);
    throw badRequest("লেসনে শুধু PDF বা ছবি (JPG, PNG, WEBP, GIF) রাখা যায়। Word বা স্লাইড হলে PDF করে দাও।");
  }

  lesson.files.push({ ...uploaded, originalName: input.originalName, uploadedAt: new Date() });
  await lesson.save();
  return lesson;
}

/** Deletes the file on Cloudinary first, so it is never removed here while it stays there. */
export async function deleteLessonFile(user: UserDocument, lessonId: string, fileId: string) {
  const lesson = await findOwned(Lesson, lessonId, user._id, "Lesson");
  const file = lesson.files.id(fileId);
  if (!file) throw notFound("ফাইলটা খুঁজে পাওয়া গেল না। পেজটা রিফ্রেশ করে দেখো।");

  await deleteUploadedFiles(user, [file.publicId]);
  file.deleteOne();
  await lesson.save();
  return lesson;
}

/**
 * Deletes the Cloudinary files of every lesson the filter matches. Called before lessons,
 * modules or courses are deleted, so their files don't stay behind on Cloudinary.
 */
export async function deleteFilesOfLessons(user: UserDocument, filter: LessonScope) {
  const lessons = await Lesson.find({ ...filter, userId: user._id, "files.0": { $exists: true } });
  const publicIds = lessons.flatMap((lesson) => lesson.files.map((file) => file.publicId));

  await deleteUploadedFiles(user, publicIds);
}

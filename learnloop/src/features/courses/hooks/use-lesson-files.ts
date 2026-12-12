"use client";

import { useState } from "react";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/api-client";
import { FREE_PLAN_LIMIT_BYTES, uploadToCloudinary } from "@/lib/cloudinary-upload";
import { addLessonFile, deleteLessonFile } from "../api";
import { isAllowedLessonUpload } from "../lib/lesson-files";
import type { LessonFile } from "../types";

type UploadState = { current: number; total: number; percent: number };

/** Uploads files to the user's Cloudinary account and keeps them with one lesson. */
export function useLessonFiles(lessonId: string, onFilesChange: (files: LessonFile[]) => void) {
  const [upload, setUpload] = useState<UploadState | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function uploadOne(file: File) {
    if (!isAllowedLessonUpload(file)) {
      toast.error(`"${file.name}" চলবে না। শুধু PDF বা ছবি (JPG, PNG, WEBP, GIF) দাও।`);
      return;
    }
    if (file.size > FREE_PLAN_LIMIT_BYTES) {
      toast.error(`"${file.name}" 10 MB-র বেশি মোটা, Cloudinary-র ফ্রি প্ল্যান নেবে না। ছোট করে দাও।`);
      return;
    }

    const uploaded = await uploadToCloudinary(file, (percent) =>
      setUpload((state) => (state ? { ...state, percent } : state)),
    );
    const { lesson } = await addLessonFile(lessonId, uploaded);
    onFilesChange(lesson.files);
    toast.success(`"${file.name}" রেখে দিলাম, রিভিশনের সময় পাবে 📎`);
  }

  async function uploadFiles(files: File[]) {
    try {
      for (const [index, file] of files.entries()) {
        setUpload({ current: index + 1, total: files.length, percent: 0 });
        await uploadOne(file);
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setUpload(null);
    }
  }

  async function removeFile(fileId: string) {
    setDeletingId(fileId);
    try {
      const { lesson } = await deleteLessonFile(lessonId, fileId);
      onFilesChange(lesson.files);
      toast.success("ফাইলটা মুছে দিলাম 🗑️");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setDeletingId(null);
    }
  }

  return { upload, deletingId, uploadFiles, removeFile };
}

"use client";

import { useState } from "react";

import { uploadPdf } from "../api";

/** Cloudinary's free plan refuses image uploads (PDFs count as images) above 10 MB. */
export const FREE_PLAN_LIMIT_BYTES = 10 * 1024 * 1024;

export function usePdfUpload() {
  const [progress, setProgress] = useState<number | null>(null);

  async function upload(file: File) {
    setProgress(0);
    try {
      return await uploadPdf(file, setProgress);
    } finally {
      setProgress(null);
    }
  }

  return { upload, progress, isUploading: progress !== null };
}

export function isPdf(file: File) {
  return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
}

export function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

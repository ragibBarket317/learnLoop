"use client";

import { useState } from "react";

import { uploadToCloudinary } from "@/lib/cloudinary-upload";

export function usePdfUpload() {
  const [progress, setProgress] = useState<number | null>(null);

  async function upload(file: File) {
    setProgress(0);
    try {
      return await uploadToCloudinary(file, setProgress);
    } finally {
      setProgress(null);
    }
  }

  return { upload, progress, isUploading: progress !== null };
}

export function isPdf(file: File) {
  return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
}

import type { LessonFile } from "../types";

/** Formats Cloudinary turns into page images, so they can be read in the app without downloads. */
export const LESSON_FILE_FORMATS = ["pdf", "jpg", "png", "webp", "gif"] as const;

/** What the file picker offers. HEIC and Word files are left out: Cloudinary's free plan can't show them. */
export const LESSON_FILE_ACCEPT = "application/pdf,.pdf,image/jpeg,image/png,image/webp,image/gif";

export const MAX_FILES_PER_LESSON = 20;

export function isAllowedLessonFormat(format: string) {
  return (LESSON_FILE_FORMATS as readonly string[]).includes(format);
}

export function isAllowedLessonUpload(file: File) {
  const accepted = LESSON_FILE_ACCEPT.split(",");
  const extension = `.${file.name.split(".").pop()?.toLowerCase() ?? ""}`;
  return accepted.includes(file.type) || [".pdf", ".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(extension);
}

export function isPdfFile(file: LessonFile) {
  return file.format === "pdf";
}

/**
 * One image per page: Cloudinary renders each PDF page as a JPG, so the user's account
 * doesn't need "Allow delivery of PDF and ZIP files" turned on.
 */
export function getLessonPageImageUrls(file: LessonFile, width: number) {
  const base = `https://res.cloudinary.com/${file.cloudName}/image/upload`;

  if (!isPdfFile(file)) {
    return [`${base}/w_${width},c_limit,q_auto,f_auto/v${file.version}/${file.publicId}.${file.format}`];
  }

  return Array.from({ length: file.pages }, (_, index) => {
    const transform = `pg_${index + 1},w_${width},c_limit,q_auto,f_auto`;
    return `${base}/${transform}/v${file.version}/${file.publicId}.jpg`;
  });
}

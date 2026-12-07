import { z } from "zod";

const title = z.string().trim().min(1, "বইয়ের নামটা দাও।").max(300, "নাম ৩০০ অক্ষরের মধ্যে রাখো।");
const pagesPerSection = z.number().int().min(1, "কমপক্ষে ১ পৃষ্ঠা।").max(200, "সর্বোচ্চ ২০০ পৃষ্ঠা।");
const publicId = z.string().trim().min(1).max(300);
const originalName = z.string().trim().max(300).default("");

export const createBookSchema = z.object({
  title,
  author: z.string().trim().max(200).optional().or(z.literal("")),
  pagesPerSection: pagesPerSection.default(10),
  publicId,
  originalName,
});

export const addBookFileSchema = z.object({ publicId, originalName });

export const updateBookSchema = z.object({
  title: title.optional(),
  author: z.string().trim().max(200).optional(),
  status: z.enum(["reading", "paused", "finished"]).optional(),
  pagesPerSection: pagesPerSection.optional(),
});

export const saveProgressSchema = z.object({
  page: z.number().int().min(1),
});

export type CreateBookInput = z.infer<typeof createBookSchema>;
export type AddBookFileInput = z.infer<typeof addBookFileSchema>;
export type UpdateBookInput = z.infer<typeof updateBookSchema>;

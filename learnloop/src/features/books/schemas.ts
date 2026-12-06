import { z } from "zod";

const title = z.string().trim().min(1, "Enter a title.").max(300, "Keep the title under 300 characters.");
const pagesPerSection = z.number().int().min(1, "At least 1 page.").max(200, "At most 200 pages.");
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

import { z } from "zod";

const dateKey = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "তারিখটা 2026-12-31 এর মতো করে দাও।");
export const OUTLINE_LIMITS = {
  titleLength: 300,
  modulesPerCourse: 300,
  lessonsPerModule: 1000,
} as const;

const title = z
  .string()
  .trim()
  .min(1, "একটা নাম তো দাও!")
  .max(OUTLINE_LIMITS.titleLength, `নাম ${OUTLINE_LIMITS.titleLength} অক্ষরের মধ্যে রাখো, উপন্যাস না 😅`);
const optionalText = z.string().trim().max(500).optional().or(z.literal(""));

const lessonList = z
  .array(title)
  .max(
    OUTLINE_LIMITS.lessonsPerModule,
    `একটা মডিউলে সর্বোচ্চ ${OUTLINE_LIMITS.lessonsPerModule}টা লেসন। ভাগ করে কয়েকটা মডিউল বানাও।`,
  );

export const importCourseSchema = z.object({
  title,
  author: optionalText,
  sourceUrl: z.url("https:// দিয়ে শুরু হওয়া পুরো লিংকটা দাও।").optional().or(z.literal("")),
  startDate: dateKey.optional().or(z.literal("")),
  targetEndDate: dateKey.optional().or(z.literal("")),
  asDraft: z.boolean().optional(),
  modules: z
    .array(z.object({ title, lessons: lessonList }))
    .min(1, "অন্তত একটা মডিউল তো লাগবে!")
    .max(
      OUTLINE_LIMITS.modulesPerCourse,
      `একটা কোর্সে সর্বোচ্চ ${OUTLINE_LIMITS.modulesPerCourse}টা মডিউল।`,
    ),
});

/** "মডিউল 3, লেসন 12: নাম 300 অক্ষরের মধ্যে রাখো…" */
export function describeImportIssue(error: z.ZodError) {
  const issue = error.issues[0];
  if (!issue) return "কোর্সের তথ্যগুলো একবার মিলিয়ে দেখো।";

  const [field, moduleIndex, part, lessonIndex] = issue.path;
  let where = "";

  if (field === "title") where = "কোর্সের নাম";
  if (field === "modules" && typeof moduleIndex === "number") {
    where = `মডিউল ${moduleIndex + 1}`;
    if (part === "lessons" && typeof lessonIndex === "number") {
      where += `, লেসন ${lessonIndex + 1}`;
    }
  }

  return where ? `${where}: ${issue.message}` : issue.message;
}

export const updateCourseSchema = z.object({
  title: title.optional(),
  author: optionalText,
  sourceUrl: z.url().optional().or(z.literal("")),
  status: z.enum(["draft", "active", "paused", "completed"]).optional(),
  targetEndDate: dateKey.nullable().optional(),
});

export const createModuleSchema = z.object({
  title,
  lessons: lessonList.optional(),
});

export const updateModuleSchema = z.object({
  title: title.optional(),
  targetDate: dateKey.nullable().optional(),
});

export const createLessonSchema = z.object({ title });

export const updateLessonSchema = z.object({
  title: title.optional(),
  notes: z.string().max(5000).optional(),
});

export const addLessonFileSchema = z.object({
  publicId: z.string().trim().min(1).max(300),
  originalName: z.string().trim().max(300).default(""),
});

export type ImportCourseInput = z.infer<typeof importCourseSchema>;
export type UpdateCourseInput = z.infer<typeof updateCourseSchema>;
export type CreateModuleInput = z.infer<typeof createModuleSchema>;
export type UpdateModuleInput = z.infer<typeof updateModuleSchema>;
export type UpdateLessonInput = z.infer<typeof updateLessonSchema>;
export type AddLessonFileInput = z.infer<typeof addLessonFileSchema>;

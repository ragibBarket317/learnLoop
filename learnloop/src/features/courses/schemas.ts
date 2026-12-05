import { z } from "zod";

const dateKey = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a date like 2026-12-31.");
export const OUTLINE_LIMITS = {
  titleLength: 300,
  modulesPerCourse: 300,
  lessonsPerModule: 1000,
} as const;

const title = z
  .string()
  .trim()
  .min(1, "Enter a title.")
  .max(OUTLINE_LIMITS.titleLength, `Keep titles under ${OUTLINE_LIMITS.titleLength} characters.`);
const optionalText = z.string().trim().max(500).optional().or(z.literal(""));

const lessonList = z
  .array(title)
  .max(
    OUTLINE_LIMITS.lessonsPerModule,
    `A module can have up to ${OUTLINE_LIMITS.lessonsPerModule} lessons. Split it into more modules.`,
  );

export const importCourseSchema = z.object({
  title,
  author: optionalText,
  sourceUrl: z.url("Enter a full link starting with https://").optional().or(z.literal("")),
  startDate: dateKey.optional().or(z.literal("")),
  targetEndDate: dateKey.optional().or(z.literal("")),
  asDraft: z.boolean().optional(),
  modules: z
    .array(z.object({ title, lessons: lessonList }))
    .min(1, "Add at least one module.")
    .max(
      OUTLINE_LIMITS.modulesPerCourse,
      `A course can have up to ${OUTLINE_LIMITS.modulesPerCourse} modules.`,
    ),
});

/** "Module 3, lesson 12: Keep titles under 300 characters." */
export function describeImportIssue(error: z.ZodError) {
  const issue = error.issues[0];
  if (!issue) return "Check the course details.";

  const [field, moduleIndex, part, lessonIndex] = issue.path;
  let where = "";

  if (field === "title") where = "Course name";
  if (field === "modules" && typeof moduleIndex === "number") {
    where = `Module ${moduleIndex + 1}`;
    if (part === "lessons" && typeof lessonIndex === "number") {
      where += `, lesson ${lessonIndex + 1}`;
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

export type ImportCourseInput = z.infer<typeof importCourseSchema>;
export type UpdateCourseInput = z.infer<typeof updateCourseSchema>;
export type CreateModuleInput = z.infer<typeof createModuleSchema>;
export type UpdateModuleInput = z.infer<typeof updateModuleSchema>;
export type UpdateLessonInput = z.infer<typeof updateLessonSchema>;

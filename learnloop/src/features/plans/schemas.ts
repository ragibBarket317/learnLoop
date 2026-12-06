import { z } from "zod";

export const PLAN_LIMITS = {
  titleLength: 300,
  goalLength: 1000,
  contextLength: 20000,
  gateLength: 1000,
  logLength: 5000,
  milestonesPerPlan: 100,
  tasksPerMilestone: 200,
} as const;

const dateKey = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a date like 2026-12-31.");
const optionalDate = dateKey.optional().or(z.literal(""));

const title = z
  .string()
  .trim()
  .min(1, "Enter a title.")
  .max(PLAN_LIMITS.titleLength, `Keep titles under ${PLAN_LIMITS.titleLength} characters.`);

const gate = z.string().trim().max(PLAN_LIMITS.gateLength).optional().or(z.literal(""));
const goal = z.string().trim().max(PLAN_LIMITS.goalLength);
const context = z
  .string()
  .trim()
  .max(PLAN_LIMITS.contextLength, "Keep the context under 20,000 characters.");
const weeklyHours = z.number().min(0).max(168).nullable();

const taskList = z
  .array(title)
  .max(PLAN_LIMITS.tasksPerMilestone, `A milestone can have up to ${PLAN_LIMITS.tasksPerMilestone} tasks.`);

export const milestoneInputSchema = z.object({
  title,
  gate,
  targetDate: optionalDate,
  tasks: taskList.default([]),
});

export const createPlanSchema = z.object({
  title,
  goal: goal.default(""),
  context: context.default(""),
  startDate: optionalDate,
  targetDate: optionalDate,
  weeklyHours: weeklyHours.optional(),
  milestones: z
    .array(milestoneInputSchema)
    .min(1, "Add at least one milestone.")
    .max(PLAN_LIMITS.milestonesPerPlan, `A plan can have up to ${PLAN_LIMITS.milestonesPerPlan} milestones.`),
});

export const updatePlanSchema = z.object({
  title: title.optional(),
  goal: goal.optional(),
  context: context.optional(),
  status: z.enum(["active", "paused", "completed", "archived"]).optional(),
  targetDate: dateKey.nullable().optional(),
  weeklyHours: weeklyHours.optional(),
});

export const updateMilestoneSchema = z.object({
  title: title.optional(),
  gate: z.string().trim().max(PLAN_LIMITS.gateLength).optional(),
  targetDate: dateKey.nullable().optional(),
  done: z.boolean().optional(),
});

export const createTasksSchema = z.object({
  tasks: taskList.min(1, "Add at least one task."),
});

export const updateTaskSchema = z.object({
  title: title.optional(),
  status: z.enum(["todo", "doing", "done"]).optional(),
});

export const createLogSchema = z.object({
  kind: z.enum(["decision", "update", "checkin", "note"]),
  text: z
    .string()
    .trim()
    .min(1, "Write something first.")
    .max(PLAN_LIMITS.logLength, "Keep an entry under 5,000 characters."),
});

export type MilestoneInput = z.infer<typeof milestoneInputSchema>;
export type CreatePlanInput = z.infer<typeof createPlanSchema>;
export type UpdatePlanInput = z.infer<typeof updatePlanSchema>;
export type UpdateMilestoneInput = z.infer<typeof updateMilestoneSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type CreateLogInput = z.infer<typeof createLogSchema>;

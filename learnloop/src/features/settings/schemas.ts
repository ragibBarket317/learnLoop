import { z } from "zod";

export const updateProfileSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(80).optional(),
  email: z.email("Enter a valid email address.").trim().toLowerCase().optional(),
  timezone: z.string().min(1).optional(),
  dailyGoal: z.number().int().min(1).max(10).optional(),
  notifications: z
    .object({
      dailyReminder: z.boolean(),
      deadlineAlerts: z.boolean(),
      weeklyReport: z.boolean(),
      emailEnabled: z.boolean(),
    })
    .partial()
    .optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

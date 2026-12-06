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

export const cloudinaryCredentialsSchema = z.object({
  cloudName: z
    .string()
    .trim()
    .min(1, "Enter your cloud name.")
    .max(100)
    .regex(/^[a-z0-9_-]+$/i, "The cloud name has only letters, numbers, - and _."),
  apiKey: z.string().trim().min(1, "Enter your API key.").max(100),
  apiSecret: z.string().trim().min(1, "Enter your API secret.").max(200),
});

export type CloudinaryCredentialsInput = z.infer<typeof cloudinaryCredentialsSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

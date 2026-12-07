import { z } from "zod";

export const MOTIVATION_MAX_LENGTH = 160;
// Long enough for a detailed approach, short enough to send with every lesson.
export const TEACHING_STYLE_MAX_LENGTH = 2000;

export const teachingStyleSchema = z
  .string()
  .trim()
  .max(TEACHING_STYLE_MAX_LENGTH, `${TEACHING_STYLE_MAX_LENGTH} অক্ষরের মধ্যে রাখো।`);

export const updateProfileSchema = z.object({
  name: z.string().trim().min(1, "নামটা তো দাও!").max(80).optional(),
  email: z.email("ঠিকঠাক একটা ইমেইল দাও তো।").trim().toLowerCase().optional(),
  timezone: z.string().min(1).optional(),
  dailyGoal: z.number().int().min(1).max(10).optional(),
  motivation: z
    .string()
    .trim()
    .max(MOTIVATION_MAX_LENGTH, `${MOTIVATION_MAX_LENGTH} অক্ষরের মধ্যে রাখো।`)
    .optional(),
  teachingStyle: teachingStyleSchema.optional(),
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
    .min(1, "cloud name টা দাও।")
    .max(100)
    .regex(/^[a-z0-9_-]+$/i, "cloud name-এ শুধু ইংরেজি অক্ষর, সংখ্যা, - আর _ থাকে।"),
  apiKey: z.string().trim().min(1, "API key টা দাও।").max(100),
  apiSecret: z.string().trim().min(1, "API secret টা দাও।").max(200),
});

// Resend's free plan sends from this address until you verify your own domain.
export const DEFAULT_EMAIL_FROM = "LearnLoop <onboarding@resend.dev>";

// Either "hello@example.com" or "LearnLoop <hello@example.com>".
const FROM_PATTERN = /^([^\s@<>]+@[^\s@<>]+\.[^\s@<>]+|[^<>]+<[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+>)$/;

export const resendSettingsSchema = z.object({
  apiKey: z
    .string()
    .trim()
    .min(1, "Resend API key টা দাও।")
    .max(200)
    .startsWith("re_", "Resend API key শুরু হয় re_ দিয়ে। আবার কপি করে দেখো।"),
  from: z
    .string()
    .trim()
    .max(200)
    .regex(FROM_PATTERN, "From এভাবে লেখো: LearnLoop <hello@tomar-domain.com>"),
});

export type CloudinaryCredentialsInput = z.infer<typeof cloudinaryCredentialsSchema>;
export type ResendSettingsInput = z.infer<typeof resendSettingsSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

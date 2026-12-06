import "server-only";

import { z } from "zod";

const envSchema = z.object({
  MONGODB_URI: z.string().min(1, "MONGODB_URI is missing"),
  JWT_ACCESS_SECRET: z.string().min(32, "JWT_ACCESS_SECRET must be at least 32 characters"),
  JWT_REFRESH_SECRET: z.string().min(32, "JWT_REFRESH_SECRET must be at least 32 characters"),
  APP_URL: z.string().url().default("http://localhost:3000"),
  RESEND_API_KEY: z.string().optional(),
  EMAIL_FROM: z.string().default("LearnLoop <onboarding@resend.dev>"),
  CRON_SECRET: z.string().optional(),
  // Encrypts saved third-party keys (Cloudinary). Falls back to a key derived from JWT_REFRESH_SECRET.
  CREDENTIALS_SECRET: z.string().min(32, "CREDENTIALS_SECRET must be at least 32 characters").optional(),
});

let cachedEnv: z.infer<typeof envSchema> | null = null;

export function getEnv() {
  if (!cachedEnv) {
    cachedEnv = envSchema.parse(process.env);
  }

  return cachedEnv;
}

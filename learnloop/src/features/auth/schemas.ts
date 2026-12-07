import { z } from "zod";

const email = z.email("ঠিকঠাক একটা ইমেইল দাও তো।").trim().toLowerCase();
const password = z.string().min(8, "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।").max(100);

export const signupSchema = z.object({
  name: z.string().trim().min(1, "নামটা তো দাও!").max(80),
  email,
  password,
  timezone: z.string().optional(),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "পাসওয়ার্ড ছাড়া ঢোকা যাবে না 🔐"),
});

export const forgotPasswordSchema = z.object({
  email,
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, "এই রিসেট লিংকটা ঠিক নেই।"),
  password,
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "এখনকার পাসওয়ার্ডটা দাও।"),
  newPassword: password,
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

import type { Metadata } from "next";

import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export const metadata: Metadata = {
  title: "পাসওয়ার্ড ভুলে গেছি",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}

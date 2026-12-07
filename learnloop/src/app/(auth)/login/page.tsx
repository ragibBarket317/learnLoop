import type { Metadata } from "next";

import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "লগ ইন",
};

export default function LoginPage() {
  return <LoginForm />;
}

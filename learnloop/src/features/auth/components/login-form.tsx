"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { FormError } from "@/components/shared/form-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getErrorMessage } from "@/lib/api-client";
import { login } from "../api";
import { AuthFormHeader } from "./auth-form-header";
import { PasswordInput } from "./password-input";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setError(null);
    setIsSubmitting(true);

    try {
      await login({
        email: String(formData.get("email")),
        password: String(formData.get("password")),
      });
      router.push("/dashboard");
      router.refresh();
    } catch (loginError) {
      setError(getErrorMessage(loginError));
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <AuthFormHeader
        title="আবার দেখা হলো! 👋"
        description={
          <>
            নতুন নাকি?{" "}
            <Link href="/signup" className="font-medium text-primary hover:underline">
              অ্যাকাউন্ট খোলো
            </Link>
          </>
        }
      />
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormError message={error} />
        <div className="flex flex-col gap-2">
          <Label htmlFor="login-email">Email</Label>
          <Input id="login-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Password</Label>
            <Link href="/forgot-password" className="text-sm text-primary hover:underline">
              পাসওয়ার্ড ভুলে গেছ? 🤦
            </Link>
          </div>
          <PasswordInput
            id="login-password"
            name="password"
            autoComplete="current-password"
            required
          />
        </div>
        <Button type="submit" size="lg" className="mt-2" disabled={isSubmitting}>
          {isSubmitting ? "Logging in" : "Log in"}
        </Button>
      </form>
    </>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { FormError } from "@/components/shared/form-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getErrorMessage } from "@/lib/api-client";
import { signup } from "../api";
import { AuthFormHeader } from "./auth-form-header";
import { PasswordInput } from "./password-input";

export function SignupForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setError(null);
    setIsSubmitting(true);

    try {
      await signup({
        name: String(formData.get("name")),
        email: String(formData.get("email")),
        password: String(formData.get("password")),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      });
      router.push("/courses/new");
      router.refresh();
    } catch (signupError) {
      setError(getErrorMessage(signupError));
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <AuthFormHeader
        title="শেখার স্ট্রিক শুরু হোক আজই 🚀"
        description={
          <>
            আগেই অ্যাকাউন্ট আছে?{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">
              লগ ইন করো
            </Link>
          </>
        }
      />
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormError message={error} />
        <div className="flex flex-col gap-2">
          <Label htmlFor="signup-name">Name</Label>
          <Input id="signup-name" name="name" autoComplete="name" required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="signup-email">Email</Label>
          <Input id="signup-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="signup-password">Password</Label>
          <PasswordInput
            id="signup-password"
            name="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
          <p className="text-xs text-muted-foreground">কমপক্ষে ৮ অক্ষর। “12345678” দিলে কিন্তু রাগ করব 😤</p>
        </div>
        <Button type="submit" size="lg" className="mt-2" disabled={isSubmitting}>
          {isSubmitting ? "Creating account" : "Create account"}
        </Button>
      </form>
    </>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { FormError } from "@/components/shared/form-error";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { getErrorMessage } from "@/lib/api-client";
import { resetPassword } from "../api";
import { AuthFormHeader } from "./auth-form-header";
import { PasswordInput } from "./password-input";

type ResetPasswordFormProps = {
  token: string;
};

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password"));

    setError(null);
    setIsSubmitting(true);

    try {
      await resetPassword(token, password);
      toast.success("পাসওয়ার্ড বদলে গেছে! এবার নতুনটা দিয়ে লগ ইন করো, আর ভুলো না কিন্তু 😉");
      router.push("/login");
    } catch (resetError) {
      setError(getErrorMessage(resetError));
      setIsSubmitting(false);
    }
  }

  if (!token) {
    return (
      <AuthFormHeader
        title="এই লিংকটা আর কাজ করে না 😕"
        description={
          <Link href="/forgot-password" className="text-primary hover:underline">
            নতুন রিসেট লিংক চাও
          </Link>
        }
      />
    );
  }

  return (
    <>
      <AuthFormHeader title="নতুন পাসওয়ার্ড দাও" description="কমপক্ষে ৮ অক্ষর, আর এবার মনে রাখার মতো কিছু 🧠" />
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormError message={error} />
        <div className="flex flex-col gap-2">
          <Label htmlFor="new-password">New password</Label>
          <PasswordInput
            id="new-password"
            name="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>
        <Button type="submit" size="lg" className="mt-2" disabled={isSubmitting}>
          {isSubmitting ? "Saving" : "Save new password"}
        </Button>
      </form>
    </>
  );
}

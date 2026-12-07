"use client";

import Link from "next/link";
import { useState } from "react";
import { MailCheckIcon } from "lucide-react";

import { FormError } from "@/components/shared/form-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getErrorMessage } from "@/lib/api-client";
import { requestPasswordReset } from "../api";
import { AuthFormHeader } from "./auth-form-header";

export function ForgotPasswordForm() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));

    setError(null);
    setIsSubmitting(true);

    try {
      await requestPasswordReset(email);
      setSentTo(email);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setIsSubmitting(false);
    }
  }

  if (sentTo) {
    return (
      <div className="flex flex-col items-start gap-4">
        <MailCheckIcon className="size-10 text-primary" />
        <AuthFormHeader
          title="ইনবক্সে উঁকি দাও 📬"
          description={`${sentTo} দিয়ে অ্যাকাউন্ট থাকলে একটা রিসেট লিংক রওনা দিয়েছে। ৩০ মিনিট কাজ করবে, তাই দেরি কোরো না।`}
        />
        <Button variant="outline" asChild>
          <Link href="/login">Back to login</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <AuthFormHeader
        title="পাসওয়ার্ড ভুলে গেছ? হয়ই 😅"
        description="ইমেইলটা দাও, নতুন পাসওয়ার্ড বানানোর লিংক পাঠিয়ে দিচ্ছি।"
      />
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormError message={error} />
        <div className="flex flex-col gap-2">
          <Label htmlFor="reset-email">Email</Label>
          <Input id="reset-email" name="email" type="email" autoComplete="email" required />
        </div>
        <Button type="submit" size="lg" className="mt-2" disabled={isSubmitting}>
          {isSubmitting ? "Sending" : "Send reset link"}
        </Button>
        <Link href="/login" className="text-center text-sm text-primary hover:underline">
          Back to login
        </Link>
      </form>
    </>
  );
}

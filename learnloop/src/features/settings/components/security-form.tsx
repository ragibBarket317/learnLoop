"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { PasswordInput } from "@/features/auth/components/password-input";
import { changePassword, logoutEverywhere } from "../api";
import { useSave } from "../hooks/use-save";

export function SecurityForm() {
  const router = useRouter();
  const { save, isSaving } = useSave();

  async function handlePasswordChange(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const saved = await save(
      () =>
        changePassword(String(formData.get("currentPassword")), String(formData.get("newPassword"))),
      "Password changed. Other devices are logged out.",
    );

    if (saved) form.reset();
  }

  async function handleLogoutEverywhere() {
    const done = await save(() => logoutEverywhere(), "Logged out of all devices");
    if (done) router.push("/login");
  }

  return (
    <div className="flex flex-col gap-5">
      <form onSubmit={handlePasswordChange} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="current-password">Current password</Label>
          <PasswordInput
            id="current-password"
            name="currentPassword"
            autoComplete="current-password"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="new-password">New password</Label>
          <PasswordInput
            id="new-password"
            name="newPassword"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>
        <Button type="submit" className="self-end" disabled={isSaving}>
          Change password
        </Button>
      </form>

      <Separator />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium">Log out of all devices</p>
          <p className="text-sm text-muted-foreground">
            Use this if you signed in on a device you no longer use. You&apos;ll be logged out here too.
          </p>
        </div>
        <Button variant="outline" onClick={handleLogoutEverywhere} disabled={isSaving}>
          Log out everywhere
        </Button>
      </div>
    </div>
  );
}

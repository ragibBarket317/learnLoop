"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/features/auth/components/password-input";
import { saveResendSettings } from "../api";
import { useSave } from "../hooks/use-save";
import { DEFAULT_EMAIL_FROM } from "../schemas";

type EmailSettingsFormProps = {
  from?: string;
  onCancel?: () => void;
  onSaved: () => void;
};

export function EmailSettingsForm({ from, onCancel, onSaved }: EmailSettingsFormProps) {
  const [apiKey, setApiKey] = useState("");
  const [fromAddress, setFromAddress] = useState(from ?? DEFAULT_EMAIL_FROM);
  const { save, isSaving } = useSave();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const done = await save(
      () => saveResendSettings({ apiKey, from: fromAddress }),
      "Resend সেটআপ সেভ হলো 📮 এবার একটা টেস্ট ইমেইল পাঠিয়ে দেখো।",
    );
    if (done) {
      setApiKey("");
      onSaved();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="resend-key">Resend API key</Label>
        <PasswordInput
          id="resend-key"
          value={apiKey}
          onChange={(event) => setApiKey(event.target.value)}
          placeholder="re_..."
          autoComplete="off"
          required
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="resend-from">From</Label>
        <Input
          id="resend-from"
          value={fromAddress}
          onChange={(event) => setFromAddress(event.target.value)}
          autoComplete="off"
          required
        />
      </div>
      <div className="flex flex-wrap justify-end gap-2">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving" : "Save email settings"}
        </Button>
      </div>
    </form>
  );
}

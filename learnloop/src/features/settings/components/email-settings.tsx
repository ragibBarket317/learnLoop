"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { removeResendSettings, sendTestEmail } from "../api";
import { useSave } from "../hooks/use-save";
import { EmailSettingsForm } from "./email-settings-form";
import { EmailSettingsHelp } from "./email-settings-help";

type EmailSettingsProps = {
  connected: boolean;
  apiKeyHint?: string;
  from?: string;
  email: string;
  hasAppDefault: boolean;
};

function getStatusText(connected: boolean, hasAppDefault: boolean, email: string) {
  if (connected) return `সব ইমেইল তোমার নিজের Resend অ্যাকাউন্ট দিয়ে ${email}-এ যাচ্ছে।`;
  if (hasAppDefault) return "এখন অ্যাপের ডিফল্ট Resend সেটআপ দিয়ে ইমেইল যাচ্ছে। চাইলে নিজের key বসিয়ে দাও।";
  return "এখনো কোনো Resend key নেই, তাই ইমেইল যাচ্ছে না 📭 নিচের ধাপগুলো দেখে key বসাও।";
}

export function EmailSettings({ connected, apiKeyHint, from, email, hasAppDefault }: EmailSettingsProps) {
  const [editing, setEditing] = useState(!connected);
  const { save, isSaving } = useSave();

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {getStatusText(connected, hasAppDefault, email)}
        </p>
        <Badge variant={connected ? "success" : "secondary"}>{connected ? "Connected" : "Not connected"}</Badge>
      </div>

      {connected && !editing && (
        <dl className="grid gap-1 text-sm sm:grid-cols-[8rem_1fr]">
          <dt className="text-muted-foreground">API key</dt>
          <dd className="font-medium">{apiKeyHint}</dd>
          <dt className="text-muted-foreground">From</dt>
          <dd className="font-medium break-all">{from}</dd>
        </dl>
      )}

      {editing ? (
        <>
          <EmailSettingsHelp />
          <EmailSettingsForm
            from={from}
            onCancel={connected ? () => setEditing(false) : undefined}
            onSaved={() => setEditing(false)}
          />
        </>
      ) : (
        <div className="flex flex-wrap justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => save(() => removeResendSettings(), "Resend key সরিয়ে দিলাম")}
            disabled={isSaving}
          >
            Disconnect
          </Button>
          <Button variant="outline" onClick={() => setEditing(true)} disabled={isSaving}>
            Change settings
          </Button>
          <Button onClick={() => save(() => sendTestEmail(), `টেস্ট ইমেইল গেছে ${email}-এ 📬 ইনবক্স দেখো!`)} disabled={isSaving}>
            {isSaving ? "Sending" : "Send test email"}
          </Button>
        </div>
      )}
    </div>
  );
}

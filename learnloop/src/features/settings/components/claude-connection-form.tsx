"use client";

import { useState } from "react";

import { CopyField } from "@/components/shared/copy-field";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { createClaudeToken, disconnectClaude } from "../api";
import { useSave } from "../hooks/use-save";
import { ClaudeSetupSteps } from "./claude-setup-steps";

type ClaudeConnectionFormProps = {
  connectorUrl: string;
  isConnected: boolean;
};

export function ClaudeConnectionForm({ connectorUrl, isConnected }: ClaudeConnectionFormProps) {
  const [newToken, setNewToken] = useState<string | null>(null);
  const { save, isSaving } = useSave();

  // No refresh here: it would reset this form and hide the token before it is copied.
  async function handleCreateToken() {
    await save(
      async () => {
        const { token } = await createClaudeToken();
        setNewToken(token);
      },
      "টোকেন তৈরি! এখনই কপি করে নাও, আর কিন্তু দেখাবে না 🙈",
      { refresh: false },
    );
  }

  async function handleDisconnect() {
    const done = await save(() => disconnectClaude(), "Claude-এর সাথে সম্পর্ক ছিন্ন 💔");
    if (done) setNewToken(null);
  }

  const showAsConnected = isConnected || newToken !== null;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Claude তোমার পরের লেসন খুলবে, পড়াবে, আর শেষ হলে টিকও দিয়ে দেবে।
        </p>
        <Badge variant={showAsConnected ? "success" : "secondary"}>
          {showAsConnected ? "Connected" : "Not connected"}
        </Badge>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="connector-url">Connector URL</Label>
        <CopyField id="connector-url" value={connectorUrl} />
      </div>

      {newToken && (
        <div className="flex flex-col gap-2">
          <Label htmlFor="connector-token">Your token (shown only once)</Label>
          <CopyField id="connector-token" value={newToken} />
        </div>
      )}

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">How to connect</p>
        <ClaudeSetupSteps />
      </div>

      <div className="flex flex-wrap justify-end gap-2">
        {showAsConnected && (
          <Button variant="outline" onClick={handleDisconnect} disabled={isSaving}>
            Disconnect
          </Button>
        )}
        <Button onClick={handleCreateToken} disabled={isSaving}>
          {showAsConnected ? "Create a new token" : "Create token"}
        </Button>
      </div>
    </div>
  );
}

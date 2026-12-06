"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/features/auth/components/password-input";
import { removeCloudinary, saveCloudinary, testCloudinary } from "../api";
import { useSave } from "../hooks/use-save";

type CloudinaryFormProps = {
  connected: boolean;
  cloudName?: string;
  apiKeyHint?: string;
};

export function CloudinaryForm({ connected, cloudName, apiKeyHint }: CloudinaryFormProps) {
  const [editing, setEditing] = useState(!connected);
  const [values, setValues] = useState({ cloudName: cloudName ?? "", apiKey: "", apiSecret: "" });
  const { save, isSaving } = useSave();

  function update(field: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const done = await save(() => saveCloudinary(values), "Cloudinary connected");
    if (done) {
      setValues((current) => ({ ...current, apiKey: "", apiSecret: "" }));
      setEditing(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Find these on the Cloudinary dashboard under API Keys. Reading works on a free account as it is.
          To also open the original PDF files, turn on{" "}
          <span className="font-medium text-foreground">Allow delivery of PDF and ZIP files</span> in
          Cloudinary&apos;s Settings → Security.
        </p>
        <Badge variant={connected ? "success" : "secondary"}>{connected ? "Connected" : "Not connected"}</Badge>
      </div>

      {connected && !editing && (
        <dl className="grid gap-1 text-sm sm:grid-cols-[8rem_1fr]">
          <dt className="text-muted-foreground">Cloud name</dt>
          <dd className="font-medium">{cloudName}</dd>
          <dt className="text-muted-foreground">API key</dt>
          <dd className="font-medium">{apiKeyHint}</dd>
        </dl>
      )}

      {editing ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="cloudinary-cloud">Cloud name</Label>
            <Input
              id="cloudinary-cloud"
              value={values.cloudName}
              onChange={(event) => update("cloudName", event.target.value)}
              autoComplete="off"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="cloudinary-key">API key</Label>
            <Input
              id="cloudinary-key"
              value={values.apiKey}
              onChange={(event) => update("apiKey", event.target.value)}
              autoComplete="off"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="cloudinary-secret">API secret</Label>
            <PasswordInput
              id="cloudinary-secret"
              value={values.apiSecret}
              onChange={(event) => update("apiSecret", event.target.value)}
              autoComplete="off"
              required
            />
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            {connected && (
              <Button type="button" variant="ghost" onClick={() => setEditing(false)}>
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Checking" : "Save and connect"}
            </Button>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => save(() => removeCloudinary(), "Cloudinary disconnected")}
            disabled={isSaving}
          >
            Disconnect
          </Button>
          <Button variant="outline" onClick={() => setEditing(true)} disabled={isSaving}>
            Change keys
          </Button>
          <Button onClick={() => save(() => testCloudinary(), "Cloudinary is working")} disabled={isSaving}>
            Test connection
          </Button>
        </div>
      )}
    </div>
  );
}

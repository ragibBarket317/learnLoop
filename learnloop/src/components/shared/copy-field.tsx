"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type CopyFieldProps = {
  id: string;
  value: string;
};

export function CopyField({ id, value }: CopyFieldProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex gap-2">
      <Input id={id} value={value} readOnly className="font-mono text-xs" onFocus={(event) => event.target.select()} />
      <Button type="button" variant="outline" size="icon" onClick={handleCopy} aria-label="Copy">
        {copied ? <CheckIcon className="text-success" /> : <CopyIcon />}
      </Button>
    </div>
  );
}

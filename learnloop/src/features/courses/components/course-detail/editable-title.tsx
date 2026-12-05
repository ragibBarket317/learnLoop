"use client";

import { useState } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type EditableTitleProps = {
  value: string;
  label: string;
  className?: string;
  onSave: (title: string) => Promise<void>;
};

/** A title input that saves when you press Enter or leave the field. Escape undoes. */
export function EditableTitle({ value, label, className, onSave }: EditableTitleProps) {
  const [draft, setDraft] = useState(value);
  const [lastValue, setLastValue] = useState(value);
  const [isSaving, setIsSaving] = useState(false);

  // Fresh data from the server replaces the draft.
  if (value !== lastValue) {
    setLastValue(value);
    setDraft(value);
  }

  async function save() {
    const title = draft.trim();

    if (!title || title === value) {
      setDraft(value);
      return;
    }

    setIsSaving(true);
    try {
      await onSave(title);
    } catch {
      setDraft(value);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Input
      value={draft}
      aria-label={label}
      disabled={isSaving}
      maxLength={300}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={save}
      onKeyDown={(event) => {
        if (event.key === "Enter") event.currentTarget.blur();
        if (event.key === "Escape") {
          setDraft(value);
          // Blur after the reset so save() sees no change.
          requestAnimationFrame(() => (event.target as HTMLInputElement).blur());
        }
      }}
      className={cn("border-transparent bg-transparent shadow-none hover:border-input focus-visible:bg-card", className)}
    />
  );
}

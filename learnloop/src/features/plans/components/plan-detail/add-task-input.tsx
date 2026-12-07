"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type AddTaskInputProps = {
  onAdd: (titles: string[]) => Promise<void>;
};

/** One task per line also works: pasting several lines adds them all. */
export function AddTaskInput({ onAdd }: AddTaskInputProps) {
  const [value, setValue] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const titles = value
      .split(/\r?\n/)
      .map((line) => line.replace(/^[-*•]\s*/, "").trim())
      .filter(Boolean);
    if (titles.length === 0) return;

    setIsSaving(true);
    try {
      await onAdd(titles);
      setValue("");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 px-3 pt-1">
      <Input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="একটা কাজ যোগ করো"
        className="h-8 text-sm"
        aria-label="নতুন কাজ"
      />
      <Button type="submit" size="sm" variant="outline" disabled={isSaving || !value.trim()}>
        <PlusIcon />
        Add
      </Button>
    </form>
  );
}

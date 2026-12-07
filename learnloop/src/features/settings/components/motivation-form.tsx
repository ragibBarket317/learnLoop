"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { updateProfile } from "../api";
import { useSave } from "../hooks/use-save";
import { MOTIVATION_MAX_LENGTH } from "../schemas";

type MotivationFormProps = {
  motivation: string;
};

export function MotivationForm({ motivation }: MotivationFormProps) {
  const [text, setText] = useState(motivation);
  const { save, isSaving } = useSave();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    save(() => updateProfile({ motivation: text }), "তোমার কারণ সেভ হলো 💪");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Label htmlFor="motivation">Why are you learning?</Label>
      <Textarea
        id="motivation"
        value={text}
        maxLength={MOTIVATION_MAX_LENGTH}
        onChange={(event) => setText(event.target.value)}
        placeholder="যেমন: জুনের মধ্যে একটা ফ্রন্টএন্ড চাকরি চাই, যাতে পরিবারের পাশে দাঁড়াতে পারি।"
      />
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {text.length}/{MOTIVATION_MAX_LENGTH}। ড্যাশবোর্ডে আর ফিরে আসার ইমেইলে দেখানো হবে।
        </p>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving" : "Save your why"}
        </Button>
      </div>
    </form>
  );
}

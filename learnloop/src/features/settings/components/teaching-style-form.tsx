"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { updateProfile } from "../api";
import { useSave } from "../hooks/use-save";
import { TEACHING_STYLE_EXAMPLE } from "../lib/teaching-style-example";
import { TEACHING_STYLE_MAX_LENGTH } from "../schemas";

type TeachingStyleFormProps = {
  teachingStyle: string;
};

export function TeachingStyleForm({ teachingStyle }: TeachingStyleFormProps) {
  const [text, setText] = useState(teachingStyle);
  const { save, isSaving } = useSave();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    save(() => updateProfile({ teachingStyle: text }), "পড়ানোর স্টাইল সেভ হলো 🧑‍🏫 Claude এখন থেকে এভাবেই পড়াবে।");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor="teaching-style">How should Claude teach you?</Label>
        {text.trim() === "" && (
          <Button type="button" variant="ghost" size="sm" onClick={() => setText(TEACHING_STYLE_EXAMPLE)}>
            Use an example
          </Button>
        )}
      </div>
      <Textarea
        id="teaching-style"
        value={text}
        rows={8}
        maxLength={TEACHING_STYLE_MAX_LENGTH}
        onChange={(event) => setText(event.target.value)}
        placeholder="যেমন: বাংলায় পড়াও, প্রতিটা ধারণার সাথে কোড উদাহরণ দাও, শেষে ৩টা প্রশ্নের কুইজ নাও।"
      />
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {text.length}/{TEACHING_STYLE_MAX_LENGTH}। প্রতিটা লেসনের সাথে Claude এটা পড়ে নেবে। চ্যাটেও বলতে পারো
          “এভাবে পড়ানোটা মনে রাখো”, Claude এখানে সেভ করে দেবে।
        </p>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving" : "Save teaching style"}
        </Button>
      </div>
    </form>
  );
}

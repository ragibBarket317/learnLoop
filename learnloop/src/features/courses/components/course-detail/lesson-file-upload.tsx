"use client";

import { useRef } from "react";
import { UploadIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LESSON_FILE_ACCEPT } from "../../lib/lesson-files";

type LessonFileUploadProps = {
  upload: { current: number; total: number; percent: number } | null;
  disabled: boolean;
  onPick: (files: File[]) => void;
};

export function LessonFileUpload({ upload, disabled, onPick }: LessonFileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    // Clear the input so picking the same file again still fires a change.
    event.target.value = "";
    if (files.length > 0) onPick(files);
  }

  return (
    <div className="flex flex-col gap-2">
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={LESSON_FILE_ACCEPT}
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={handleChange}
      />
      <Button variant="outline" onClick={() => inputRef.current?.click()} disabled={disabled || upload !== null}>
        <UploadIcon />
        {upload ? "Uploading" : "Upload files"}
      </Button>
      {upload && (
        <div className="flex flex-col gap-1">
          <Progress value={upload.percent} />
          <span className="text-xs text-muted-foreground">
            {upload.total > 1 ? `${upload.current}/${upload.total} · ` : ""}
            {upload.percent}%
          </span>
        </div>
      )}
    </div>
  );
}

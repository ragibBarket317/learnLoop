"use client";

import { PaperclipIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useLessonFiles } from "../../hooks/use-lesson-files";
import { MAX_FILES_PER_LESSON } from "../../lib/lesson-files";
import type { Lesson, LessonFile } from "../../types";
import { LessonFileItem } from "./lesson-file-item";
import { LessonFileUpload } from "./lesson-file-upload";

type LessonFilesDialogProps = {
  lesson: Lesson;
  onFilesChange: (lessonId: string, files: LessonFile[]) => void;
};

export function LessonFilesDialog({ lesson, onFilesChange }: LessonFilesDialogProps) {
  const { upload, deletingId, uploadFiles, removeFile } = useLessonFiles(lesson.id, (files) =>
    onFilesChange(lesson.id, files),
  );
  const files = lesson.files;
  const hasFiles = files.length > 0;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn("relative size-8", hasFiles ? "text-primary" : "text-muted-foreground")}
          aria-label={hasFiles ? `Lesson files (${files.length})` : "Add lesson files"}
        >
          <PaperclipIcon />
          {hasFiles && (
            <span className="absolute -top-0.5 -right-0.5 rounded-full bg-primary px-1 text-[10px] leading-4 text-primary-foreground tabular-nums">
              {files.length}
            </span>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>লেসনের ফাইল 📎</DialogTitle>
          <DialogDescription>{lesson.title}</DialogDescription>
        </DialogHeader>

        {hasFiles ? (
          <ul className="flex flex-col gap-2">
            {files.map((file) => (
              <LessonFileItem
                key={file.id}
                file={file}
                isDeleting={deletingId === file.id}
                onDelete={() => removeFile(file.id)}
              />
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border border-dashed px-4 py-6 text-center text-sm text-muted-foreground">
            এখনো কিছু রাখোনি। স্লাইড, হ্যান্ডআউট বা খাতার ছবি তুলে আপলোড করো, পরে রিভিশনে এক ক্লিকেই পাবে।
          </p>
        )}

        <LessonFileUpload
          upload={upload}
          disabled={files.length >= MAX_FILES_PER_LESSON}
          onPick={uploadFiles}
        />
        <p className="text-xs text-muted-foreground">
          PDF বা ছবি, প্রতিটা 10 MB পর্যন্ত। ফাইল যায় তোমার নিজের Cloudinary অ্যাকাউন্টে।
        </p>
      </DialogContent>
    </Dialog>
  );
}

import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { Lesson, LessonFile } from "../../types";
import { LessonFilesDialog } from "./lesson-files-dialog";
import { LessonNotesDialog } from "./lesson-notes-dialog";

type LessonRowProps = {
  lesson: Lesson;
  lessonNumber: number;
  onToggle: (lessonId: string) => void;
  onSaveNotes: (lessonId: string, notes: string) => Promise<void>;
  onFilesChange: (lessonId: string, files: LessonFile[]) => void;
};

export function LessonRow({ lesson, lessonNumber, onToggle, onSaveNotes, onFilesChange }: LessonRowProps) {
  const checkboxId = `lesson-${lesson.id}`;
  const isDone = lesson.status === "done";

  return (
    <li className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-muted/50">
      <Checkbox
        id={checkboxId}
        checked={isDone}
        onCheckedChange={() => onToggle(lesson.id)}
        aria-label={isDone ? "Mark as not done" : "Mark as done"}
      />
      <span className="w-6 shrink-0 text-right text-xs text-muted-foreground tabular-nums">
        {lessonNumber}
      </span>
      <label
        htmlFor={checkboxId}
        className={cn("flex-1 cursor-pointer text-sm", isDone && "text-muted-foreground line-through decoration-muted-foreground/40")}
      >
        {lesson.title}
      </label>
      {lesson.status === "in_progress" && (
        <Badge variant="highlight" className="hidden sm:inline-flex">
          In progress
        </Badge>
      )}
      {isDone && lesson.completedAt && (
        <span className="hidden text-xs text-muted-foreground sm:inline">
          {formatDate(lesson.completedAt)}
        </span>
      )}
      <LessonFilesDialog lesson={lesson} onFilesChange={onFilesChange} />
      <LessonNotesDialog
        lessonTitle={lesson.title}
        notes={lesson.notes ?? ""}
        onSave={(notes) => onSaveNotes(lesson.id, notes)}
      />
    </li>
  );
}

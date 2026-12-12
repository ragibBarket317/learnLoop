import { FileTextIcon, ImageIcon, Trash2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/cloudinary-upload";
import { isPdfFile } from "../../lib/lesson-files";
import type { LessonFile } from "../../types";
import { LessonFileViewer } from "./lesson-file-viewer";

type LessonFileItemProps = {
  file: LessonFile;
  isDeleting: boolean;
  onDelete: () => void;
};

export function LessonFileItem({ file, isDeleting, onDelete }: LessonFileItemProps) {
  const isPdf = isPdfFile(file);
  const Icon = isPdf ? FileTextIcon : ImageIcon;
  const details = isPdf ? `${file.pages} পৃষ্ঠা · ${formatBytes(file.bytes)}` : formatBytes(file.bytes);

  return (
    <li className="flex items-center gap-3 rounded-lg border bg-card px-3 py-2">
      <Icon className="size-4 shrink-0 text-muted-foreground" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{file.originalName || file.format.toUpperCase()}</p>
        <p className="text-xs text-muted-foreground">{details}</p>
      </div>
      <LessonFileViewer file={file} />
      <Button
        variant="ghost"
        size="icon"
        className="size-8 text-muted-foreground hover:text-destructive"
        onClick={onDelete}
        disabled={isDeleting}
        aria-label={isDeleting ? "Deleting" : `Delete ${file.originalName}`}
      >
        <Trash2Icon />
      </Button>
    </li>
  );
}

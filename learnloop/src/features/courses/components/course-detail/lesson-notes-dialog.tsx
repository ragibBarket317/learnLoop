"use client";

import { useState } from "react";
import { NotebookPenIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type LessonNotesDialogProps = {
  lessonTitle: string;
  notes: string;
  onSave: (notes: string) => Promise<void>;
};

export function LessonNotesDialog({ lessonTitle, notes, onSave }: LessonNotesDialogProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(notes);
  const [isSaving, setIsSaving] = useState(false);
  const hasNotes = notes.trim().length > 0;

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) setDraft(notes);
    setOpen(nextOpen);
  }

  async function handleSave() {
    setIsSaving(true);
    await onSave(draft.trim());
    setIsSaving(false);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn("size-8", hasNotes ? "text-primary" : "text-muted-foreground")}
          aria-label={hasNotes ? "Edit notes" : "Add notes"}
        >
          <NotebookPenIcon />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Lesson notes</DialogTitle>
          <DialogDescription>{lessonTitle}</DialogDescription>
        </DialogHeader>
        <Textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="What did you learn? Two or three lines are enough for revision later."
          className="min-h-36"
          autoFocus
        />
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? "Saving" : "Save notes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

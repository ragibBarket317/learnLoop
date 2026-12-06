"use client";

import { useState } from "react";
import { PencilIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { getErrorMessage } from "@/lib/api-client";

type ContextCardProps = {
  context: string;
  onSave: (context: string) => Promise<void>;
};

export function ContextCard({ context, onSave }: ContextCardProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(context);
  const [isSaving, setIsSaving] = useState(false);

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) setDraft(context);
    setOpen(nextOpen);
  }

  async function handleSave() {
    setIsSaving(true);
    try {
      await onSave(draft.trim());
      toast.success("Context saved");
      setOpen(false);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="flex flex-col gap-3 rounded-xl border bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="font-semibold">Context</h2>
          <p className="text-xs text-muted-foreground">Your situation. A new chat reads this first.</p>
        </div>
        <Button variant="ghost" size="icon" className="size-8" onClick={() => handleOpenChange(true)} aria-label="Edit context">
          <PencilIcon />
        </Button>
      </div>
      {context ? (
        <p className="max-h-72 overflow-y-auto whitespace-pre-wrap text-sm text-muted-foreground">{context}</p>
      ) : (
        <p className="text-sm text-muted-foreground">
          No context yet. Add your current job, skills and constraints so Claude doesn&apos;t have to ask
          again.
        </p>
      )}

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Plan context</DialogTitle>
            <DialogDescription>
              Keep this current. When something changes (new job, new constraint), update it here or
              ask Claude to.
            </DialogDescription>
          </DialogHeader>
          <Textarea value={draft} onChange={(event) => setDraft(event.target.value)} className="min-h-72" autoFocus />
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving ? "Saving" : "Save context"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}

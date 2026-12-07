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
      toast.success("প্রেক্ষাপট সেভ হলো 📝");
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
          <h2 className="font-semibold">প্রেক্ষাপট</h2>
          <p className="text-xs text-muted-foreground">তোমার এখনকার অবস্থা। নতুন চ্যাট আগে এটাই পড়ে।</p>
        </div>
        <Button variant="ghost" size="icon" className="size-8" onClick={() => handleOpenChange(true)} aria-label="Edit context">
          <PencilIcon />
        </Button>
      </div>
      {context ? (
        <p className="max-h-72 overflow-y-auto whitespace-pre-wrap text-sm text-muted-foreground">{context}</p>
      ) : (
        <p className="text-sm text-muted-foreground">
          এখনো কিছু লেখা নেই। তোমার চাকরি, স্কিল আর সীমাবদ্ধতা লিখে রাখো, যাতে Claude-কে বারবার
          জিজ্ঞেস করতে না হয়।
        </p>
      )}

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>প্ল্যানের প্রেক্ষাপট</DialogTitle>
            <DialogDescription>
              এটা আপডেট রাখো। কিছু বদলালে (নতুন চাকরি, নতুন ঝামেলা) এখানে লিখে দাও, অথবা
              Claude-কে বলো লিখে দিতে।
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

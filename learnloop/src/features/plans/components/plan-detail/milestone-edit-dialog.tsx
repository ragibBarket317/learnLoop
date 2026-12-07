"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { UpdateMilestoneInput } from "../../schemas";
import type { PlanMilestone } from "../../types";

type MilestoneEditDialogProps = {
  milestone: PlanMilestone;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (input: UpdateMilestoneInput) => Promise<void>;
};

export function MilestoneEditDialog({ milestone, open, onOpenChange, onSave }: MilestoneEditDialogProps) {
  const [title, setTitle] = useState(milestone.title);
  const [gate, setGate] = useState(milestone.gate ?? "");
  const [targetDate, setTargetDate] = useState(milestone.targetDate ?? "");
  const [isSaving, setIsSaving] = useState(false);

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) {
      setTitle(milestone.title);
      setGate(milestone.gate ?? "");
      setTargetDate(milestone.targetDate ?? "");
    }
    onOpenChange(nextOpen);
  }

  async function handleSave() {
    if (!title.trim()) return;
    setIsSaving(true);
    try {
      await onSave({ title: title.trim(), gate: gate.trim(), targetDate: targetDate || null });
      onOpenChange(false);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>মাইলস্টোন এডিট করো</DialogTitle>
          <DialogDescription>শর্ত মানে, সামনে এগোনোর আগে যেটা অবশ্যই হতে হবে।</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="milestone-title">Name</Label>
            <Input id="milestone-title" value={title} onChange={(event) => setTitle(event.target.value)} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="milestone-gate">Gate</Label>
            <Textarea
              id="milestone-gate"
              value={gate}
              onChange={(event) => setGate(event.target.value)}
              placeholder="কারো সাহায্য ছাড়া ERP স্কিমা আর ১০টা রিপোর্ট কোয়েরি লিখতে পারা"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="milestone-date">Deadline</Label>
            <Input
              id="milestone-date"
              type="date"
              value={targetDate}
              onChange={(event) => setTargetDate(event.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isSaving || !title.trim()}>
            {isSaving ? "Saving" : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

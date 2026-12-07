"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getErrorMessage } from "@/lib/api-client";
import { autoScheduleCourse, updateCourse } from "../../api";
import type { Course } from "../../types";

type ScheduleDialogProps = {
  course: Course;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ScheduleDialog({ course, open, onOpenChange }: ScheduleDialogProps) {
  const router = useRouter();
  const [finishDate, setFinishDate] = useState(course.targetEndDate ?? "");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);

    try {
      await updateCourse(course.id, { targetEndDate: finishDate });
      await autoScheduleCourse(course.id);
      toast.success("মডিউলের ডেডলাইন সেট! এবার রেস শুরু 🏁");
      onOpenChange(false);
      router.refresh();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle>মডিউলের ডেডলাইন ঠিক করো ⏰</DialogTitle>
            <DialogDescription>
              কবে শেষ করতে চাও বলো। বাকি থাকা প্রতিটা মডিউল একটা করে ডেডলাইন পাবে, আর বড়
              মডিউল একটু বেশি দিন পাবে।
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2">
            <Label htmlFor="finish-date">Finish the course by</Label>
            <Input
              id="finish-date"
              type="date"
              value={finishDate}
              onChange={(event) => setFinishDate(event.target.value)}
              required
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Planning" : "Set deadlines"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

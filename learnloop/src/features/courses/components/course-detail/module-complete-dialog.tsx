"use client";

import { useRef } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AwardCard } from "@/features/awards/components/award-card";
import { DownloadAwardButton } from "@/features/awards/components/download-award-button";
import { XP_REWARDS } from "@/features/habits/lib/level";
import { toDateKey } from "@/lib/dates";

type ModuleCompleteDialogProps = {
  completedModule: { title: string; lessonsCount: number; finishedOnTime: boolean } | null;
  courseTitle: string;
  onClose: () => void;
};

export function ModuleCompleteDialog({
  completedModule,
  courseTitle,
  onClose,
}: ModuleCompleteDialogProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const finishedOnTime = completedModule?.finishedOnTime ?? false;
  const xp = XP_REWARDS.module + (finishedOnTime ? XP_REWARDS.moduleOnTime : 0);

  return (
    <Dialog open={completedModule !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {finishedOnTime ? "ডেডলাইনকে হারিয়ে দিলে! 🏆" : "মডিউল খতম! 🎉"} +{xp} XP
          </DialogTitle>
          <DialogDescription>
            {finishedOnTime
              ? `সময়মতো শেষ, তাই +${XP_REWARDS.moduleOnTime} বোনাস XP পকেটে। অ্যাওয়ার্ডটা ডাউনলোড করে সবাইকে দেখাও!`
              : "এই মডিউলের সব লেসন শেষ। অ্যাওয়ার্ডটা ডাউনলোড করে একটু ভাব নাও 😎"}
          </DialogDescription>
        </DialogHeader>

        {completedModule && (
          <AwardCard
            ref={cardRef}
            type="module"
            title={completedModule.title}
            courseTitle={courseTitle}
            lessonsCount={completedModule.lessonsCount}
            earnedAt={toDateKey(new Date())}
          />
        )}

        <DialogFooter>
          <DownloadAwardButton
            targetRef={cardRef}
            fileName={`${completedModule?.title ?? "award"}.png`}
            variant="outline"
          />
          <Button onClick={onClose}>On to the next one</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

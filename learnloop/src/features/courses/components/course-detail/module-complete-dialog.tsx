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
  completedModule: { title: string; lessonsCount: number } | null;
  courseTitle: string;
  onClose: () => void;
};

export function ModuleCompleteDialog({
  completedModule,
  courseTitle,
  onClose,
}: ModuleCompleteDialogProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <Dialog open={completedModule !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Module complete! +{XP_REWARDS.module} XP</DialogTitle>
          <DialogDescription>
            You finished every lesson in this module. Download the award to share it.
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
          <Button onClick={onClose}>Keep going</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

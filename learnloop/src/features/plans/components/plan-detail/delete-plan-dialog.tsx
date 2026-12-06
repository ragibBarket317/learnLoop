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
import { getErrorMessage } from "@/lib/api-client";
import { deletePlan } from "../../api";
import type { Plan } from "../../types";

type DeletePlanDialogProps = {
  plan: Plan;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DeletePlanDialog({ plan, open, onOpenChange }: DeletePlanDialogProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    setIsDeleting(true);

    try {
      await deletePlan(plan.id);
      toast.success("Plan deleted");
      router.push("/plans");
      router.refresh();
    } catch (error) {
      toast.error(getErrorMessage(error));
      setIsDeleting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete {plan.title}?</DialogTitle>
          <DialogDescription>
            All milestones, tasks and log entries of this plan will be deleted. Archive it instead if you
            may want it later. This can&apos;t be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? "Deleting" : "Delete plan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

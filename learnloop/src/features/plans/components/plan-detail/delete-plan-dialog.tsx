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
      toast.success("প্ল্যান মুছে গেছে 🗑️");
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
          <DialogTitle>{plan.title} মুছে ফেলবে? 😱</DialogTitle>
          <DialogDescription>
            এই প্ল্যানের সব মাইলস্টোন, কাজ আর লগ মুছে যাবে। পরে লাগতে পারে মনে হলে বরং
            আলমারিতে তুলে রাখো। একবার মুছলে আর ফেরত আসবে না।
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? "Deleting" : "Yes, delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

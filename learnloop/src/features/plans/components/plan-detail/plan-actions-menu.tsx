"use client";

import { useState } from "react";
import {
  ArchiveIcon,
  CheckCircle2Icon,
  EllipsisIcon,
  PauseIcon,
  PlayIcon,
  Trash2Icon,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getErrorMessage } from "@/lib/api-client";
import type { PlanActions } from "../../hooks/use-plan";
import type { Plan, PlanStatus } from "../../types";
import { DeletePlanDialog } from "./delete-plan-dialog";

type PlanActionsMenuProps = {
  plan: Plan;
  onChangePlan: PlanActions["changePlan"];
};

export function PlanActionsMenu({ plan, onChangePlan }: PlanActionsMenuProps) {
  const [deleting, setDeleting] = useState(false);

  async function changeStatus(status: PlanStatus, message: string) {
    try {
      await onChangePlan({ status });
      toast.success(message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Plan options">
            <EllipsisIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {plan.status === "active" ? (
            <DropdownMenuItem onSelect={() => changeStatus("paused", "প্ল্যান একটু বিশ্রামে 😴")}>
              <PauseIcon />
              Pause
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem onSelect={() => changeStatus("active", "প্ল্যান আবার চালু! 💪")}>
              <PlayIcon />
              Resume
            </DropdownMenuItem>
          )}
          {plan.status !== "completed" && (
            <DropdownMenuItem onSelect={() => changeStatus("completed", "প্ল্যান শেষ! তুমি তো চ্যাম্পিয়ন 🏆")}>
              <CheckCircle2Icon />
              Mark as finished
            </DropdownMenuItem>
          )}
          {plan.status !== "archived" && (
            <DropdownMenuItem onSelect={() => changeStatus("archived", "প্ল্যান আলমারিতে তুলে রাখলাম 🗄️")}>
              <ArchiveIcon />
              Archive
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive" onSelect={() => setDeleting(true)}>
            <Trash2Icon />
            Delete plan
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DeletePlanDialog plan={plan} open={deleting} onOpenChange={setDeleting} />
    </>
  );
}

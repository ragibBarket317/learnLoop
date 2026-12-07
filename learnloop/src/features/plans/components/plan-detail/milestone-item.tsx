"use client";

import { useState } from "react";
import {
  CheckCircle2Icon,
  ChevronDownIcon,
  EllipsisIcon,
  PencilIcon,
  RotateCcwIcon,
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
import { cn } from "@/lib/utils";
import type { PlanActions } from "../../hooks/use-plan";
import type { PlanMilestone } from "../../types";
import { MilestoneTimingBadge } from "../milestone-timing-badge";
import { AddTaskInput } from "./add-task-input";
import { MilestoneEditDialog } from "./milestone-edit-dialog";
import { TaskRow } from "./task-row";

type MilestoneItemProps = {
  milestone: PlanMilestone;
  number: number;
  isCurrent: boolean;
  today: string;
  actions: PlanActions;
};

async function withToast(run: () => Promise<unknown>, success?: string) {
  try {
    await run();
    if (success) toast.success(success);
  } catch (error) {
    toast.error(getErrorMessage(error));
  }
}

export function MilestoneItem({ milestone, number, isCurrent, today, actions }: MilestoneItemProps) {
  const isDone = Boolean(milestone.completedAt);
  const [expanded, setExpanded] = useState(isCurrent);
  const [editing, setEditing] = useState(false);
  const tasksDone = milestone.tasks.filter((task) => task.status === "done").length;
  const allTasksDone = milestone.tasks.length > 0 && tasksDone === milestone.tasks.length;

  return (
    <li
      className={cn(
        "rounded-xl border bg-card",
        isCurrent && "border-primary/60 ring-1 ring-primary/20",
      )}
    >
      <div className="flex items-center gap-3 p-4">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="flex flex-1 items-center gap-3 text-left"
          aria-expanded={expanded}
        >
          <span
            className={cn(
              "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
              isDone ? "bg-success/15 text-success" : isCurrent ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
            )}
          >
            {isDone ? <CheckCircle2Icon className="size-4" /> : number}
          </span>
          <span className="flex flex-1 flex-col gap-0.5">
            <span className={cn("font-medium", isDone && "text-muted-foreground")}>{milestone.title}</span>
            <span className="text-xs text-muted-foreground">
              {tasksDone}/{milestone.tasks.length} কাজ{isCurrent ? " · এখন এটা চলছে" : ""}
            </span>
          </span>
          <MilestoneTimingBadge milestone={milestone} today={today} />
          <ChevronDownIcon className={cn("size-4 text-muted-foreground transition-transform", expanded && "rotate-180")} />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-8" aria-label="Milestone options">
              <EllipsisIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => setEditing(true)}>
              <PencilIcon />
              Edit name, gate and date
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() =>
                withToast(
                  () => actions.changeMilestone(milestone.id, { done: !isDone }),
                  isDone ? "মাইলস্টোন আবার খোলা হলো" : "মাইলস্টোন খতম! 🚩",
                )
              }
            >
              {isDone ? <RotateCcwIcon /> : <CheckCircle2Icon />}
              {isDone ? "Reopen" : "Mark as done"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-destructive"
              onSelect={() => {
                if (window.confirm(`Delete "${milestone.title}" and its tasks?`)) {
                  withToast(() => actions.removeMilestone(milestone.id), "মাইলস্টোন মুছে গেছে 🗑️");
                }
              }}
            >
              <Trash2Icon />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {expanded && (
        <div className="flex flex-col gap-2 border-t px-1 pb-4 pt-2">
          {milestone.gate && (
            <p className="mx-3 rounded-lg bg-muted/60 px-3 py-2 text-sm">
              <span className="font-medium">শর্ত: </span>
              {milestone.gate}
            </p>
          )}
          {milestone.tasks.length > 0 && (
            <ul className="flex flex-col">
              {milestone.tasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onStatusChange={(taskId, status) => withToast(() => actions.setTaskStatus(taskId, status))}
                  onDelete={(taskId) => withToast(() => actions.removeTask(taskId))}
                />
              ))}
            </ul>
          )}
          <AddTaskInput onAdd={(titles) => withToast(() => actions.addTasks(milestone.id, titles))} />
          {allTasksDone && !isDone && (
            <div className="mx-3 mt-1 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-dashed px-3 py-2 text-sm">
              <span className="text-muted-foreground">
                সব কাজ শেষ! 🎉{milestone.gate ? " শর্তটা পূরণ হয়েছে তো?" : ""}
              </span>
              <Button
                size="sm"
                onClick={() =>
                  withToast(() => actions.changeMilestone(milestone.id, { done: true }), "মাইলস্টোন খতম! 🚩")
                }
              >
                <CheckCircle2Icon />
                Mark milestone done
              </Button>
            </div>
          )}
        </div>
      )}

      <MilestoneEditDialog
        milestone={milestone}
        open={editing}
        onOpenChange={setEditing}
        onSave={(input) => withToast(() => actions.changeMilestone(milestone.id, input), "মাইলস্টোন সেভ হলো")}
      />
    </li>
  );
}

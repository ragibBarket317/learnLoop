import { Trash2Icon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { PlanTask, PlanTaskStatus } from "../../types";

type TaskRowProps = {
  task: PlanTask;
  onStatusChange: (taskId: string, status: PlanTaskStatus) => void;
  onDelete: (taskId: string) => void;
};

export function TaskRow({ task, onStatusChange, onDelete }: TaskRowProps) {
  const checkboxId = `task-${task.id}`;
  const isDone = task.status === "done";
  const isDoing = task.status === "doing";

  return (
    <li className="group flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-muted/50">
      <Checkbox
        id={checkboxId}
        checked={isDone}
        onCheckedChange={() => onStatusChange(task.id, isDone ? "todo" : "done")}
        aria-label={isDone ? "বাকি হিসেবে রাখো" : "Mark as done"}
      />
      <label
        htmlFor={checkboxId}
        className={cn(
          "flex-1 cursor-pointer text-sm",
          isDone && "text-muted-foreground line-through decoration-muted-foreground/40",
        )}
      >
        {task.title}
      </label>
      {!isDone && (
        <button
          type="button"
          onClick={() => onStatusChange(task.id, isDoing ? "todo" : "doing")}
          className={cn(!isDoing && "opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100")}
          aria-label={isDoing ? "Stop working on this" : "Start working on this"}
        >
          <Badge variant={isDoing ? "highlight" : "outline"}>{isDoing ? "Doing" : "Start"}</Badge>
        </button>
      )}
      {isDone && task.completedAt && (
        <span className="hidden text-xs text-muted-foreground sm:inline">{formatDate(task.completedAt)}</span>
      )}
      <Button
        variant="ghost"
        size="icon"
        className="size-7 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        <Trash2Icon />
      </Button>
    </li>
  );
}

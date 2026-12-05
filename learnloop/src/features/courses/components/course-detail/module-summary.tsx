import { CheckIcon } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { getDeadlineState, getModuleProgress } from "../../lib/progress";
import type { Module } from "../../types";
import { DeadlineBadge } from "../deadline-badge";
import { PredictedDateBadge } from "../predicted-date-badge";

type ModuleSummaryProps = {
  module: Module;
  moduleNumber: number;
  predictedDate?: string;
};

export function ModuleSummary({ module, moduleNumber, predictedDate }: ModuleSummaryProps) {
  const progress = getModuleProgress(module);
  const deadlineState = getDeadlineState(module);
  const isComplete = deadlineState === "done";
  const showPrediction = deadlineState === "none" && predictedDate !== undefined;

  return (
    <div className="flex min-w-0 flex-1 items-start gap-4">
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted font-display font-bold",
          isComplete && "bg-success text-white",
        )}
      >
        {isComplete ? <CheckIcon className="size-4" strokeWidth={3} /> : moduleNumber}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="font-semibold">{module.title}</span>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
          <span>
            {progress.done}/{progress.total} lessons
          </span>
          {showPrediction ? (
            <PredictedDateBadge date={predictedDate} />
          ) : (
            <DeadlineBadge state={deadlineState} targetDate={module.targetDate} />
          )}
        </div>
        <Progress
          value={progress.percent}
          className="h-1.5 max-w-xs"
          indicatorClassName={isComplete ? "bg-success" : undefined}
        />
      </div>
    </div>
  );
}

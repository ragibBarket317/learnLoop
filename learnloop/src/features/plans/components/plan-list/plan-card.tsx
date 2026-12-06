import Link from "next/link";
import { FlagIcon, ListChecksIcon } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { formatDate } from "@/lib/dates";
import { getCurrentMilestone, getPlanProgress } from "../../lib/plan-progress";
import type { Plan } from "../../types";
import { PlanStatusBadge } from "../plan-status-badge";

export function PlanCard({ plan }: { plan: Plan }) {
  const progress = getPlanProgress(plan);
  const current = getCurrentMilestone(plan);
  const isCompleted = plan.status === "completed";

  return (
    <Link
      href={`/plans/${plan.id}`}
      className="group flex flex-col gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary/50"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold group-hover:text-primary">{plan.title}</h2>
          {plan.goal && <p className="line-clamp-2 text-sm text-muted-foreground">{plan.goal}</p>}
        </div>
        <PlanStatusBadge status={plan.status} />
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <FlagIcon className="size-4" />
          {progress.milestonesDone}/{progress.milestonesTotal} milestones
        </span>
        <span className="flex items-center gap-1.5">
          <ListChecksIcon className="size-4" />
          {progress.tasksDone}/{progress.tasksTotal} tasks
        </span>
        {plan.targetDate && <span>Target {formatDate(plan.targetDate)}</span>}
      </div>

      <div className="mt-auto flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className="line-clamp-1 text-muted-foreground">
            {current ? `Now: ${current.title}` : "Every milestone done"}
          </span>
          <span className="shrink-0 pl-3 font-medium">{progress.percent}%</span>
        </div>
        <Progress value={progress.percent} indicatorClassName={isCompleted ? "bg-success" : undefined} />
      </div>
    </Link>
  );
}

import { CalendarIcon, ClockIcon, FlagIcon, ListChecksIcon } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { formatDate } from "@/lib/dates";
import type { PlanActions } from "../../hooks/use-plan";
import { getCurrentMilestone, getPlanProgress } from "../../lib/plan-progress";
import type { Plan } from "../../types";
import { MilestoneTimingBadge } from "../milestone-timing-badge";
import { PlanStatusBadge } from "../plan-status-badge";
import { CopyForChatButton } from "./copy-for-chat-button";
import { PlanActionsMenu } from "./plan-actions-menu";

type PlanOverviewProps = {
  plan: Plan;
  today: string;
  onChangePlan: PlanActions["changePlan"];
};

export function PlanOverview({ plan, today, onChangePlan }: PlanOverviewProps) {
  const progress = getPlanProgress(plan);
  const current = getCurrentMilestone(plan);
  const openTasks = current?.tasks.filter((task) => task.status !== "done") ?? [];

  return (
    <div className="mb-6 flex flex-col gap-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold sm:text-3xl">{plan.title}</h1>
            <PlanStatusBadge status={plan.status} />
          </div>
          {plan.goal && <p className="max-w-2xl text-muted-foreground">{plan.goal}</p>}
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CalendarIcon className="size-4" />
              {formatDate(plan.startDate)}
              {plan.targetDate ? ` → ${formatDate(plan.targetDate)}` : ""}
            </span>
            {plan.weeklyHours && (
              <span className="flex items-center gap-1.5">
                <ClockIcon className="size-4" />
                সপ্তাহে {plan.weeklyHours} ঘণ্টা
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <FlagIcon className="size-4" />
              {progress.milestonesDone}/{progress.milestonesTotal} মাইলস্টোন
            </span>
            <span className="flex items-center gap-1.5">
              <ListChecksIcon className="size-4" />
              {progress.tasksDone}/{progress.tasksTotal} কাজ
            </span>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <CopyForChatButton plan={plan} today={today} />
          <PlanActionsMenu plan={plan} onChangePlan={onChangePlan} />
        </div>
      </div>

      <Progress value={progress.percent} indicatorClassName={plan.status === "completed" ? "bg-success" : undefined} />

      {current && (
        <div className="flex flex-col gap-2 rounded-xl border border-primary/40 bg-primary/5 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-primary">এখন এটাতে ফোকাস 🎯</span>
            <MilestoneTimingBadge milestone={current} today={today} />
          </div>
          <p className="font-semibold">{current.title}</p>
          {openTasks.length > 0 ? (
            <p className="text-sm text-muted-foreground">
              এরপর: {openTasks.find((task) => task.status === "doing")?.title ?? openTasks[0].title}
              {openTasks.length > 1 ? ` (আরও ${openTasks.length - 1}টা)` : ""}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              {current.gate ? `সব কাজ শেষ! এবার শর্তটা মিলিয়ে নাও: ${current.gate}` : "সব কাজ শেষ! মাইলস্টোনে টিক দিয়ে সামনে এগোও 🚀"}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

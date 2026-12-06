import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/dates";
import { getMilestoneTiming } from "../lib/plan-progress";
import type { PlanMilestone } from "../types";

type MilestoneTimingBadgeProps = {
  milestone: PlanMilestone;
  today: string;
};

export function MilestoneTimingBadge({ milestone, today }: MilestoneTimingBadgeProps) {
  const timing = getMilestoneTiming(milestone, today);

  if (timing === "done") {
    return <Badge variant="success">Done{milestone.completedAt ? ` ${formatDate(milestone.completedAt)}` : ""}</Badge>;
  }
  if (!milestone.targetDate) return null;

  const label = `Due ${formatDate(milestone.targetDate)}`;
  if (timing === "overdue") return <Badge variant="destructive">Overdue · {label}</Badge>;
  if (timing === "due_soon") return <Badge variant="warning">{label}</Badge>;
  return <Badge variant="secondary">{label}</Badge>;
}

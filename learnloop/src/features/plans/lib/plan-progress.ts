import { daysBetween } from "@/lib/dates";
import type { Plan, PlanMilestone } from "../types";

export function isMilestoneDone(milestone: PlanMilestone) {
  return Boolean(milestone.completedAt);
}

/** The first milestone that isn't marked done. */
export function getCurrentMilestone(plan: Plan) {
  return plan.milestones.find((milestone) => !isMilestoneDone(milestone)) ?? null;
}

export function getPlanProgress(plan: Plan) {
  const tasks = plan.milestones.flatMap((milestone) => milestone.tasks);
  const tasksDone = tasks.filter((task) => task.status === "done").length;
  const milestonesDone = plan.milestones.filter(isMilestoneDone).length;
  const total = plan.milestones.length;

  return {
    milestonesDone,
    milestonesTotal: total,
    tasksDone,
    tasksTotal: tasks.length,
    percent: total === 0 ? 0 : Math.round((milestonesDone / total) * 100),
  };
}

export type MilestoneTiming = "done" | "overdue" | "due_soon" | "on_track" | "no_date";

export function getMilestoneTiming(milestone: PlanMilestone, today: string): MilestoneTiming {
  if (isMilestoneDone(milestone)) return "done";
  if (!milestone.targetDate) return "no_date";

  const daysLeft = daysBetween(today, milestone.targetDate);
  if (daysLeft < 0) return "overdue";
  if (daysLeft <= 7) return "due_soon";
  return "on_track";
}

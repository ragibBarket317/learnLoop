import "server-only";

import type { Plan, PlanLog, PlanMilestone, PlanTask } from "@/features/plans/types";
import type { PlanDocument } from "../models/plan.model";
import type { PlanLogDocument } from "../models/plan-log.model";
import type { PlanMilestoneDocument } from "../models/plan-milestone.model";
import type { PlanTaskDocument } from "../models/plan-task.model";

export function toPlanTaskDto(task: PlanTaskDocument): PlanTask {
  return {
    id: task.id,
    title: task.title,
    status: task.status,
    completedAt: task.completedOn ?? undefined,
  };
}

export function toPlanLogDto(log: PlanLogDocument): PlanLog {
  return {
    id: log.id,
    kind: log.kind,
    text: log.text,
    createdAt: log.createdAt.toISOString(),
  };
}

function toMilestoneDto(milestone: PlanMilestoneDocument, tasks: PlanTaskDocument[]): PlanMilestone {
  return {
    id: milestone.id,
    title: milestone.title,
    gate: milestone.gate || undefined,
    targetDate: milestone.targetDate ?? undefined,
    completedAt: milestone.completedOn ?? undefined,
    tasks: tasks.filter((task) => task.milestoneId.equals(milestone._id)).map(toPlanTaskDto),
  };
}

export function toPlanDto(
  plan: PlanDocument,
  milestones: PlanMilestoneDocument[],
  tasks: PlanTaskDocument[],
  logs: PlanLogDocument[],
): Plan {
  return {
    id: plan.id,
    title: plan.title,
    goal: plan.goal,
    context: plan.context,
    status: plan.status,
    startDate: plan.startDate,
    targetDate: plan.targetDate ?? undefined,
    weeklyHours: plan.weeklyHours ?? undefined,
    milestones: milestones
      .filter((milestone) => milestone.planId.equals(plan._id))
      .map((milestone) => toMilestoneDto(milestone, tasks)),
    logs: logs.filter((log) => log.planId.equals(plan._id)).map(toPlanLogDto),
    updatedAt: plan.updatedAt.toISOString(),
  };
}

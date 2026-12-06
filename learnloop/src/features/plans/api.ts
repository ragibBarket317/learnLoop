import { api } from "@/lib/api-client";
import type {
  CreateLogInput,
  CreatePlanInput,
  MilestoneInput,
  UpdateMilestoneInput,
  UpdatePlanInput,
  UpdateTaskInput,
} from "./schemas";
import type { Plan, PlanLog, PlanTask } from "./types";

export function createPlan(input: CreatePlanInput) {
  return api<{ plan: Plan }>("/plans", { method: "POST", body: input });
}

export function updatePlan(planId: string, input: UpdatePlanInput) {
  return api<{ plan: Plan }>(`/plans/${planId}`, { method: "PATCH", body: input });
}

export function deletePlan(planId: string) {
  return api(`/plans/${planId}`, { method: "DELETE" });
}

export function addMilestone(planId: string, input: MilestoneInput) {
  return api<{ plan: Plan }>(`/plans/${planId}/milestones`, { method: "POST", body: input });
}

export function updateMilestone(milestoneId: string, input: UpdateMilestoneInput) {
  return api(`/plan-milestones/${milestoneId}`, { method: "PATCH", body: input });
}

export function deleteMilestone(milestoneId: string) {
  return api(`/plan-milestones/${milestoneId}`, { method: "DELETE" });
}

export function addTasks(milestoneId: string, tasks: string[]) {
  return api<{ tasks: PlanTask[] }>(`/plan-milestones/${milestoneId}/tasks`, {
    method: "POST",
    body: { tasks },
  });
}

export function updateTask(taskId: string, input: UpdateTaskInput) {
  return api<{ task: PlanTask }>(`/plan-tasks/${taskId}`, { method: "PATCH", body: input });
}

export function deleteTask(taskId: string) {
  return api(`/plan-tasks/${taskId}`, { method: "DELETE" });
}

export function addLog(planId: string, input: CreateLogInput) {
  return api<{ log: PlanLog }>(`/plans/${planId}/logs`, { method: "POST", body: input });
}

export function deleteLog(logId: string) {
  return api(`/plan-logs/${logId}`, { method: "DELETE" });
}

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { startOfToday, toDateKey } from "@/lib/dates";
import * as planApi from "../api";
import type { CreateLogInput, UpdateMilestoneInput, UpdatePlanInput } from "../schemas";
import type { Plan, PlanMilestone, PlanTask, PlanTaskStatus } from "../types";

function mapMilestones(plan: Plan, change: (milestone: PlanMilestone) => PlanMilestone): Plan {
  return { ...plan, milestones: plan.milestones.map(change) };
}

function mapTasks(plan: Plan, change: (task: PlanTask) => PlanTask): Plan {
  return mapMilestones(plan, (milestone) => ({ ...milestone, tasks: milestone.tasks.map(change) }));
}

function todayKey() {
  return toDateKey(startOfToday());
}

/**
 * Keeps the plan on screen in sync with the server.
 * Small changes show right away and roll back if the request fails.
 */
export function usePlan(initialPlan: Plan) {
  const router = useRouter();
  const [plan, setPlan] = useState(initialPlan);
  const [lastInitialPlan, setLastInitialPlan] = useState(initialPlan);

  // When the page gets fresh data from the server, show it.
  if (initialPlan !== lastInitialPlan) {
    setLastInitialPlan(initialPlan);
    setPlan(initialPlan);
  }

  async function optimistic(next: Plan, request: () => Promise<unknown>) {
    const before = plan;
    setPlan(next);

    try {
      await request();
    } catch (error) {
      setPlan(before);
      throw error;
    }
  }

  async function setTaskStatus(taskId: string, status: PlanTaskStatus) {
    const next = mapTasks(plan, (task) =>
      task.id === taskId
        ? { ...task, status, completedAt: status === "done" ? todayKey() : undefined }
        : task,
    );
    await optimistic(next, () => planApi.updateTask(taskId, { status }));
  }

  async function renameTask(taskId: string, title: string) {
    const next = mapTasks(plan, (task) => (task.id === taskId ? { ...task, title } : task));
    await optimistic(next, () => planApi.updateTask(taskId, { title }));
  }

  async function removeTask(taskId: string) {
    const next = mapMilestones(plan, (milestone) => ({
      ...milestone,
      tasks: milestone.tasks.filter((task) => task.id !== taskId),
    }));
    await optimistic(next, () => planApi.deleteTask(taskId));
  }

  async function addTasks(milestoneId: string, titles: string[]) {
    const { tasks } = await planApi.addTasks(milestoneId, titles);
    setPlan((current) =>
      mapMilestones(current, (milestone) =>
        milestone.id === milestoneId
          ? { ...milestone, completedAt: undefined, tasks: [...milestone.tasks, ...tasks] }
          : milestone,
      ),
    );
  }

  async function changeMilestone(milestoneId: string, input: UpdateMilestoneInput) {
    const next = mapMilestones(plan, (milestone) => {
      if (milestone.id !== milestoneId) return milestone;

      const updated = { ...milestone };
      if (input.title !== undefined) updated.title = input.title;
      if (input.gate !== undefined) updated.gate = input.gate || undefined;
      if (input.targetDate !== undefined) updated.targetDate = input.targetDate ?? undefined;
      if (input.done !== undefined) updated.completedAt = input.done ? todayKey() : undefined;
      return updated;
    });
    await optimistic(next, () => planApi.updateMilestone(milestoneId, input));
  }

  async function removeMilestone(milestoneId: string) {
    const next = { ...plan, milestones: plan.milestones.filter((item) => item.id !== milestoneId) };
    await optimistic(next, () => planApi.deleteMilestone(milestoneId));
  }

  async function addMilestone(title: string) {
    const result = await planApi.addMilestone(plan.id, { title, gate: "", targetDate: "", tasks: [] });
    setPlan(result.plan);
  }

  async function changePlan(input: UpdatePlanInput) {
    const result = await planApi.updatePlan(plan.id, input);
    setPlan(result.plan);
    router.refresh();
  }

  async function addLog(input: CreateLogInput) {
    const { log } = await planApi.addLog(plan.id, input);
    setPlan((current) => ({ ...current, logs: [log, ...current.logs] }));
  }

  async function removeLog(logId: string) {
    const next = { ...plan, logs: plan.logs.filter((log) => log.id !== logId) };
    await optimistic(next, () => planApi.deleteLog(logId));
  }

  return {
    plan,
    setTaskStatus,
    renameTask,
    removeTask,
    addTasks,
    changeMilestone,
    removeMilestone,
    addMilestone,
    changePlan,
    addLog,
    removeLog,
  };
}

export type PlanActions = Omit<ReturnType<typeof usePlan>, "plan">;

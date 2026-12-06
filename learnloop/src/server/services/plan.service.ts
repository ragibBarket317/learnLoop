import "server-only";

import type { Types } from "mongoose";

import type {
  CreateLogInput,
  CreatePlanInput,
  MilestoneInput,
  UpdateMilestoneInput,
  UpdatePlanInput,
  UpdateTaskInput,
} from "@/features/plans/schemas";
import type { PlanStatus } from "@/features/plans/types";
import { toPlanDto } from "../mappers/plan.mapper";
import { getUserToday } from "../mappers/user.mapper";
import { Plan, type PlanDocument } from "../models/plan.model";
import { PlanLog } from "../models/plan-log.model";
import { PlanMilestone } from "../models/plan-milestone.model";
import { PlanTask } from "../models/plan-task.model";
import type { UserDocument } from "../models/user.model";
import { findOwned } from "./ownership";

/** How many log entries a plan carries with it. Older ones stay in the database. */
const LOG_LIMIT = 50;

/** Changes to milestones, tasks and logs count as activity on the plan. */
async function touchPlan(planId: Types.ObjectId) {
  await Plan.updateOne({ _id: planId }, { $set: { updatedAt: new Date() } }, { timestamps: false });
}

async function loadPlan(plan: PlanDocument) {
  const [milestones, tasks, logs] = await Promise.all([
    PlanMilestone.find({ planId: plan._id }).sort({ order: 1 }),
    PlanTask.find({ planId: plan._id }).sort({ order: 1 }),
    PlanLog.find({ planId: plan._id }).sort({ createdAt: -1 }).limit(LOG_LIMIT),
  ]);

  return toPlanDto(plan, milestones, tasks, logs);
}

export async function listPlans(user: UserDocument, status?: PlanStatus) {
  const filter = status ? { userId: user._id, status } : { userId: user._id };
  const plans = await Plan.find(filter).sort({ updatedAt: -1 });
  return Promise.all(plans.map(loadPlan));
}

export async function getPlan(user: UserDocument, planId: string) {
  const plan = await findOwned(Plan, planId, user._id, "Plan");
  return loadPlan(plan);
}

/** The plan a chat should start from: the given one, or the active plan touched most recently. */
export async function findPlanForChat(user: UserDocument, planId?: string) {
  if (planId) return getPlan(user, planId);

  const plan = await Plan.findOne({ userId: user._id, status: "active" }).sort({ updatedAt: -1 });
  return plan ? loadPlan(plan) : null;
}

async function insertMilestones(
  user: UserDocument,
  planId: Types.ObjectId,
  inputs: MilestoneInput[],
  firstOrder: number,
) {
  const milestones = await PlanMilestone.insertMany(
    inputs.map((input, index) => ({
      userId: user._id,
      planId,
      title: input.title,
      gate: input.gate || "",
      targetDate: input.targetDate || null,
      order: firstOrder + index,
    })),
  );

  const lastTask = await PlanTask.findOne({ planId }).sort({ order: -1 });
  let taskOrder = lastTask ? lastTask.order + 1 : 0;

  const tasks = inputs.flatMap((input, index) =>
    input.tasks.map((title) => ({
      userId: user._id,
      planId,
      milestoneId: milestones[index]._id,
      title,
      order: taskOrder++,
    })),
  );

  if (tasks.length > 0) await PlanTask.insertMany(tasks);
  return milestones;
}

export async function createPlan(user: UserDocument, input: CreatePlanInput) {
  const plan = await Plan.create({
    userId: user._id,
    title: input.title,
    goal: input.goal,
    context: input.context,
    startDate: input.startDate || getUserToday(user),
    targetDate: input.targetDate || null,
    weeklyHours: input.weeklyHours ?? null,
  });

  await insertMilestones(user, plan._id, input.milestones, 0);
  await PlanLog.create({
    userId: user._id,
    planId: plan._id,
    kind: "update",
    text: `Plan created with ${input.milestones.length} milestones.`,
  });

  return getPlan(user, plan.id);
}

export async function updatePlan(user: UserDocument, planId: string, input: UpdatePlanInput) {
  const plan = await findOwned(Plan, planId, user._id, "Plan");

  if (input.title !== undefined) plan.title = input.title;
  if (input.goal !== undefined) plan.goal = input.goal;
  if (input.context !== undefined) plan.context = input.context;
  if (input.targetDate !== undefined) plan.targetDate = input.targetDate;
  if (input.weeklyHours !== undefined) plan.weeklyHours = input.weeklyHours;
  if (input.status !== undefined) {
    plan.status = input.status;
    plan.completedAt = input.status === "completed" ? (plan.completedAt ?? new Date()) : null;
  }

  await plan.save();
  return getPlan(user, plan.id);
}

export async function deletePlan(user: UserDocument, planId: string) {
  const plan = await findOwned(Plan, planId, user._id, "Plan");

  await Promise.all([
    PlanTask.deleteMany({ planId: plan._id }),
    PlanMilestone.deleteMany({ planId: plan._id }),
    PlanLog.deleteMany({ planId: plan._id }),
  ]);
  await plan.deleteOne();
}

export async function addMilestone(user: UserDocument, planId: string, input: MilestoneInput) {
  const plan = await findOwned(Plan, planId, user._id, "Plan");
  const last = await PlanMilestone.findOne({ planId: plan._id }).sort({ order: -1 });

  const [milestone] = await insertMilestones(user, plan._id, [input], last ? last.order + 1 : 0);
  await touchPlan(plan._id);
  return milestone;
}

export async function updateMilestone(
  user: UserDocument,
  milestoneId: string,
  input: UpdateMilestoneInput,
) {
  const milestone = await findOwned(PlanMilestone, milestoneId, user._id, "Milestone");

  if (input.title !== undefined) milestone.title = input.title;
  if (input.gate !== undefined) milestone.gate = input.gate;
  if (input.targetDate !== undefined) milestone.targetDate = input.targetDate;
  if (input.done !== undefined) {
    milestone.completedAt = input.done ? (milestone.completedAt ?? new Date()) : null;
    milestone.completedOn = input.done ? (milestone.completedOn ?? getUserToday(user)) : null;
  }

  await milestone.save();
  await touchPlan(milestone.planId);
  return milestone;
}

export async function deleteMilestone(user: UserDocument, milestoneId: string) {
  const milestone = await findOwned(PlanMilestone, milestoneId, user._id, "Milestone");

  await PlanTask.deleteMany({ milestoneId: milestone._id });
  await milestone.deleteOne();
  await touchPlan(milestone.planId);
}

export async function addTasks(user: UserDocument, milestoneId: string, titles: string[]) {
  const milestone = await findOwned(PlanMilestone, milestoneId, user._id, "Milestone");
  const lastTask = await PlanTask.findOne({ planId: milestone.planId }).sort({ order: -1 });
  const firstOrder = lastTask ? lastTask.order + 1 : 0;

  const tasks = await PlanTask.insertMany(
    titles.map((title, index) => ({
      userId: user._id,
      planId: milestone.planId,
      milestoneId: milestone._id,
      title,
      order: firstOrder + index,
    })),
  );

  // New work means the milestone is open again.
  if (milestone.completedAt) {
    milestone.completedAt = null;
    milestone.completedOn = null;
    await milestone.save();
  }

  await touchPlan(milestone.planId);
  return tasks;
}

export async function updateTask(user: UserDocument, taskId: string, input: UpdateTaskInput) {
  const task = await findOwned(PlanTask, taskId, user._id, "Task");

  if (input.title !== undefined) task.title = input.title;
  if (input.status !== undefined && input.status !== task.status) {
    task.status = input.status;
    task.completedAt = input.status === "done" ? new Date() : null;
    task.completedOn = input.status === "done" ? getUserToday(user) : null;
  }

  await task.save();
  await touchPlan(task.planId);
  return task;
}

export async function deleteTask(user: UserDocument, taskId: string) {
  const task = await findOwned(PlanTask, taskId, user._id, "Task");
  await task.deleteOne();
  await touchPlan(task.planId);
}

export async function addLog(user: UserDocument, planId: string, input: CreateLogInput) {
  const plan = await findOwned(Plan, planId, user._id, "Plan");
  const log = await PlanLog.create({
    userId: user._id,
    planId: plan._id,
    kind: input.kind,
    text: input.text,
  });

  await touchPlan(plan._id);
  return log;
}

export async function deleteLog(user: UserDocument, logId: string) {
  const log = await findOwned(PlanLog, logId, user._id, "Log entry");
  await log.deleteOne();
}

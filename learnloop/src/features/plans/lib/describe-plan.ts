import { formatDate } from "@/lib/dates";
import type { Plan, PlanLogKind } from "../types";
import { getCurrentMilestone, getMilestoneTiming, getPlanProgress } from "./plan-progress";

const LOG_LABELS: Record<PlanLogKind, string> = {
  decision: "Decision",
  update: "Update",
  checkin: "Check-in",
  note: "Note",
};

type DescribeOptions = {
  /** How many recent log entries to include. */
  logCount?: number;
  /** Adds ids so Claude can update tasks and milestones with the MCP tools. */
  withIds?: boolean;
};

/**
 * The plan as plain text, written for a new chat with Claude:
 * goal, background, where things stand, what is next and why past choices were made.
 */
export function describePlan(plan: Plan, today: string, options: DescribeOptions = {}) {
  const { logCount = 8, withIds = false } = options;
  const progress = getPlanProgress(plan);
  const current = getCurrentMilestone(plan);
  const id = (value: string) => (withIds ? ` [id: ${value}]` : "");

  const lines: string[] = [
    `# ${plan.title}${id(plan.id)}`,
    `Status: ${plan.status}. Started ${plan.startDate}${plan.targetDate ? `, target ${plan.targetDate}` : ""}.`,
    `Today: ${today}. Progress: ${progress.milestonesDone}/${progress.milestonesTotal} milestones, ${progress.tasksDone}/${progress.tasksTotal} tasks.`,
  ];

  if (plan.weeklyHours) lines.splice(2, 0, `Time available: about ${plan.weeklyHours} hours a week.`);
  if (plan.goal) lines.push("", "## Goal", plan.goal);
  if (plan.context) lines.push("", "## Context", plan.context);

  if (current) {
    const timing = getMilestoneTiming(current, today);
    const due = current.targetDate
      ? ` (due ${formatDate(current.targetDate)}${timing === "overdue" ? ", OVERDUE" : ""})`
      : "";
    const open = current.tasks.filter((task) => task.status !== "done");

    lines.push("", `## Current milestone: ${current.title}${due}${id(current.id)}`);
    if (current.gate) lines.push(`Gate to move on: ${current.gate}`);
    lines.push(
      open.length > 0 ? "Open tasks:" : "All tasks done. Check the gate, then mark the milestone done.",
      ...open.map((task) => `- [${task.status === "doing" ? "doing" : " "}] ${task.title}${id(task.id)}`),
    );
  } else {
    lines.push("", "Every milestone is done.");
  }

  lines.push("", "## All milestones");
  plan.milestones.forEach((milestone, index) => {
    const done = milestone.tasks.filter((task) => task.status === "done").length;
    const mark = milestone.completedAt ? "x" : milestone === current ? ">" : " ";
    const due = milestone.targetDate ? `, due ${milestone.targetDate}` : "";
    lines.push(
      `${index + 1}. [${mark}] ${milestone.title} (${done}/${milestone.tasks.length} tasks${due})${id(milestone.id)}`,
    );
  });

  const logs = plan.logs.slice(0, logCount);
  if (logs.length > 0) {
    lines.push("", "## Recent decisions and updates (newest first)");
    lines.push(
      ...logs.map(
        (log) => `- ${log.createdAt.slice(0, 10)} ${LOG_LABELS[log.kind]}: ${log.text}`,
      ),
    );
  }

  return lines.join("\n");
}

export { LOG_LABELS };

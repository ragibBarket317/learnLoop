/** A plan is a long-term goal (a career switch, a roadmap) split into milestones and tasks. */
export type PlanStatus = "active" | "paused" | "completed" | "archived";

export type PlanTaskStatus = "todo" | "doing" | "done";

/**
 * What a log entry records. Decisions and updates are the plan's memory:
 * a new chat with Claude reads them to know why the plan looks the way it does.
 */
export type PlanLogKind = "decision" | "update" | "checkin" | "note";

export type PlanTask = {
  id: string;
  title: string;
  status: PlanTaskStatus;
  completedAt?: string;
};

export type PlanMilestone = {
  id: string;
  title: string;
  /** What must be true before moving to the next milestone. */
  gate?: string;
  targetDate?: string;
  completedAt?: string;
  tasks: PlanTask[];
};

export type PlanLog = {
  id: string;
  kind: PlanLogKind;
  text: string;
  createdAt: string;
};

export type Plan = {
  id: string;
  title: string;
  goal: string;
  /** Background that a fresh chat needs: the person's situation, constraints, choices so far. */
  context: string;
  status: PlanStatus;
  startDate: string;
  targetDate?: string;
  weeklyHours?: number;
  milestones: PlanMilestone[];
  logs: PlanLog[];
  updatedAt: string;
};

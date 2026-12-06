import { PLAN_LIMITS, type MilestoneInput } from "../schemas";

const HEADING = /^#{1,6}\s+/;
const MILESTONE_KEYWORD = /^(phase|milestone|stage|step|month|week|ধাপ|মাইলস্টোন|ফেজ)\s*[-#:.]?\s*[0-9০-৯]+/i;
/** "Gate: ...", "> Gate - ...", "- GATE: ..." */
const GATE_LINE = /^(>\s*)?([-*•]\s*)?gate\s*[:：\-–—]\s*/i;
/** "# Phase 0 (by 2027-01-15)" or "# Phase 0 @2027-01-15" */
const TRAILING_DATE = /\s*(?:\((?:by|due)?\s*(\d{4}-\d{2}-\d{2})\)|@\s*(\d{4}-\d{2}-\d{2}))\s*$/i;
const LIST_MARKER = /^([-*•+]\s*(\[[ xX]\]\s*)?|[0-9০-৯]+[.)]\s+)/;

function fit(text: string, max: number) {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

function readMilestoneLine(line: string): MilestoneInput {
  const withoutHeading = line.replace(HEADING, "").trim();
  const dateMatch = withoutHeading.match(TRAILING_DATE);
  const title = dateMatch ? withoutHeading.slice(0, dateMatch.index).trim() : withoutHeading;

  return {
    title: fit(title || withoutHeading, PLAN_LIMITS.titleLength),
    gate: "",
    targetDate: dateMatch ? (dateMatch[1] ?? dateMatch[2]) : "",
    tasks: [],
  };
}

/**
 * Turns a plan written as text into milestones and tasks.
 *
 *   # Phase 0 — Backend foundation (by 2027-01-15)
 *   - PostgreSQL joins and indexes
 *   - Docker compose
 *   Gate: ERP schema and 10 report queries
 *
 * Headings (or "Phase 1", "Milestone 2" lines) start a milestone, "Gate:" lines say what
 * must be true to move on, and every other line is a task.
 */
export function parsePlanOutline(text: string): MilestoneInput[] {
  const milestones: MilestoneInput[] = [];

  for (const raw of text.replace(/\t/g, "    ").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;

    if (HEADING.test(line) || MILESTONE_KEYWORD.test(line)) {
      milestones.push(readMilestoneLine(line));
      continue;
    }

    if (milestones.length === 0) {
      milestones.push({ title: "Milestone 1", gate: "", targetDate: "", tasks: [] });
    }

    const current = milestones[milestones.length - 1];

    if (GATE_LINE.test(line)) {
      const gate = line.replace(GATE_LINE, "").trim();
      current.gate = fit(current.gate ? `${current.gate}; ${gate}` : gate, PLAN_LIMITS.gateLength);
      continue;
    }

    const task = line.replace(LIST_MARKER, "").trim();
    if (task) current.tasks.push(fit(task, PLAN_LIMITS.titleLength));
  }

  return milestones;
}

import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { updatePlanSchema } from "@/features/plans/schemas";
import type { UserDocument } from "../../models/user.model";
import { addLog, updatePlan } from "../../services/plan.service";
import { runTool, textResult } from "../tool-result";

export function registerUpdatePlan(server: McpServer, user: UserDocument) {
  server.registerTool(
    "update_plan",
    {
      title: "Update plan",
      description:
        "Changes a plan's title, goal, context, status, target date or weekly hours. When the user's " +
        "situation changes (new job, layoff, new constraint), rewrite context so it stays current, and " +
        "pass reason so the change is logged as a decision.",
      inputSchema: {
        planId: z.string(),
        title: z.string().optional(),
        goal: z.string().optional(),
        context: z.string().optional().describe("Replaces the whole context: send the full updated text"),
        status: z.enum(["active", "paused", "completed", "archived"]).optional(),
        targetDate: z.string().nullable().optional().describe("YYYY-MM-DD, or null to clear"),
        weeklyHours: z.number().nullable().optional(),
        reason: z.string().optional().describe("Why it changed. Saved to the plan's log as a decision."),
      },
    },
    ({ planId, reason, ...changes }) =>
      runTool(async () => {
        const input = updatePlanSchema.parse(changes);
        const plan = await updatePlan(user, planId, input);
        if (reason?.trim()) await addLog(user, planId, { kind: "decision", text: reason.trim() });

        return textResult([`Updated "${plan.title}".`, reason ? "Logged the reason as a decision." : null]);
      }),
  );
}

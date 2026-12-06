import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { describePlan } from "@/features/plans/lib/describe-plan";
import { getUserToday } from "../../mappers/user.mapper";
import type { UserDocument } from "../../models/user.model";
import { findPlanForChat } from "../../services/plan.service";
import { runTool, textResult } from "../tool-result";

export function registerGetPlanContext(server: McpServer, user: UserDocument) {
  server.registerTool(
    "get_plan_context",
    {
      title: "Get plan context",
      description:
        "Returns everything a new chat needs about a plan: goal, the user's background, the current " +
        "milestone and its open tasks, all milestones, and recent decisions with their reasons. " +
        "Call this first whenever the user talks about their plan, career, job search or roadmap. " +
        "Without planId it returns the active plan updated most recently.",
      inputSchema: {
        planId: z.string().optional().describe("Plan id from list_plans"),
        logCount: z.number().int().min(0).max(50).optional().describe("Recent log entries to include. Default 10."),
      },
      annotations: { readOnlyHint: true },
    },
    ({ planId, logCount }) =>
      runTool(async () => {
        const plan = await findPlanForChat(user, planId);
        if (!plan) return textResult(["No active plan. Ask the user if they want to create one."]);

        return textResult([
          describePlan(plan, getUserToday(user), { logCount: logCount ?? 10, withIds: true }),
        ]);
      }),
  );
}

import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import { getCurrentMilestone, getPlanProgress } from "@/features/plans/lib/plan-progress";
import type { UserDocument } from "../../models/user.model";
import { listPlans } from "../../services/plan.service";
import { runTool, textResult } from "../tool-result";

export function registerListPlans(server: McpServer, user: UserDocument) {
  server.registerTool(
    "list_plans",
    {
      title: "List plans",
      description: "Lists the user's long-term plans (career, learning roadmaps) with progress and ids.",
      annotations: { readOnlyHint: true },
    },
    () =>
      runTool(async () => {
        const plans = await listPlans(user);
        if (plans.length === 0) return textResult(["No plans yet. Create one with create_plan."]);

        return textResult(
          plans.map((plan) => {
            const progress = getPlanProgress(plan);
            const current = getCurrentMilestone(plan);
            return `- ${plan.title} (id: ${plan.id}, ${plan.status}): ${progress.milestonesDone}/${progress.milestonesTotal} milestones${current ? `, now on "${current.title}"` : ""}`;
          }),
        );
      }),
  );
}

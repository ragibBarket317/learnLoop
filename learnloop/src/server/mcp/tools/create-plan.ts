import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { parsePlanOutline } from "@/features/plans/lib/parse-plan-outline";
import { createPlanSchema } from "@/features/plans/schemas";
import type { UserDocument } from "../../models/user.model";
import { createPlan } from "../../services/plan.service";
import { runTool, textResult } from "../tool-result";

export function registerCreatePlan(server: McpServer, user: UserDocument) {
  server.registerTool(
    "create_plan",
    {
      title: "Create plan",
      description:
        "Saves a long-term plan agreed in the chat so it survives the conversation. Write each milestone as " +
        "'# Title' (optionally ending with '(by YYYY-MM-DD)'), each task on its own line starting with '- ', " +
        "and what must be true to move on as a 'Gate: ...' line. Put the user's situation, constraints and " +
        "the reasons behind the plan in context. Confirm the plan with the user first.",
      inputSchema: {
        title: z.string(),
        goal: z.string().describe("One or two sentences: what success looks like"),
        context: z
          .string()
          .describe("Background a future chat needs: current job, skills, constraints, why this plan"),
        outline: z.string().describe("Milestones as '# Title', tasks as '- Task', gates as 'Gate: ...'"),
        startDate: z.string().optional().describe("YYYY-MM-DD, default today"),
        targetDate: z.string().optional().describe("YYYY-MM-DD"),
        weeklyHours: z.number().optional().describe("Hours a week the user can give"),
      },
    },
    ({ title, goal, context, outline, startDate, targetDate, weeklyHours }) =>
      runTool(async () => {
        const input = createPlanSchema.parse({
          title,
          goal,
          context,
          startDate: startDate ?? "",
          targetDate: targetDate ?? "",
          weeklyHours: weeklyHours ?? null,
          milestones: parsePlanOutline(outline),
        });

        const plan = await createPlan(user, input);
        const taskCount = plan.milestones.reduce((sum, item) => sum + item.tasks.length, 0);

        return textResult([
          `Saved plan "${plan.title}" (id: ${plan.id}) with ${plan.milestones.length} milestones and ${taskCount} tasks.`,
          "The user can see it on the Plans page in LearnLoop.",
        ]);
      }),
  );
}

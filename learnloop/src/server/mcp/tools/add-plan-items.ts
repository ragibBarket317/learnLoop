import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { parsePlanOutline } from "@/features/plans/lib/parse-plan-outline";
import { createTasksSchema, milestoneInputSchema } from "@/features/plans/schemas";
import { badRequest } from "../../http/app-error";
import type { UserDocument } from "../../models/user.model";
import { addMilestone, addTasks } from "../../services/plan.service";
import { runTool, textResult } from "../tool-result";

export function registerAddPlanItems(server: McpServer, user: UserDocument) {
  server.registerTool(
    "add_plan_items",
    {
      title: "Add plan items",
      description:
        "Adds tasks to a milestone (milestoneId + tasks), or new milestones to the end of a plan " +
        "(planId + outline in the create_plan format).",
      inputSchema: {
        milestoneId: z.string().optional(),
        tasks: z.array(z.string()).optional(),
        planId: z.string().optional(),
        outline: z.string().optional().describe("'# Milestone', '- Task', 'Gate: ...' lines"),
      },
    },
    ({ milestoneId, tasks, planId, outline }) =>
      runTool(async () => {
        if (milestoneId && tasks?.length) {
          const input = createTasksSchema.parse({ tasks });
          const added = await addTasks(user, milestoneId, input.tasks);
          return textResult([
            `Added ${added.length} tasks.`,
            ...added.map((task) => `- ${task.title} (id: ${task.id})`),
          ]);
        }

        if (planId && outline) {
          const milestones = parsePlanOutline(outline).map((item) => milestoneInputSchema.parse(item));
          const added = [];
          for (const milestone of milestones) added.push(await addMilestone(user, planId, milestone));
          return textResult([
            `Added ${added.length} milestones.`,
            ...added.map((milestone) => `- ${milestone.title} (id: ${milestone.id})`),
          ]);
        }

        throw badRequest("Send milestoneId with tasks, or planId with outline.");
      }),
  );
}

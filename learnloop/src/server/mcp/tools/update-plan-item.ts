import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { updateMilestoneSchema, updateTaskSchema } from "@/features/plans/schemas";
import type { UserDocument } from "../../models/user.model";
import { updateMilestone, updateTask } from "../../services/plan.service";
import { runTool, textResult } from "../tool-result";

export function registerUpdatePlanItem(server: McpServer, user: UserDocument) {
  server.registerTool(
    "update_plan_item",
    {
      title: "Update plan item",
      description:
        "Updates a task (taskId: status todo/doing/done, title) or a milestone (milestoneId: title, gate, " +
        "targetDate, done). Mark a milestone done only when the user has met its gate.",
      inputSchema: {
        taskId: z.string().optional(),
        milestoneId: z.string().optional(),
        title: z.string().optional(),
        status: z.enum(["todo", "doing", "done"]).optional().describe("Tasks only"),
        gate: z.string().optional().describe("Milestones only"),
        targetDate: z.string().nullable().optional().describe("Milestones only, YYYY-MM-DD or null"),
        done: z.boolean().optional().describe("Milestones only"),
      },
      annotations: { idempotentHint: true },
    },
    ({ taskId, milestoneId, title, status, gate, targetDate, done }) =>
      runTool(async () => {
        if (taskId) {
          const task = await updateTask(user, taskId, updateTaskSchema.parse({ title, status }));
          return textResult([`Task "${task.title}" is now ${task.status}.`]);
        }

        if (milestoneId) {
          const input = updateMilestoneSchema.parse({ title, gate, targetDate, done });
          const milestone = await updateMilestone(user, milestoneId, input);
          return textResult([
            `Updated milestone "${milestone.title}"${milestone.completedAt ? " (done)" : ""}.`,
          ]);
        }

        return textResult(["Send a taskId or a milestoneId."]);
      }),
  );
}

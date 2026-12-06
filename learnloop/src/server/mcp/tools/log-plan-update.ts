import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { createLogSchema } from "@/features/plans/schemas";
import type { UserDocument } from "../../models/user.model";
import { addLog } from "../../services/plan.service";
import { runTool, textResult } from "../tool-result";

export function registerLogPlanUpdate(server: McpServer, user: UserDocument) {
  server.registerTool(
    "log_plan_update",
    {
      title: "Log plan update",
      description:
        "Adds an entry to the plan's log: the memory future chats read. Log a decision (with its reason) " +
        "whenever the plan changes direction, an update when something happens (got an interview, " +
        "finished a project), and a checkin after a weekly review. Keep each entry to a few sentences.",
      inputSchema: {
        planId: z.string(),
        kind: z.enum(["decision", "update", "checkin", "note"]),
        text: z.string(),
      },
    },
    ({ planId, kind, text }) =>
      runTool(async () => {
        const input = createLogSchema.parse({ kind, text });
        await addLog(user, planId, input);
        return textResult([`Logged a ${kind} on the plan.`]);
      }),
  );
}

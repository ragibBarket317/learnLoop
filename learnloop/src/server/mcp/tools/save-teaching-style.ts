import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import { teachingStyleSchema } from "@/features/settings/schemas";
import type { UserDocument } from "../../models/user.model";
import { updateProfile } from "../../services/user.service";
import { runTool, textResult } from "../tool-result";

export function registerSaveTeachingStyle(server: McpServer, user: UserDocument) {
  server.registerTool(
    "save_teaching_style",
    {
      title: "Save teaching style",
      description:
        "Saves how the user wants to be taught (language, pace, examples, quizzes...). It replaces the old one, " +
        "so include everything that should stay. get_next_lesson returns it with every lesson. " +
        "Ask the user before saving. An empty text clears it.",
      inputSchema: {
        teachingStyle: teachingStyleSchema.describe("The full approach, ideally in the user's own words"),
      },
      annotations: { idempotentHint: true },
    },
    ({ teachingStyle }) =>
      runTool(async () => {
        await updateProfile(user, { teachingStyle });
        return textResult([
          teachingStyle ? "Teaching style saved. Every lesson will follow it." : "Teaching style cleared.",
        ]);
      }),
  );
}

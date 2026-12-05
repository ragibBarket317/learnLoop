import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import type { UserDocument } from "../../models/user.model";
import { updateLesson } from "../../services/lesson.service";
import { runTool, textResult } from "../tool-result";

export function registerSaveLessonNotes(server: McpServer, user: UserDocument) {
  server.registerTool(
    "save_lesson_notes",
    {
      title: "Save lesson notes",
      description: "Saves or replaces the notes of a lesson without marking it done.",
      inputSchema: {
        lessonId: z.string(),
        notes: z.string().max(5000),
      },
      annotations: { idempotentHint: true },
    },
    ({ lessonId, notes }) =>
      runTool(async () => {
        const lesson = await updateLesson(user, lessonId, { notes });
        return textResult([`Notes saved for "${lesson.title}".`]);
      }),
  );
}

import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import type { UserDocument } from "../../models/user.model";
import { findNextLesson, getRecentNotes } from "../../services/learning.service";
import { runTool, textResult } from "../tool-result";

function describeTeachingStyle(teachingStyle: string) {
  if (!teachingStyle) {
    return [
      "",
      "No teaching style saved. Teach step by step. If the user says how they like to learn, offer to save it with save_teaching_style.",
    ];
  }
  return ["", "How the user wants to be taught (follow this):", teachingStyle];
}

export function registerGetNextLesson(server: McpServer, user: UserDocument) {
  server.registerTool(
    "get_next_lesson",
    {
      title: "Get next lesson",
      description:
        "Returns the next unfinished lesson to teach, with notes from the last finished lessons for context. " +
        "Call this at the start of a study session. Without courseId it picks the first active course. " +
        "It also returns how the user wants to be taught: follow that approach.",
      inputSchema: {
        courseId: z.string().optional().describe("Course id from list_courses"),
      },
      annotations: { readOnlyHint: true },
    },
    ({ courseId }) =>
      runTool(async () => {
        const next = await findNextLesson(user, courseId);
        if (!next) return textResult(["Every lesson is done. Nothing left in the active courses."]);

        const notes = await getRecentNotes(user, next.course.id);

        return textResult([
          `Course: ${next.course.title} (id: ${next.course.id})`,
          `Module ${next.moduleNumber}: ${next.courseModule.title}`,
          `Lesson ${next.lessonNumber} of ${next.totalLessons}: ${next.lesson.title}`,
          `Lesson id: ${next.lesson.id}`,
          notes.length > 0 && "\nNotes from recent lessons:",
          ...notes.map((lesson) => `- ${lesson.title}: ${lesson.notes}`),
          ...describeTeachingStyle(user.teachingStyle),
        ]);
      }),
  );
}

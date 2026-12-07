import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { Lesson } from "../../models/lesson.model";
import type { UserDocument } from "../../models/user.model";
import { findNextLesson } from "../../services/learning.service";
import { updateLesson } from "../../services/lesson.service";
import { findOwned } from "../../services/ownership";
import { completeLesson } from "../../services/progress.service";
import { runTool, textResult } from "../tool-result";

export function registerCompleteLesson(server: McpServer, user: UserDocument) {
  server.registerTool(
    "complete_lesson",
    {
      title: "Complete lesson",
      description:
        "Marks a lesson as done after the user has learned it. Saves a short summary as notes. " +
        "Gives XP, updates the streak and returns the next lesson.",
      inputSchema: {
        lessonId: z.string().describe("Lesson id from get_next_lesson"),
        notes: z
          .string()
          .max(2000)
          .optional()
          .describe("2-4 line summary of what the user learned, used for revision and the next session"),
      },
    },
    ({ lessonId, notes }) =>
      runTool(async () => {
        const lesson = await findOwned(Lesson, lessonId, user._id, "Lesson");
        if (notes) await updateLesson(user, lessonId, { notes });

        const result = await completeLesson(user, lessonId);
        const next = await findNextLesson(user, lesson.courseId.toString());

        return textResult([
          `Done. +${result.xpEarned} XP. Streak: ${result.streak} days.`,
          result.dailyGoalReached && "Daily goal reached.",
          result.completedModule &&
            `Module complete: ${result.completedModule.title}${result.completedModule.finishedOnTime ? " (on time, bonus XP)" : ""}.`,
          result.courseCompleted && "The whole course is complete.",
          ...result.newBadges.map((badge) => `New badge: ${badge}.`),
          next ? `Next lesson: ${next.lesson.title} (id: ${next.lesson.id})` : "No lessons left.",
        ]);
      }),
  );
}

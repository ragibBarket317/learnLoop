import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import { getCourseProgress } from "@/features/courses/lib/progress";
import { getLevelInfo } from "@/features/habits/lib/level";
import { toUserDto } from "../../mappers/user.mapper";
import type { UserDocument } from "../../models/user.model";
import { listCourses } from "../../services/course.service";
import { getTodayActivity } from "../../services/habit.service";
import { runTool, textResult } from "../tool-result";

export function registerGetProgress(server: McpServer, user: UserDocument) {
  server.registerTool(
    "get_progress",
    {
      title: "Get progress",
      description: "Today's goal, streak, level and progress of each active course.",
      annotations: { readOnlyHint: true },
    },
    () =>
      runTool(async () => {
        const [today, courses] = await Promise.all([
          getTodayActivity(user),
          listCourses(user, "active"),
        ]);
        const profile = toUserDto(user);
        const level = getLevelInfo(profile.xp);

        return textResult([
          `Today: ${today.lessonsDone}/${profile.dailyGoal} lessons`,
          `Streak: ${profile.streak.current} days (best ${profile.streak.longest})`,
          `Level ${level.level}, ${profile.xp} XP`,
          ...courses.map((course) => {
            const progress = getCourseProgress(course);
            return `- ${course.title}: ${progress.percent}% (${progress.remaining} lessons left)`;
          }),
        ]);
      }),
  );
}

import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import { getCourseProgress, getNextLesson } from "@/features/courses/lib/progress";
import type { UserDocument } from "../../models/user.model";
import { listCourses } from "../../services/course.service";
import { runTool, textResult } from "../tool-result";

export function registerListCourses(server: McpServer, user: UserDocument) {
  server.registerTool(
    "list_courses",
    {
      title: "List courses",
      description: "Lists the user's courses with id, status, progress and the next lesson.",
      annotations: { readOnlyHint: true },
    },
    () =>
      runTool(async () => {
        const courses = await listCourses(user);
        if (courses.length === 0) return textResult(["No courses yet. Use import_course to add one."]);

        return textResult(
          courses.map((course) => {
            const progress = getCourseProgress(course);
            const next = getNextLesson(course);

            return `- ${course.title} (id: ${course.id}, ${course.status}, ${progress.done}/${progress.total} lessons)${next ? ` next: ${next.lesson.title}` : ""}`;
          }),
        );
      }),
  );
}

import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { parseOutline } from "@/features/courses/lib/parse-outline";
import { importCourseSchema } from "@/features/courses/schemas";
import type { UserDocument } from "../../models/user.model";
import { importCourse } from "../../services/course.service";
import { runTool, textResult } from "../tool-result";

export function registerImportCourse(server: McpServer, user: UserDocument) {
  server.registerTool(
    "import_course",
    {
      title: "Import course",
      description:
        "Creates a course from an outline. Write each module as '# Module title' and each lesson " +
        "on its own line starting with '- '. Confirm the outline with the user first.",
      inputSchema: {
        title: z.string(),
        outline: z.string().describe("Markdown outline: '# Module' lines followed by '- Lesson' lines"),
        sourceUrl: z.string().optional(),
        targetEndDate: z.string().optional().describe("Finish date as YYYY-MM-DD; module deadlines are planned from it"),
        asDraft: z.boolean().optional().describe("Save without starting: no reminders until the user starts it"),
      },
    },
    ({ title, outline, sourceUrl, targetEndDate, asDraft }) =>
      runTool(async () => {
        const input = importCourseSchema.parse({
          title,
          sourceUrl: sourceUrl ?? "",
          targetEndDate: targetEndDate ?? "",
          asDraft,
          modules: parseOutline(outline),
        });

        const course = await importCourse(user, input);
        const lessonCount = course.modules.reduce((sum, item) => sum + item.lessons.length, 0);

        return textResult([
          `Added "${course.title}"${course.status === "draft" ? " as a draft" : ""} (id: ${course.id}) with ${course.modules.length} modules and ${lessonCount} lessons.`,
        ]);
      }),
  );
}

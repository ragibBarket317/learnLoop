import "server-only";

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { getModuleProgress } from "@/features/courses/lib/progress";
import type { Course } from "@/features/courses/types";
import type { UserDocument } from "../../models/user.model";
import { getCourse } from "../../services/course.service";
import { runTool, textResult } from "../tool-result";

function moduleSummary(course: Course) {
  return course.modules.map((courseModule, index) => {
    const { done, total } = getModuleProgress(courseModule);
    return `${index + 1}. ${courseModule.title} (${done}/${total})`;
  });
}

function moduleLessons(course: Course, moduleNumber: number) {
  const courseModule = course.modules[moduleNumber - 1];
  if (!courseModule) return [`Module ${moduleNumber} doesn't exist. This course has ${course.modules.length} modules.`];

  return [
    `Module ${moduleNumber}: ${courseModule.title}`,
    ...courseModule.lessons.map(
      (lesson, index) => `${index + 1}. [${lesson.status === "done" ? "x" : " "}] ${lesson.title} (id: ${lesson.id})`,
    ),
  ];
}

export function registerGetCourseOutline(server: McpServer, user: UserDocument) {
  server.registerTool(
    "get_course_outline",
    {
      title: "Get course outline",
      description:
        "Without moduleNumber: the course's modules with done/total counts. " +
        "With moduleNumber: that module's lessons with ids and done marks. Ask for one module at a time.",
      inputSchema: {
        courseId: z.string(),
        moduleNumber: z.number().int().min(1).optional(),
      },
      annotations: { readOnlyHint: true },
    },
    ({ courseId, moduleNumber }) =>
      runTool(async () => {
        const course = await getCourse(user, courseId);

        return textResult([
          `${course.title}`,
          ...(moduleNumber ? moduleLessons(course, moduleNumber) : moduleSummary(course)),
        ]);
      }),
  );
}

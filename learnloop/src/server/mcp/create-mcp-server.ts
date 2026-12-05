import "server-only";

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import type { UserDocument } from "../models/user.model";
import { registerCompleteLesson } from "./tools/complete-lesson";
import { registerGetCourseOutline } from "./tools/get-course-outline";
import { registerGetNextLesson } from "./tools/get-next-lesson";
import { registerGetProgress } from "./tools/get-progress";
import { registerImportCourse } from "./tools/import-course";
import { registerListCourses } from "./tools/list-courses";
import { registerSaveLessonNotes } from "./tools/save-lesson-notes";

const INSTRUCTIONS =
  "LearnLoop tracks the user's courses. To teach: call get_next_lesson, teach that lesson step by step, " +
  "and when the user has understood it call complete_lesson with a short summary as notes.";

/** A new server for every request. Each tool only works on this user's data. */
export function createMcpServer(user: UserDocument) {
  const server = new McpServer(
    { name: "learnloop", version: "1.0.0" },
    { instructions: INSTRUCTIONS },
  );

  registerListCourses(server, user);
  registerGetNextLesson(server, user);
  registerCompleteLesson(server, user);
  registerSaveLessonNotes(server, user);
  registerGetCourseOutline(server, user);
  registerGetProgress(server, user);
  registerImportCourse(server, user);

  return server;
}

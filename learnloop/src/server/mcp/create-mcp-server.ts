import "server-only";

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import type { UserDocument } from "../models/user.model";
import { registerAddPlanItems } from "./tools/add-plan-items";
import { registerCompleteLesson } from "./tools/complete-lesson";
import { registerCreatePlan } from "./tools/create-plan";
import { registerGetCourseOutline } from "./tools/get-course-outline";
import { registerGetNextLesson } from "./tools/get-next-lesson";
import { registerGetPlanContext } from "./tools/get-plan-context";
import { registerGetProgress } from "./tools/get-progress";
import { registerImportCourse } from "./tools/import-course";
import { registerListCourses } from "./tools/list-courses";
import { registerListPlans } from "./tools/list-plans";
import { registerLogPlanUpdate } from "./tools/log-plan-update";
import { registerSaveLessonNotes } from "./tools/save-lesson-notes";
import { registerSaveTeachingStyle } from "./tools/save-teaching-style";
import { registerUpdatePlan } from "./tools/update-plan";
import { registerUpdatePlanItem } from "./tools/update-plan-item";

const INSTRUCTIONS =
  "LearnLoop tracks the user's courses. To teach: call get_next_lesson, teach that lesson the way its " +
  "teaching style says (step by step when none is saved), " +
  "and when the user has understood it call complete_lesson with a short summary as notes. " +
  "LearnLoop also keeps the user's long-term plans (career, job search, roadmaps), so they survive " +
  "between chats. When the user talks about their plan, goals or career, call get_plan_context first " +
  "and answer from it. When a plan is agreed in the chat, offer to save it with create_plan. When a " +
  "decision changes the plan, record why with log_plan_update (or update_plan with a reason), and tick " +
  "off finished work with update_plan_item. When the user says how they want to be taught, save it with " +
  "save_teaching_style so every future lesson follows it.";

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
  registerSaveTeachingStyle(server, user);
  registerGetCourseOutline(server, user);
  registerGetProgress(server, user);
  registerImportCourse(server, user);

  registerListPlans(server, user);
  registerGetPlanContext(server, user);
  registerCreatePlan(server, user);
  registerUpdatePlan(server, user);
  registerLogPlanUpdate(server, user);
  registerAddPlanItems(server, user);
  registerUpdatePlanItem(server, user);

  return server;
}

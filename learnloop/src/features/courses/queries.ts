import "server-only";

import { unstable_rethrow } from "next/navigation";

import { requireSessionUser } from "@/server/auth/session";
import { AppError } from "@/server/http/app-error";
import { getCourse, listCourses } from "@/server/services/course.service";
import type { CourseStatus } from "./types";

export async function getCourses(status?: CourseStatus) {
  const user = await requireSessionUser();
  return listCourses(user, status);
}

export async function getActiveCourses() {
  return getCourses("active");
}

export async function getCourseById(courseId: string) {
  const user = await requireSessionUser();

  try {
    return await getCourse(user, courseId);
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof AppError && error.status === 404) return null;
    throw error;
  }
}

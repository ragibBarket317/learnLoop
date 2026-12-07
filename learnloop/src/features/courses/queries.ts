import "server-only";

import { cachedCourse, cachedCourses } from "@/server/cache/cached-reads";
import { getSessionCacheKey } from "@/server/cache/session-cache-key";
import type { CourseStatus } from "./types";

export async function getCourses(status?: CourseStatus) {
  const { userId, today } = await getSessionCacheKey();
  return cachedCourses(userId, today, status);
}

export async function getActiveCourses() {
  return getCourses("active");
}

export async function getCourseById(courseId: string) {
  const { userId, today } = await getSessionCacheKey();
  return cachedCourse(userId, today, courseId);
}

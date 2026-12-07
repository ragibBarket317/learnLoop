import "server-only";

import { cacheTag } from "next/cache";

import type { BookStatus } from "@/features/books/types";
import type { CourseStatus } from "@/features/courses/types";
import { getNextBadge, listAwards, listBadges } from "../services/award.service";
import { getBook, listBooks } from "../services/book.service";
import { getCourse, listCourses } from "../services/course.service";
import { getActivity } from "../services/habit.service";
import { listNotifications } from "../services/notification.service";
import { getPlan, listPlans } from "../services/plan.service";
import { AppError } from "../http/app-error";
import { loadUserForCache, userDataTags } from "./user-data-cache";

// Cached reads for pages. Each one is keyed by its arguments. `_today` (the user's date)
// is passed in so date-based results start fresh after midnight.
// "remote" uses Vercel's shared cache, so every function instance sees the same data and the same clears.

/** Errors are not cached, so a missing item becomes null instead of a thrown "not found". */
async function nullWhenNotFound<T>(load: () => Promise<T>) {
  try {
    return await load();
  } catch (error) {
    if (error instanceof AppError && error.status === 404) return null;
    throw error;
  }
}

export async function cachedCourses(userId: string, _today: string, status?: CourseStatus) {
  "use cache: remote";
  cacheTag(...userDataTags(userId));
  return listCourses(await loadUserForCache(userId), status);
}

export async function cachedCourse(userId: string, _today: string, courseId: string) {
  "use cache: remote";
  cacheTag(...userDataTags(userId));
  return nullWhenNotFound(async () => getCourse(await loadUserForCache(userId), courseId));
}

export async function cachedBooks(userId: string, _today: string, status?: BookStatus) {
  "use cache: remote";
  cacheTag(...userDataTags(userId));
  return listBooks(await loadUserForCache(userId), status);
}

export async function cachedBook(userId: string, _today: string, bookId: string) {
  "use cache: remote";
  cacheTag(...userDataTags(userId));
  return nullWhenNotFound(async () => getBook(await loadUserForCache(userId), bookId));
}

export async function cachedPlans(userId: string, _today: string) {
  "use cache: remote";
  cacheTag(...userDataTags(userId));
  return listPlans(await loadUserForCache(userId));
}

export async function cachedPlan(userId: string, _today: string, planId: string) {
  "use cache: remote";
  cacheTag(...userDataTags(userId));
  return nullWhenNotFound(async () => getPlan(await loadUserForCache(userId), planId));
}

export async function cachedActivity(userId: string, _today: string, days: number) {
  "use cache: remote";
  cacheTag(...userDataTags(userId));
  return getActivity(await loadUserForCache(userId), days);
}

export async function cachedNextBadge(userId: string, _today: string) {
  "use cache: remote";
  cacheTag(...userDataTags(userId));
  return getNextBadge(await loadUserForCache(userId));
}

export async function cachedBadges(userId: string, _today: string) {
  "use cache: remote";
  cacheTag(...userDataTags(userId));
  return listBadges(await loadUserForCache(userId));
}

export async function cachedAwards(userId: string, _today: string) {
  "use cache: remote";
  cacheTag(...userDataTags(userId));
  return listAwards(await loadUserForCache(userId));
}

export async function cachedNotifications(userId: string, _today: string) {
  "use cache: remote";
  cacheTag(...userDataTags(userId));
  return listNotifications(await loadUserForCache(userId));
}

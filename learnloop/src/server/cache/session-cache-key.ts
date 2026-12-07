import "server-only";

import { requireSessionUser } from "../auth/session";
import { getUserToday } from "../mappers/user.mapper";

/** The logged-in user's id and today's date, the two values every cached read is keyed by. */
export async function getSessionCacheKey() {
  const user = await requireSessionUser();
  return { userId: user.id as string, today: getUserToday(user) };
}

import "server-only";

import { cachedActivity } from "@/server/cache/cached-reads";
import { getSessionCacheKey } from "@/server/cache/session-cache-key";

export async function getActivity(days: number) {
  const { userId, today } = await getSessionCacheKey();
  return cachedActivity(userId, today, days);
}

export async function getTodayActivity() {
  const [today] = await getActivity(1);
  return today;
}

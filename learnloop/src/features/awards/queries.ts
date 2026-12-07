import "server-only";

import { cachedAwards, cachedBadges, cachedNextBadge } from "@/server/cache/cached-reads";
import { getSessionCacheKey } from "@/server/cache/session-cache-key";

export async function getNextBadge() {
  const { userId, today } = await getSessionCacheKey();
  return cachedNextBadge(userId, today);
}

export async function getBadges() {
  const { userId, today } = await getSessionCacheKey();
  return cachedBadges(userId, today);
}

export async function getAwards() {
  const { userId, today } = await getSessionCacheKey();
  return cachedAwards(userId, today);
}

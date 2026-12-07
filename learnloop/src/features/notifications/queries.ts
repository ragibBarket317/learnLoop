import "server-only";

import { cachedNotifications } from "@/server/cache/cached-reads";
import { getSessionCacheKey } from "@/server/cache/session-cache-key";

export async function getNotifications() {
  const { userId, today } = await getSessionCacheKey();
  return cachedNotifications(userId, today);
}

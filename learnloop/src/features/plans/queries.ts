import "server-only";

import { cachedPlan, cachedPlans } from "@/server/cache/cached-reads";
import { getSessionCacheKey } from "@/server/cache/session-cache-key";

export async function getPlans() {
  const { userId, today } = await getSessionCacheKey();
  return cachedPlans(userId, today);
}

export async function getPlanById(planId: string) {
  const { userId, today } = await getSessionCacheKey();
  return cachedPlan(userId, today, planId);
}

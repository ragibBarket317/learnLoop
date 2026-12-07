import "server-only";

import { requireSessionUser } from "@/server/auth/session";
import { getNextBadge as findNextBadge, listAwards, listBadges } from "@/server/services/award.service";

export async function getNextBadge() {
  const user = await requireSessionUser();
  return findNextBadge(user);
}

export async function getBadges() {
  const user = await requireSessionUser();
  return listBadges(user);
}

export async function getAwards() {
  const user = await requireSessionUser();
  return listAwards(user);
}

import "server-only";

import { requireSessionUser } from "@/server/auth/session";
import * as habitService from "@/server/services/habit.service";

export async function getActivity(days: number) {
  const user = await requireSessionUser();
  return habitService.getActivity(user, days);
}

export async function getTodayActivity() {
  const user = await requireSessionUser();
  return habitService.getTodayActivity(user);
}

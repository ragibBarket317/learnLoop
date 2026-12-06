import "server-only";

import { unstable_rethrow } from "next/navigation";

import { requireSessionUser } from "@/server/auth/session";
import { AppError } from "@/server/http/app-error";
import { getPlan, listPlans } from "@/server/services/plan.service";

export async function getPlans() {
  const user = await requireSessionUser();
  return listPlans(user);
}

export async function getPlanById(planId: string) {
  const user = await requireSessionUser();

  try {
    return await getPlan(user, planId);
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof AppError && error.status === 404) return null;
    throw error;
  }
}

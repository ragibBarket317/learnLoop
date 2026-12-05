import "server-only";

import type { NextRequest } from "next/server";

import { getEnv } from "../config/env";
import { unauthorized } from "./app-error";

/** Vercel Cron sends `Authorization: Bearer <CRON_SECRET>`. Anyone else is rejected. */
export function assertCronRequest(request: NextRequest) {
  const { CRON_SECRET } = getEnv();
  const header = request.headers.get("authorization");

  if (!CRON_SECRET || header !== `Bearer ${CRON_SECRET}`) {
    throw unauthorized("Not allowed.");
  }
}

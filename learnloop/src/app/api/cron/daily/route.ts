import { NextResponse } from "next/server";

import { cronRoute } from "@/server/http/api-handler";
import { runDailyReminders } from "@/server/services/reminder.service";

export const maxDuration = 60;

export const GET = cronRoute(async () => {
  const result = await runDailyReminders();
  return NextResponse.json(result);
});

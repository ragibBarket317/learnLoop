import { NextResponse } from "next/server";

import { cronRoute } from "@/server/http/api-handler";
import { runWeeklyReports } from "@/server/services/reminder.service";

export const maxDuration = 60;

export const GET = cronRoute(async () => {
  const result = await runWeeklyReports();
  return NextResponse.json(result);
});

import { NextResponse } from "next/server";
import { z } from "zod";

import { authRoute } from "@/server/http/api-handler";
import { getActivity } from "@/server/services/habit.service";

const querySchema = z.object({
  days: z.coerce.number().int().min(1).max(366).default(182),
});

/** Daily lesson counts for the heatmap and charts. Example: /api/v1/stats?days=90 */
export const GET = authRoute(async (request, { user }) => {
  const { days } = querySchema.parse(Object.fromEntries(request.nextUrl.searchParams));
  const activity = await getActivity(user, days);

  return NextResponse.json({ activity });
});

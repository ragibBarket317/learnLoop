import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { listAwards, listBadges } from "@/server/services/award.service";

export const GET = authRoute(async (_request, { user }) => {
  const [badges, awards] = await Promise.all([listBadges(user), listAwards(user)]);

  return NextResponse.json({ badges, awards });
});

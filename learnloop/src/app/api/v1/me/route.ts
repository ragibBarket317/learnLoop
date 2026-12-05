import { NextResponse } from "next/server";

import { updateProfileSchema } from "@/features/settings/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { toUserDto } from "@/server/mappers/user.mapper";
import { updateProfile } from "@/server/services/user.service";

export const GET = authRoute(async (_request, { user }) => {
  return NextResponse.json({ user: toUserDto(user) });
});

export const PATCH = authRoute(async (request, { user }) => {
  const input = updateProfileSchema.parse(await readJson(request));
  const updatedUser = await updateProfile(user, input);

  return NextResponse.json({ user: toUserDto(updatedUser) });
});

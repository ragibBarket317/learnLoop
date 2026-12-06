import { NextResponse } from "next/server";

import { cloudinaryCredentialsSchema } from "@/features/settings/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import {
  removeCloudinaryCredentials,
  saveCloudinaryCredentials,
} from "@/server/services/cloudinary.service";

/** Checks the keys with Cloudinary and saves them. */
export const POST = authRoute(async (request, { user }) => {
  const input = cloudinaryCredentialsSchema.parse(await readJson(request));
  await saveCloudinaryCredentials(user, input);

  return NextResponse.json({ ok: true });
});

export const DELETE = authRoute(async (_request, { user }) => {
  await removeCloudinaryCredentials(user);
  return NextResponse.json({ ok: true });
});

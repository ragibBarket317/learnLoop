import "server-only";

import type { NextRequest } from "next/server";

import { connectDB } from "../db/connect";
import { unauthorized } from "../http/app-error";
import { User } from "../models/user.model";
import { ACCESS_COOKIE } from "./cookies";
import { verifyAccessToken } from "./tokens";

/** The web app sends the token in a cookie, the mobile app in the Authorization header. */
function readAccessToken(request: NextRequest) {
  const header = request.headers.get("authorization");
  if (header?.startsWith("Bearer ")) return header.slice("Bearer ".length);

  return request.cookies.get(ACCESS_COOKIE)?.value ?? null;
}

export async function findUserByAccessToken(token: string | null | undefined) {
  if (!token) return null;

  const payload = await verifyAccessToken(token);
  if (!payload) return null;

  await connectDB();
  const user = await User.findById(payload.userId);
  if (!user || user.tokenVersion !== payload.tokenVersion) return null;

  return user;
}

export async function getRequestUser(request: NextRequest) {
  const user = await findUserByAccessToken(readAccessToken(request));
  if (!user) throw unauthorized();
  return user;
}

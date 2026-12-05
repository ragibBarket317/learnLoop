import "server-only";

import { NextResponse, type NextRequest } from "next/server";

import { setAuthCookies } from "../auth/cookies";
import { toUserDto } from "../mappers/user.mapper";
import type { UserDocument } from "../models/user.model";

type Tokens = {
  accessToken: string;
  refreshToken: string;
};

/** The mobile app sends `X-Client: mobile` and gets tokens in the body instead of cookies. */
export function isMobileClient(request: NextRequest) {
  return request.headers.get("x-client") === "mobile";
}

export function authResponse(request: NextRequest, user: UserDocument, tokens: Tokens, status = 200) {
  if (isMobileClient(request)) {
    return NextResponse.json({ user: toUserDto(user), ...tokens }, { status });
  }

  const response = NextResponse.json({ user: toUserDto(user) }, { status });
  setAuthCookies(response, tokens);
  return response;
}

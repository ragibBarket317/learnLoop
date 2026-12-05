import { NextResponse, type NextRequest } from "next/server";

import { ACCESS_COOKIE, REFRESH_COOKIE, setAccessCookie } from "@/server/auth/cookies";
import { signAccessToken, verifyAccessToken, verifyRefreshToken } from "@/server/auth/tokens";

// Logged-in users are sent from these pages to the dashboard.
const AUTH_PAGES = ["/login", "/signup", "/forgot-password"];
// Anyone can open these pages.
const PUBLIC_PAGES = [...AUTH_PAGES, "/reset-password"];

/** Returns a fresh access token when the old one expired but the refresh token is still valid. */
async function getRefreshedAccessToken(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  if (!refreshToken) return null;

  const payload = await verifyRefreshToken(refreshToken);
  return payload ? signAccessToken(payload) : null;
}

function withNewAccessCookie(request: NextRequest, accessToken: string) {
  const otherCookies = request.cookies
    .getAll()
    .filter((cookie) => cookie.name !== ACCESS_COOKIE)
    .map((cookie) => `${cookie.name}=${cookie.value}`);

  const headers = new Headers(request.headers);
  headers.set("cookie", [...otherCookies, `${ACCESS_COOKIE}=${accessToken}`].join("; "));

  const response = NextResponse.next({ request: { headers } });
  setAccessCookie(response, accessToken);
  return response;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAuthPage = AUTH_PAGES.some((page) => pathname.startsWith(page));
  const isPublicPage = PUBLIC_PAGES.some((page) => pathname.startsWith(page));

  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  const hasValidAccess = accessToken ? Boolean(await verifyAccessToken(accessToken)) : false;
  const refreshedToken = hasValidAccess ? null : await getRefreshedAccessToken(request);
  const isLoggedIn = hasValidAccess || refreshedToken !== null;

  if (isAuthPage && isLoggedIn) {
    const response = NextResponse.redirect(new URL("/dashboard", request.url));
    if (refreshedToken) setAccessCookie(response, refreshedToken);
    return response;
  }

  if (!isPublicPage && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (refreshedToken) return withNewAccessCookie(request, refreshedToken);

  return NextResponse.next();
}

export const config = {
  // Run on pages only. API routes check auth themselves, and static files need no check.
  matcher: ["/((?!api|logout|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};

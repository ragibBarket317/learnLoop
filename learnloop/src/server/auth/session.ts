import "server-only";

import { cookies } from "next/headers";
import { cache } from "react";
import { redirect } from "next/navigation";

import { ACCESS_COOKIE } from "./cookies";
import { findUserByAccessToken } from "./get-request-user";

/**
 * For Server Components: the logged-in user.
 * If the session is no longer valid, /logout clears the cookies and opens the login page.
 * `cache` makes sure the user is loaded only once per request.
 */
export const requireSessionUser = cache(async () => {
  const cookieStore = await cookies();

  const user = await findUserByAccessToken(cookieStore.get(ACCESS_COOKIE)?.value);
  if (!user) redirect("/logout");

  return user;
});

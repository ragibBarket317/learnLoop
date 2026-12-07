import "server-only";

import { unstable_rethrow } from "next/navigation";
import { NextResponse, type NextRequest } from "next/server";
import { ZodError } from "zod";

import { getRequestUser } from "../auth/get-request-user";
import { clearAllUserDataCache, clearUserDataCache } from "../cache/user-data-cache";
import { connectDB } from "../db/connect";
import type { UserDocument } from "../models/user.model";
import { AppError } from "./app-error";
import { assertCronRequest } from "./cron-auth";

type Handler<Ctx> = (request: NextRequest, context: Ctx) => Promise<Response>;

type AuthHandler<Ctx> = (
  request: NextRequest,
  context: Ctx & { user: UserDocument },
) => Promise<Response>;

function toErrorResponse(error: unknown) {
  if (error instanceof AppError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }

  if (error instanceof ZodError) {
    const message = error.issues[0]?.message ?? "অনুরোধটা ঠিকমতো আসেনি।";
    return NextResponse.json({ error: message, issues: error.issues }, { status: 400 });
  }

  console.error(error);
  return NextResponse.json({ error: "কিছু একটা গড়বড় হয়ে গেল 😵 আবার চেষ্টা করো।" }, { status: 500 });
}

/** Turns thrown errors into JSON responses with the right status code. */
function withErrorHandling<Ctx>(handler: Handler<Ctx>) {
  return async (request: NextRequest, context: Ctx) => {
    try {
      return await handler(request, context);
    } catch (error) {
      // Let Next.js handle its own internal signals (for example "this route is dynamic").
      unstable_rethrow(error);
      return toErrorResponse(error);
    }
  };
}

/** For routes anyone can call, like login and signup. */
export function publicRoute<Ctx>(handler: Handler<Ctx>) {
  return withErrorHandling<Ctx>(async (request, context) => {
    await connectDB();
    return handler(request, context);
  });
}

/** For routes that need a logged-in user. The user is passed in `context.user`. */
export function authRoute<Ctx>(handler: AuthHandler<Ctx>) {
  return withErrorHandling<Ctx>(async (request, context) => {
    const user = await getRequestUser(request);
    const response = await handler(request, { ...context, user });

    // Anything but a read may have changed the user's data, so pages must not show the cached copy.
    if (request.method !== "GET") clearUserDataCache(user.id);
    return response;
  });
}

/** For Vercel Cron jobs. Checks the cron secret before touching the database. */
export function cronRoute<Ctx>(handler: Handler<Ctx>) {
  return withErrorHandling<Ctx>(async (request, context) => {
    assertCronRequest(request);
    await connectDB();
    const response = await handler(request, context);

    // Cron jobs update many users (notifications, streak freezes), so every cached copy is cleared.
    clearAllUserDataCache();
    return response;
  });
}

export async function readJson(request: NextRequest): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return {};
  }
}

import { NextResponse } from "next/server";

import { saveProgressSchema } from "@/features/books/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { saveReadingProgress } from "@/server/services/book.service";

type Context = RouteContext<"/api/v1/books/[bookId]/progress">;

export const PATCH = authRoute<Context>(async (request, { params, user }) => {
  const { bookId } = await params;
  const { page } = saveProgressSchema.parse(await readJson(request));
  const result = await saveReadingProgress(user, bookId, page);

  return NextResponse.json(result);
});

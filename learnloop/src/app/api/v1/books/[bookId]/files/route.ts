import { NextResponse } from "next/server";

import { addBookFileSchema } from "@/features/books/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { addBookFile } from "@/server/services/book.service";

type Context = RouteContext<"/api/v1/books/[bookId]/files">;

/** Adds another uploaded PDF to the end of the book. */
export const POST = authRoute<Context>(async (request, { params, user }) => {
  const { bookId } = await params;
  const input = addBookFileSchema.parse(await readJson(request));
  const book = await addBookFile(user, bookId, input);

  return NextResponse.json({ book }, { status: 201 });
});

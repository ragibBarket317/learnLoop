import { NextResponse } from "next/server";

import { updateBookSchema } from "@/features/books/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { deleteBook, getBook, updateBook } from "@/server/services/book.service";

type Context = RouteContext<"/api/v1/books/[bookId]">;

export const GET = authRoute<Context>(async (_request, { params, user }) => {
  const { bookId } = await params;
  const book = await getBook(user, bookId);

  return NextResponse.json({ book });
});

export const PATCH = authRoute<Context>(async (request, { params, user }) => {
  const { bookId } = await params;
  const input = updateBookSchema.parse(await readJson(request));
  const book = await updateBook(user, bookId, input);

  return NextResponse.json({ book });
});

/** Deletes the book and its PDFs on Cloudinary. `?keepFiles=true` leaves the PDFs on Cloudinary. */
export const DELETE = authRoute<Context>(async (request, { params, user }) => {
  const { bookId } = await params;
  const keepFiles = request.nextUrl.searchParams.get("keepFiles") === "true";
  await deleteBook(user, bookId, { keepFiles });

  return NextResponse.json({ ok: true });
});

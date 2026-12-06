import { NextResponse } from "next/server";

import { createBookSchema } from "@/features/books/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { createBook, listBooks } from "@/server/services/book.service";

export const GET = authRoute(async (_request, { user }) => {
  const books = await listBooks(user);
  return NextResponse.json({ books });
});

/** Creates a book from a PDF that was just uploaded to Cloudinary. */
export const POST = authRoute(async (request, { user }) => {
  const input = createBookSchema.parse(await readJson(request));
  const book = await createBook(user, input);

  return NextResponse.json({ book }, { status: 201 });
});

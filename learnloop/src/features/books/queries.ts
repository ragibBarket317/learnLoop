import "server-only";

import { unstable_rethrow } from "next/navigation";

import { requireSessionUser } from "@/server/auth/session";
import { AppError } from "@/server/http/app-error";
import { getBook, listBooks } from "@/server/services/book.service";

export async function getBooks() {
  const user = await requireSessionUser();
  return listBooks(user);
}

/** Books in progress, the most recently read first. */
export async function getReadingBooks() {
  const user = await requireSessionUser();
  return listBooks(user, "reading");
}

export async function getBookById(bookId: string) {
  const user = await requireSessionUser();

  try {
    return await getBook(user, bookId);
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof AppError && error.status === 404) return null;
    throw error;
  }
}

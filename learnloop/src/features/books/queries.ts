import "server-only";

import { cachedBook, cachedBooks } from "@/server/cache/cached-reads";
import { getSessionCacheKey } from "@/server/cache/session-cache-key";

export async function getBooks() {
  const { userId, today } = await getSessionCacheKey();
  return cachedBooks(userId, today);
}

/** Books in progress, the most recently read first. */
export async function getReadingBooks() {
  const { userId, today } = await getSessionCacheKey();
  return cachedBooks(userId, today, "reading");
}

export async function getBookById(bookId: string) {
  const { userId, today } = await getSessionCacheKey();
  return cachedBook(userId, today, bookId);
}

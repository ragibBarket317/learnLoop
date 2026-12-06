import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BookReader } from "@/features/books/components/reader/book-reader";
import { getBookById } from "@/features/books/queries";

export const metadata: Metadata = {
  title: "Reading",
};

export default async function ReadBookPage({ params, searchParams }: PageProps<"/books/[bookId]/read">) {
  const [{ bookId }, query] = await Promise.all([params, searchParams]);
  const book = await getBookById(bookId);

  if (!book) notFound();

  const requested = Number(typeof query.page === "string" ? query.page : NaN);
  const initialPage = Number.isFinite(requested) && requested > 0 ? requested : book.currentPage;

  return <BookReader book={book} initialPage={initialPage} />;
}

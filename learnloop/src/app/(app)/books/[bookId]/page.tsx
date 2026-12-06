import { notFound } from "next/navigation";

import { BookFiles } from "@/features/books/components/book-detail/book-files";
import { BookOverview } from "@/features/books/components/book-detail/book-overview";
import { SectionGrid } from "@/features/books/components/book-detail/section-grid";
import { getBookById } from "@/features/books/queries";

export default async function BookDetailPage({ params }: PageProps<"/books/[bookId]">) {
  const { bookId } = await params;
  const book = await getBookById(bookId);

  if (!book) notFound();

  return (
    <>
      <BookOverview book={book} />
      <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,22rem)]">
        <SectionGrid book={book} />
        <BookFiles book={book} />
      </div>
    </>
  );
}

import Link from "next/link";
import { LibraryIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BookProgressRow } from "@/features/books/components/book-progress-row";
import type { Book } from "@/features/books/types";

const MAX_BOOKS = 4;

type ReadingBooksProps = {
  books: Book[];
  pagesReadToday: number;
};

function getPagesTodayText(pages: number) {
  if (pages === 0) return "আজ এখনো এক পৃষ্ঠাও পড়া হয়নি 👀";
  return `আজ ${pages} পৃষ্ঠা পড়া শেষ 📖`;
}

export function ReadingBooks({ books, pagesReadToday }: ReadingBooksProps) {
  return (
    <section aria-labelledby="reading-books-title" className="rounded-xl border bg-card p-4 sm:p-6 lg:col-span-3">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div className="flex flex-wrap items-baseline gap-x-3">
          <h2 id="reading-books-title" className="text-lg font-semibold">
            এখন পড়ছি
          </h2>
          <span className="text-sm text-muted-foreground">{getPagesTodayText(pagesReadToday)}</span>
        </div>
        <Button variant="link" className="px-0" asChild>
          <Link href="/books">All books</Link>
        </Button>
      </div>

      {books.length === 0 ? (
        <div className="flex flex-col items-start gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <LibraryIcon className="size-5 shrink-0" />
          <p className="flex-1">কোনো বই চলছে না। একটা PDF যোগ করো আর ছোট ছোট সেকশনে পড়ো।</p>
          <Button variant="outline" size="sm" asChild>
            <Link href="/books/new">Add book</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
          {books.slice(0, MAX_BOOKS).map((book) => (
            <BookProgressRow key={book.id} book={book} />
          ))}
        </div>
      )}
    </section>
  );
}

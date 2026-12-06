import Link from "next/link";
import { LibraryIcon } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import type { Book } from "../../types";
import { BookCard } from "./book-card";

export function BookList({ books }: { books: Book[] }) {
  if (books.length === 0) {
    return (
      <EmptyState
        icon={LibraryIcon}
        title="No books yet"
        description="Add a PDF and read it here. It's split into sections of 10 pages, and your place is saved as you read."
        action={
          <Button asChild>
            <Link href="/books/new">Add a book</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

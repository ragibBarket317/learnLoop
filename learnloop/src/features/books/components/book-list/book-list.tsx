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
        title="বইয়ের তাক এখনো ফাঁকা 📚"
        description="একটা PDF যোগ করো আর এখানেই পড়ো। ১০ পৃষ্ঠার সেকশনে ভাগ হয়ে যাবে, আর কোথায় ছিলে সেটা আমরা মনে রাখব।"
        action={
          <Button asChild>
            <Link href="/books/new">Add book</Link>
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

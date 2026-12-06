import type { Metadata } from "next";
import Link from "next/link";
import { PlusIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { BookList } from "@/features/books/components/book-list/book-list";
import { getBooks } from "@/features/books/queries";

export const metadata: Metadata = {
  title: "Books",
};

export default async function BooksPage() {
  const books = await getBooks();

  return (
    <>
      <PageHeader
        title="Books"
        description="Read your PDFs here, ten pages at a time. Your place is saved as you go."
        actions={
          <Button asChild>
            <Link href="/books/new">
              <PlusIcon />
              Add book
            </Link>
          </Button>
        }
      />
      <BookList books={books} />
    </>
  );
}

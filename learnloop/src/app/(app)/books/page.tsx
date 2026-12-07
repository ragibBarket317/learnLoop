import type { Metadata } from "next";
import Link from "next/link";
import { PlusIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { BookList } from "@/features/books/components/book-list/book-list";
import { getBooks } from "@/features/books/queries";

export const metadata: Metadata = {
  title: "বই",
};

export default async function BooksPage() {
  const books = await getBooks();

  return (
    <>
      <PageHeader
        title="আমার বইয়ের তাক"
        description="এখানে PDF পড়ো, দশ পৃষ্ঠা করে করে। কোথায় থেমেছিলে, আমরা মনে রাখি।"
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

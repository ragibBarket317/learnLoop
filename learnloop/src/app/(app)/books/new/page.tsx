import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { BookAddForm } from "@/features/books/components/book-add/book-add-form";
import { getCurrentUser } from "@/features/user/queries";

export const metadata: Metadata = {
  title: "Add book",
};

export default async function NewBookPage() {
  const user = await getCurrentUser();

  return (
    <>
      <PageHeader
        title="Add a book"
        description="Upload a PDF. If the book comes in parts, add the first part now and the rest later."
      />
      <BookAddForm cloudinaryConnected={user.cloudinary.connected} />
    </>
  );
}

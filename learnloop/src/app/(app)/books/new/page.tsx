import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { BookAddForm } from "@/features/books/components/book-add/book-add-form";
import { getCurrentUser } from "@/features/user/queries";

export const metadata: Metadata = {
  title: "বই যোগ করো",
};

export default async function NewBookPage() {
  const user = await getCurrentUser();

  return (
    <>
      <PageHeader
        title="নতুন বই যোগ করো 📖"
        description="একটা PDF আপলোড করো। বই কয়েক ভাগে থাকলে প্রথম ভাগটা এখন দাও, বাকিগুলো পরে।"
      />
      <BookAddForm cloudinaryConnected={user.cloudinary.connected} />
    </>
  );
}

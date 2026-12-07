"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CloudOffIcon } from "lucide-react";
import { toast } from "sonner";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getErrorMessage } from "@/lib/api-client";
import { createBook } from "../../api";
import { isPdf, usePdfUpload } from "../../hooks/use-pdf-upload";
import { PdfFileInput } from "../pdf-file-input";

export function BookAddForm({ cloudinaryConnected }: { cloudinaryConnected: boolean }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [pagesPerSection, setPagesPerSection] = useState("10");
  const [file, setFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { upload, progress } = usePdfUpload();

  if (!cloudinaryConnected) {
    return (
      <EmptyState
        icon={CloudOffIcon}
        title="আগে Cloudinary জুড়ে দাও ☁️"
        description="বইয়ের PDF তোমার নিজের Cloudinary অ্যাকাউন্টে থাকে। সেটিংসে গিয়ে cloud name, API key আর secret দিয়ে দাও।"
        action={
          <Button asChild>
            <Link href="/settings">Go to settings</Link>
          </Button>
        }
      />
    );
  }

  function handleFile(next: File | null) {
    if (next && !isPdf(next)) {
      toast.error("PDF ফাইল দাও ভাই, ছবি-গান না 😅");
      return;
    }
    setFile(next);
    if (next && !title) setTitle(next.name.replace(/\.pdf$/i, "").replace(/[_-]+/g, " ").trim());
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file || !title.trim() || isSaving) return;

    setIsSaving(true);

    try {
      const uploaded = await upload(file);
      const { book } = await createBook({
        title: title.trim(),
        author: author.trim(),
        pagesPerSection: Number(pagesPerSection) || 10,
        ...uploaded,
      });

      toast.success("বই যোগ হলো! 📚", {
        description: `${book.totalPages} পৃষ্ঠা, ${Math.ceil(book.totalPages / book.pagesPerSection)}টা সেকশনে ভাগ করা।`,
      });
      router.push(`/books/${book.id}`);
    } catch (error) {
      toast.error(getErrorMessage(error));
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-2xl flex-col gap-6">
      <fieldset className="grid gap-4 rounded-xl border bg-card p-5 sm:grid-cols-[1fr_1fr_8rem]">
        <legend className="sr-only">Book details</legend>
        <div className="flex flex-col gap-2 sm:col-span-3">
          <Label htmlFor="book-file">PDF</Label>
          <PdfFileInput id="book-file" file={file} onChange={handleFile} progress={progress} disabled={isSaving} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="book-title">Title</Label>
          <Input id="book-title" value={title} onChange={(event) => setTitle(event.target.value)} required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="book-author">Author (optional)</Label>
          <Input id="book-author" value={author} onChange={(event) => setAuthor(event.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="book-section">Pages per section</Label>
          <Input
            id="book-section"
            type="number"
            min={1}
            max={200}
            value={pagesPerSection}
            onChange={(event) => setPagesPerSection(event.target.value)}
          />
        </div>
      </fieldset>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={() => router.back()} disabled={isSaving}>
          Cancel
        </Button>
        <Button type="submit" disabled={!file || !title.trim() || isSaving}>
          {isSaving ? (progress !== null ? `Uploading ${progress}%` : "Saving") : "Upload and add"}
        </Button>
      </div>
    </form>
  );
}

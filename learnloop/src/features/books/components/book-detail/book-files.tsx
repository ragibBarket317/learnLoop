"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ExternalLinkIcon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getErrorMessage } from "@/lib/api-client";
import { addBookFile } from "../../api";
import { formatBytes, isPdf, usePdfUpload } from "../../hooks/use-pdf-upload";
import { getOriginalPdfUrl } from "../../lib/book-pages";
import type { Book } from "../../types";
import { PdfFileInput } from "../pdf-file-input";

/** The PDFs that make up the book, in reading order, and a way to add the next part. */
export function BookFiles({ book }: { book: Book }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { upload, progress } = usePdfUpload();

  async function handleAdd() {
    if (!file) return;
    if (!isPdf(file)) {
      toast.error("Choose a PDF file.");
      return;
    }

    setIsSaving(true);
    try {
      const uploaded = await upload(file);
      const result = await addBookFile(book.id, uploaded);
      const added = result.book.totalPages - book.totalPages;
      toast.success(`Added ${added} pages`, { description: `${result.book.title} now has ${result.book.totalPages} pages.` });
      setOpen(false);
      setFile(null);
      router.refresh();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="flex flex-col gap-3 rounded-xl border bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="font-semibold">PDF parts</h2>
          <p className="text-xs text-muted-foreground">Read in this order. Add the next part when it&apos;s ready.</p>
        </div>
        <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
          <PlusIcon />
          Add part
        </Button>
      </div>

      <ol className="flex flex-col divide-y text-sm">
        {book.files.map((item, index) => (
          <li key={item.id} className="flex items-center gap-3 py-2">
            <span className="w-5 shrink-0 text-xs text-muted-foreground tabular-nums">{index + 1}</span>
            <span className="flex flex-1 flex-col">
              <span className="line-clamp-1">{item.originalName || `Part ${index + 1}`}</span>
              <span className="text-xs text-muted-foreground">
                Pages {item.startPage}–{item.startPage + item.pages - 1} · {formatBytes(item.bytes)}
              </span>
            </span>
            <a
              href={getOriginalPdfUrl(item)}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground"
              aria-label="Open the original PDF"
              title="Open the original PDF (on a free Cloudinary account, needs PDF delivery turned on)"
            >
              <ExternalLinkIcon className="size-4" />
            </a>
          </li>
        ))}
      </ol>

      <Dialog open={open} onOpenChange={(next) => !isSaving && setOpen(next)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add the next part</DialogTitle>
            <DialogDescription>Its pages are added after page {book.totalPages}.</DialogDescription>
          </DialogHeader>
          <PdfFileInput id="book-part" file={file} onChange={setFile} progress={progress} disabled={isSaving} />
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)} disabled={isSaving}>
              Cancel
            </Button>
            <Button onClick={handleAdd} disabled={!file || isSaving}>
              {isSaving ? "Uploading" : "Add part"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}

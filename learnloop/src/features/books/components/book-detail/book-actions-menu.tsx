"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2Icon, EllipsisIcon, PauseIcon, PlayIcon, Trash2Icon } from "lucide-react";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getErrorMessage } from "@/lib/api-client";
import { deleteBook, updateBook } from "../../api";
import type { Book, BookStatus } from "../../types";

export function BookActionsMenu({ book }: { book: Book }) {
  const router = useRouter();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  async function changeStatus(status: BookStatus, message: string) {
    try {
      await updateBook(book.id, { status });
      toast.success(message);
      router.refresh();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  async function handleDelete(keepFiles: boolean) {
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await deleteBook(book.id, keepFiles);
      toast.success(keepFiles ? "Book deleted. The PDF stays on Cloudinary." : "Book and PDF deleted");
      router.push("/books");
      router.refresh();
    } catch (error) {
      // Nothing was deleted. Show why, and offer to delete the book here only.
      setDeleteError(getErrorMessage(error));
      setIsDeleting(false);
    }
  }

  function handleDialogChange(open: boolean) {
    setConfirmDelete(open);
    if (!open) setDeleteError(null);
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Book actions">
            <EllipsisIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {book.status === "reading" && (
            <DropdownMenuItem onSelect={() => changeStatus("paused", "Book paused")}>
              <PauseIcon />
              Pause
            </DropdownMenuItem>
          )}
          {book.status !== "reading" && (
            <DropdownMenuItem onSelect={() => changeStatus("reading", "Back to reading")}>
              <PlayIcon />
              Mark as reading
            </DropdownMenuItem>
          )}
          {book.status !== "finished" && (
            <DropdownMenuItem onSelect={() => changeStatus("finished", "Book finished")}>
              <CheckCircle2Icon />
              Mark as finished
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive" onSelect={() => setConfirmDelete(true)}>
            <Trash2Icon />
            Delete book
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={confirmDelete} onOpenChange={handleDialogChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {book.title}?</DialogTitle>
            <DialogDescription>
              Your reading progress and the PDFs on your Cloudinary account will be deleted. This can&apos;t be
              undone.
            </DialogDescription>
          </DialogHeader>
          {deleteError && (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
              Nothing was deleted. {deleteError}
            </p>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => handleDialogChange(false)}>
              Cancel
            </Button>
            {deleteError && (
              <Button variant="outline" onClick={() => handleDelete(true)} disabled={isDeleting}>
                Delete here only
              </Button>
            )}
            <Button variant="destructive" onClick={() => handleDelete(false)} disabled={isDeleting}>
              {isDeleting ? "Deleting" : deleteError ? "Try again" : "Delete book"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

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
      toast.success(keepFiles ? "বই মুছে গেছে। PDF টা Cloudinary-তে রয়ে গেল।" : "বই আর PDF দুটোই মুছে গেছে 🗑️");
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
          <Button variant="outline" size="icon" aria-label="Book options">
            <EllipsisIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {book.status === "reading" && (
            <DropdownMenuItem onSelect={() => changeStatus("paused", "বই একটু বিশ্রামে 😴")}>
              <PauseIcon />
              Pause
            </DropdownMenuItem>
          )}
          {book.status !== "reading" && (
            <DropdownMenuItem onSelect={() => changeStatus("reading", "আবার পড়া শুরু! 📖")}>
              <PlayIcon />
              Mark as reading
            </DropdownMenuItem>
          )}
          {book.status !== "finished" && (
            <DropdownMenuItem onSelect={() => changeStatus("finished", "বই শেষ! তুমি তো বইপোকা 🐛")}>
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
            <DialogTitle>{book.title} মুছে ফেলবে? 😱</DialogTitle>
            <DialogDescription>
              তোমার পড়ার হিসাব আর Cloudinary-র PDF দুটোই মুছে যাবে। একবার মুছলে আর ফেরত
              আসবে না।
            </DialogDescription>
          </DialogHeader>
          {deleteError && (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
              কিছুই মোছা হয়নি। {deleteError}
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
              {isDeleting ? "Deleting" : deleteError ? "Try again" : "Yes, delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

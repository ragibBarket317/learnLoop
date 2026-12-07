import Link from "next/link";

import { Progress } from "@/components/ui/progress";
import { getBookProgress, getSectionNumber } from "../lib/book-pages";
import type { Book } from "../types";

type BookProgressRowProps = {
  book: Book;
};

export function BookProgressRow({ book }: BookProgressRowProps) {
  const progress = getBookProgress(book);
  const sectionNumber = getSectionNumber(book, book.currentPage);
  const pagesLeft = book.totalPages - progress.pagesRead;

  return (
    <Link href={`/books/${book.id}/read`} className="group flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <span className="line-clamp-1 font-medium group-hover:text-primary">{book.title}</span>
        <span className="text-sm text-muted-foreground">{progress.percent}%</span>
      </div>
      <Progress value={progress.percent} />
      <p className="line-clamp-1 text-sm text-muted-foreground">
        সেকশন {sectionNumber}/{progress.sectionsTotal}, পৃষ্ঠা {book.currentPage} · আর {pagesLeft} পৃষ্ঠা বাকি
      </p>
    </Link>
  );
}

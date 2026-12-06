import Link from "next/link";
import { BookOpenTextIcon, LayersIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getBookProgress, getSectionNumber } from "../../lib/book-pages";
import type { Book } from "../../types";
import { BookStatusBadge } from "../book-status-badge";

export function BookCard({ book }: { book: Book }) {
  const progress = getBookProgress(book);
  const isFinished = book.status === "finished";

  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <Link href={`/books/${book.id}`} className="group flex flex-col gap-1">
          <h2 className="text-lg font-semibold group-hover:text-primary">{book.title}</h2>
          {book.author && <p className="text-sm text-muted-foreground">by {book.author}</p>}
        </Link>
        <BookStatusBadge status={book.status} />
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <BookOpenTextIcon className="size-4" />
          {progress.pagesRead}/{book.totalPages} pages
        </span>
        <span className="flex items-center gap-1.5">
          <LayersIcon className="size-4" />
          {progress.sectionsDone}/{progress.sectionsTotal} sections
        </span>
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              {isFinished ? "Finished" : `Section ${getSectionNumber(book, book.currentPage)}, page ${book.currentPage}`}
            </span>
            <span className="font-medium">{progress.percent}%</span>
          </div>
          <Progress value={progress.percent} indicatorClassName={isFinished ? "bg-success" : undefined} />
        </div>
        <Button asChild variant={isFinished ? "outline" : "default"} size="sm" className="self-start">
          <Link href={`/books/${book.id}/read`}>{isFinished ? "Read again" : "Continue reading"}</Link>
        </Button>
      </div>
    </div>
  );
}

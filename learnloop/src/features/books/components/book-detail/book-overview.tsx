import Link from "next/link";
import { BookOpenTextIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatTimeAgo } from "@/lib/dates";
import { getBookProgress, getSectionNumber } from "../../lib/book-pages";
import type { Book } from "../../types";
import { BookStatusBadge } from "../book-status-badge";
import { BookActionsMenu } from "./book-actions-menu";

export function BookOverview({ book }: { book: Book }) {
  const progress = getBookProgress(book);
  const isFinished = book.status === "finished";

  return (
    <div className="mb-6 flex flex-col gap-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold sm:text-3xl">{book.title}</h1>
            <BookStatusBadge status={book.status} />
          </div>
          {book.author && <p className="text-muted-foreground">by {book.author}</p>}
          <p className="text-sm text-muted-foreground">
            {progress.pagesRead}/{book.totalPages} pages · {progress.sectionsDone}/{progress.sectionsTotal} sections
            {book.lastReadAt ? ` · last read ${formatTimeAgo(book.lastReadAt)}` : ""}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button asChild>
            <Link href={`/books/${book.id}/read`}>
              <BookOpenTextIcon />
              {isFinished
                ? "Read again"
                : book.furthestPage === 0
                  ? "Start reading"
                  : `Continue · page ${book.currentPage}`}
            </Link>
          </Button>
          <BookActionsMenu book={book} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            {isFinished ? "Finished" : `In section ${getSectionNumber(book, book.currentPage)}`}
          </span>
          <span className="font-medium">{progress.percent}%</span>
        </div>
        <Progress value={progress.percent} indicatorClassName={isFinished ? "bg-success" : undefined} />
      </div>
    </div>
  );
}

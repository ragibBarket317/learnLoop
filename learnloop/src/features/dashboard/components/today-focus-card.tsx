import Link from "next/link";
import { CheckIcon, PartyPopperIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { FocusLesson } from "../types";
import { UpNextList } from "./up-next-list";

type TodayFocusCardProps = {
  courseId: string;
  courseTitle: string;
  lesson?: FocusLesson;
  upNext: FocusLesson[];
  isSaving: boolean;
  onComplete: () => void;
  className?: string;
};

export function TodayFocusCard({
  courseId,
  courseTitle,
  lesson,
  upNext,
  isSaving,
  onComplete,
  className,
}: TodayFocusCardProps) {
  return (
    <section
      aria-labelledby="today-focus-title"
      className={cn(
        "relative flex flex-col gap-6 overflow-hidden rounded-xl border bg-card p-6",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 text-sm">
        <p id="today-focus-title" className="font-medium text-muted-foreground">
          Today&apos;s lesson
        </p>
        <Link href={`/courses/${courseId}`} className="text-primary hover:underline">
          {courseTitle}
        </Link>
      </div>

      {lesson ? (
        <>
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">
              Module {lesson.moduleNumber}: {lesson.moduleTitle}
            </p>
            <h2 className="text-2xl leading-snug font-bold sm:text-[1.75rem]">
              <span className="highlighter">{lesson.title}</span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={onComplete} disabled={isSaving}>
              <CheckIcon />
              {isSaving ? "Saving" : "Mark as done"}
            </Button>
            <Button size="lg" variant="ghost" asChild>
              <Link href={`/courses/${courseId}`}>Open course</Link>
            </Button>
          </div>
          <UpNextList lessons={upNext} />
        </>
      ) : (
        <div className="flex flex-col items-start gap-2">
          <PartyPopperIcon className="size-8 text-primary" />
          <h2 className="text-2xl font-bold">Course complete</h2>
          <p className="text-muted-foreground">Pick your next course to keep the streak going.</p>
        </div>
      )}
    </section>
  );
}

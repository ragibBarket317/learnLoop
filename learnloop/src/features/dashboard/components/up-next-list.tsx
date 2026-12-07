import type { FocusLesson } from "../types";

type UpNextListProps = {
  lessons: FocusLesson[];
};

export function UpNextList({ lessons }: UpNextListProps) {
  if (lessons.length === 0) return null;

  return (
    <div className="border-t pt-4">
      <p className="mb-2 text-sm font-medium text-muted-foreground">এরপর আসছে</p>
      <ol className="flex flex-col gap-2">
        {lessons.map((lesson) => (
          <li key={lesson.id} className="flex items-center gap-3 text-sm">
            <span className="size-2 shrink-0 rounded-full border-2 border-primary/50" />
            <span className="truncate">{lesson.title}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

import { ListTreeIcon } from "lucide-react";

import type { ParsedModule } from "../../lib/parse-outline";

type OutlinePreviewProps = {
  modules: ParsedModule[];
};

export function OutlinePreview({ modules }: OutlinePreviewProps) {
  const lessonCount = modules.reduce((total, module) => total + module.lessons.length, 0);

  return (
    <aside className="flex h-fit flex-col gap-4 rounded-xl border bg-card p-5 lg:sticky lg:top-24">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Preview</h2>
        <p className="text-sm text-muted-foreground">
          {modules.length} modules, {lessonCount} lessons
        </p>
      </div>

      {modules.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-10 text-center text-sm text-muted-foreground">
          <ListTreeIcon className="size-6" />
          Your modules and lessons will show up here as you paste.
        </div>
      ) : (
        <ol className="flex max-h-[32rem] flex-col gap-4 overflow-y-auto pr-1">
          {modules.map((module, index) => (
            <li key={`${module.title}-${index}`} className="flex flex-col gap-1.5">
              <p className="text-sm font-semibold">
                <span className="mr-2 text-primary">{index + 1}</span>
                {module.title}
              </p>
              <ul className="flex flex-col gap-1 border-l-2 border-primary/20 pl-4">
                {module.lessons.map((lesson, lessonIndex) => (
                  <li key={`${lesson}-${lessonIndex}`} className="text-sm text-muted-foreground">
                    {lesson}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      )}
    </aside>
  );
}

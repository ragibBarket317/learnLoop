import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { LessonFile, Module } from "../../types";
import { LessonRow } from "./lesson-row";
import { ModuleSummary } from "./module-summary";

type ModuleItemProps = {
  module: Module;
  moduleNumber: number;
  predictedDate?: string;
  onToggleLesson: (lessonId: string) => void;
  onSaveNotes: (lessonId: string, notes: string) => Promise<void>;
  onFilesChange: (lessonId: string, files: LessonFile[]) => void;
};

export function ModuleItem({
  module,
  moduleNumber,
  predictedDate,
  onToggleLesson,
  onSaveNotes,
  onFilesChange,
}: ModuleItemProps) {
  return (
    <AccordionItem value={module.id} className="rounded-xl border bg-card">
      <AccordionTrigger className="rounded-xl px-5 py-4">
        <ModuleSummary module={module} moduleNumber={moduleNumber} predictedDate={predictedDate} />
      </AccordionTrigger>
      <AccordionContent className="border-t px-2 py-2 sm:px-3">
        <ul className="flex flex-col">
          {module.lessons.map((lesson, index) => (
            <LessonRow
              key={lesson.id}
              lesson={lesson}
              lessonNumber={index + 1}
              onToggle={onToggleLesson}
              onSaveNotes={onSaveNotes}
              onFilesChange={onFilesChange}
            />
          ))}
        </ul>
      </AccordionContent>
    </AccordionItem>
  );
}

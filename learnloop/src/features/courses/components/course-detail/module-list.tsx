"use client";

import { useState } from "react";
import { CheckIcon, PencilIcon } from "lucide-react";

import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { isModuleComplete } from "../../lib/progress";
import type { LessonFile, Module } from "../../types";
import { ModuleItem } from "./module-item";
import { OutlineEditor } from "./outline-editor";

type ModuleListProps = {
  courseId: string;
  modules: Module[];
  predictedDates: Record<string, string>;
  onToggleLesson: (lessonId: string) => void;
  onSaveNotes: (lessonId: string, notes: string) => Promise<void>;
  onFilesChange: (lessonId: string, files: LessonFile[]) => void;
};

export function ModuleList({
  courseId,
  modules,
  predictedDates,
  onToggleLesson,
  onSaveNotes,
  onFilesChange,
}: ModuleListProps) {
  const [isEditing, setIsEditing] = useState(false);
  const firstOpenModule = modules.find((module) => !isModuleComplete(module));
  const defaultOpen = firstOpenModule ? [firstOpenModule.id] : [];

  return (
    <section aria-labelledby="modules-title">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id="modules-title" className="text-lg font-semibold">
          মডিউলগুলো
        </h2>
        <Button
          variant={isEditing ? "default" : "outline"}
          size="sm"
          onClick={() => setIsEditing((editing) => !editing)}
        >
          {isEditing ? <CheckIcon /> : <PencilIcon />}
          {isEditing ? "Done" : "Edit modules"}
        </Button>
      </div>

      {isEditing ? (
        <OutlineEditor courseId={courseId} modules={modules} />
      ) : (
        <Accordion type="multiple" defaultValue={defaultOpen} className="flex flex-col gap-3">
          {modules.map((module, index) => (
            <ModuleItem
              key={module.id}
              module={module}
              moduleNumber={index + 1}
              predictedDate={predictedDates[module.id]}
              onToggleLesson={onToggleLesson}
              onSaveNotes={onSaveNotes}
              onFilesChange={onFilesChange}
            />
          ))}
        </Accordion>
      )}
    </section>
  );
}

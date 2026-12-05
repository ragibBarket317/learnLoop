"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { PlusIcon, Trash2Icon } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getErrorMessage } from "@/lib/api-client";
import {
  addLesson,
  addModule,
  deleteLesson,
  deleteModule,
  renameLesson,
  renameModule,
} from "../../api";
import { parseOutline } from "../../lib/parse-outline";
import type { Module } from "../../types";
import { EditableTitle } from "./editable-title";

type OutlineEditorProps = {
  courseId: string;
  modules: Module[];
};

/** Rename, add and delete the modules and lessons of a course. */
export function OutlineEditor({ courseId, modules }: OutlineEditorProps) {
  const router = useRouter();
  const [moduleToDelete, setModuleToDelete] = useState<Module | null>(null);

  async function run(action: () => Promise<unknown>, success?: string) {
    try {
      await action();
      if (success) toast.success(success);
      router.refresh();
    } catch (error) {
      toast.error(getErrorMessage(error));
      throw error;
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {modules.map((courseModule, index) => (
        <div key={courseModule.id} className="flex flex-col gap-2 rounded-xl border bg-card p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-bold">
              {index + 1}
            </span>
            <EditableTitle
              value={courseModule.title}
              label={`Module ${index + 1} title`}
              className="font-semibold"
              onSave={(title) => run(() => renameModule(courseModule.id, title))}
            />
            <Button
              variant="ghost"
              size="icon"
              className="size-8 shrink-0 text-muted-foreground hover:text-destructive"
              aria-label={`Delete module ${courseModule.title}`}
              onClick={() => setModuleToDelete(courseModule)}
            >
              <Trash2Icon />
            </Button>
          </div>

          <ul className="flex flex-col gap-1 border-l-2 border-primary/15 pl-3 sm:ml-4">
            {courseModule.lessons.map((lesson, lessonIndex) => (
              <li key={lesson.id} className="flex items-center gap-2">
                <span className="w-6 shrink-0 text-right text-xs text-muted-foreground tabular-nums">
                  {lessonIndex + 1}
                </span>
                <EditableTitle
                  value={lesson.title}
                  label={`Lesson ${lessonIndex + 1} title`}
                  className="h-8"
                  onSave={(title) => run(() => renameLesson(lesson.id, title))}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 shrink-0 text-muted-foreground hover:text-destructive"
                  aria-label={`Delete lesson ${lesson.title}`}
                  onClick={() =>
                    run(() => deleteLesson(lesson.id), "Lesson deleted").catch(() => undefined)
                  }
                >
                  <Trash2Icon />
                </Button>
              </li>
            ))}
            <li>
              <AddLessonInput onAdd={(titles) => run(() => addLessons(courseModule.id, titles))} />
            </li>
          </ul>
        </div>
      ))}

      <AddModulesForm
        onAdd={(parsed) =>
          run(
            () => addModules(courseId, parsed),
            parsed.length === 1 ? "Module added" : `${parsed.length} modules added`,
          )
        }
      />

      <DeleteModuleDialog
        courseModule={moduleToDelete}
        onClose={() => setModuleToDelete(null)}
        onConfirm={(courseModule) => run(() => deleteModule(courseModule.id), "Module deleted")}
      />
    </div>
  );
}

async function addLessons(moduleId: string, titles: string[]) {
  for (const title of titles) {
    await addLesson(moduleId, title);
  }
}

async function addModules(courseId: string, parsed: ReturnType<typeof parseOutline>) {
  for (const courseModule of parsed) {
    await addModule(courseId, courseModule);
  }
}

function AddLessonInput({ onAdd }: { onAdd: (titles: string[]) => Promise<void> }) {
  const [draft, setDraft] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function submit(text: string) {
    const titles = text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    if (titles.length === 0) return;

    setIsSaving(true);
    try {
      await onAdd(titles);
      setDraft("");
    } catch {
      // The error toast is already shown.
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="flex items-center gap-2 pl-8">
      <Input
        value={draft}
        disabled={isSaving}
        placeholder="Add a lesson, or paste several lines"
        aria-label="New lesson title"
        className="h-8"
        onChange={(event) => setDraft(event.target.value)}
        onPaste={(event) => {
          const text = event.clipboardData.getData("text");
          if (text.includes("\n")) {
            event.preventDefault();
            submit(text);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            submit(draft);
          }
        }}
      />
      <Button
        variant="ghost"
        size="icon"
        className="size-8 shrink-0"
        aria-label="Add lesson"
        disabled={isSaving || !draft.trim()}
        onClick={() => submit(draft)}
      >
        <PlusIcon />
      </Button>
    </div>
  );
}

function AddModulesForm({ onAdd }: { onAdd: (parsed: ReturnType<typeof parseOutline>) => Promise<void> }) {
  const [draft, setDraft] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Lines with no structure become one module each here, since this box adds modules.
  const parsed = parseOutline(draft, { plainLinesAre: "modules" });
  const lessonCount = parsed.reduce((total, courseModule) => total + courseModule.lessons.length, 0);

  async function submit() {
    if (parsed.length === 0) return;

    setIsSaving(true);
    try {
      await onAdd(parsed);
      setDraft("");
    } catch {
      // The error toast is already shown.
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-dashed p-3 sm:p-4">
      <p className="text-sm font-semibold">Add modules</p>
      <p className="text-sm text-muted-foreground">
        Type a module title, or paste several modules with their lessons in the same format as
        when you added the course.
      </p>
      <Textarea
        value={draft}
        disabled={isSaving}
        onChange={(event) => setDraft(event.target.value)}
        placeholder={"# Module 5: Indexes\n- B-tree index\n- Hash index\n\n# Module 6: Transactions\n- Locks"}
        className="min-h-28 font-mono text-[13px]"
      />
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          {parsed.length > 0 && `${parsed.length} modules, ${lessonCount} lessons`}
        </p>
        <Button size="sm" onClick={submit} disabled={isSaving || parsed.length === 0}>
          <PlusIcon />
          {isSaving ? "Adding" : "Add"}
        </Button>
      </div>
    </div>
  );
}

type DeleteModuleDialogProps = {
  courseModule: Module | null;
  onClose: () => void;
  onConfirm: (courseModule: Module) => Promise<void>;
};

function DeleteModuleDialog({ courseModule, onClose, onConfirm }: DeleteModuleDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!courseModule) return;

    setIsDeleting(true);
    try {
      await onConfirm(courseModule);
      onClose();
    } catch {
      // The error toast is already shown.
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <Dialog open={courseModule !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete {courseModule?.title}?</DialogTitle>
          <DialogDescription>
            This module and its {courseModule?.lessons.length ?? 0} lessons, with their notes, will
            be deleted. This can&apos;t be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? "Deleting" : "Delete module"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

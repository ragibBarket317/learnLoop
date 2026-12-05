"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/lib/api-client";
import { importCourse } from "../../api";
import { parseOutline } from "../../lib/parse-outline";
import { describeImportIssue, importCourseSchema } from "../../schemas";
import { CourseDetailsFields, type CourseDetails } from "./course-details-fields";
import { OutlineInput } from "./outline-input";
import { OutlinePreview } from "./outline-preview";

const emptyDetails: CourseDetails = {
  title: "",
  sourceUrl: "",
  startDate: "",
  targetEndDate: "",
};

type SavingAs = "course" | "draft" | null;

export function CourseImportForm() {
  const router = useRouter();
  const [details, setDetails] = useState(emptyDetails);
  const [outline, setOutline] = useState("");
  const [savingAs, setSavingAs] = useState<SavingAs>(null);

  const modules = parseOutline(outline);
  const canSave = details.title.trim() !== "" && modules.length > 0 && savingAs === null;

  async function saveCourse(asDraft: boolean) {
    if (!canSave) return;

    const checked = importCourseSchema.safeParse({ ...details, modules, asDraft });
    if (!checked.success) {
      toast.error("This course can't be saved yet", {
        description: describeImportIssue(checked.error),
      });
      return;
    }

    setSavingAs(asDraft ? "draft" : "course");

    try {
      const { course } = await importCourse(checked.data);
      toast.success(asDraft ? "Draft saved" : "Course added", {
        description: asDraft
          ? `${course.title} stays in your drafts until you start it.`
          : `${course.title} is ready with ${course.modules.length} modules.`,
      });
      router.push(`/courses/${course.id}`);
    } catch (error) {
      toast.error(getErrorMessage(error));
      setSavingAs(null);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveCourse(false);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1fr_minmax(0,26rem)]">
      <div className="flex flex-col gap-6">
        <CourseDetailsFields value={details} onChange={setDetails} />
        <OutlineInput value={outline} onChange={setOutline} />
        <div className="flex flex-wrap justify-end gap-2">
          <Button type="button" variant="ghost" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!canSave}
            onClick={() => saveCourse(true)}
          >
            {savingAs === "draft" ? "Saving" : "Save as draft"}
          </Button>
          <Button type="submit" disabled={!canSave}>
            {savingAs === "course" ? "Saving" : "Save course"}
          </Button>
        </div>
      </div>
      <OutlinePreview modules={modules} />
    </form>
  );
}

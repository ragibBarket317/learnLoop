import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { CourseImportForm } from "@/features/courses/components/course-import/course-import-form";

export const metadata: Metadata = {
  title: "Add course",
};

export default function NewCoursePage() {
  return (
    <>
      <PageHeader
        title="Add a course"
        description="Paste the outline once. You'll tick lessons off one by one."
      />
      <CourseImportForm />
    </>
  );
}

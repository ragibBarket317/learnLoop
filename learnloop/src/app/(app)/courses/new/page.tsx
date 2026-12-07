import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { CourseImportForm } from "@/features/courses/components/course-import/course-import-form";

export const metadata: Metadata = {
  title: "কোর্স যোগ করো",
};

export default function NewCoursePage() {
  return (
    <>
      <PageHeader
        title="নতুন কোর্স যোগ করো 📚"
        description="আউটলাইনটা একবার পেস্ট করো, তারপর একটা একটা করে লেসনে টিক দিতে থাকো।"
      />
      <CourseImportForm />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PlusIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { CourseList } from "@/features/courses/components/course-list/course-list";
import { getCourses } from "@/features/courses/queries";

export const metadata: Metadata = {
  title: "Courses",
};

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <>
      <PageHeader
        title="Courses"
        description="Everything you're learning, module by module."
        actions={
          <Button asChild>
            <Link href="/courses/new">
              <PlusIcon />
              Add course
            </Link>
          </Button>
        }
      />
      <CourseList courses={courses} />
    </>
  );
}

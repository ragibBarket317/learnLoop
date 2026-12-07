import type { Metadata } from "next";
import Link from "next/link";
import { PlusIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { CourseList } from "@/features/courses/components/course-list/course-list";
import { getCourses } from "@/features/courses/queries";

export const metadata: Metadata = {
  title: "কোর্স",
};

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <>
      <PageHeader
        title="আমার কোর্সগুলো"
        description="যা যা শিখছ, মডিউল ধরে ধরে সব এখানে।"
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

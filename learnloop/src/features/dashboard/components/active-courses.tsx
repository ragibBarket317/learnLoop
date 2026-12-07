import Link from "next/link";

import { Button } from "@/components/ui/button";
import { CourseProgressRow } from "@/features/courses/components/course-progress-row";
import type { Course } from "@/features/courses/types";

type ActiveCoursesProps = {
  courses: Course[];
};

export function ActiveCourses({ courses }: ActiveCoursesProps) {
  if (courses.length === 0) return null;

  return (
    <section aria-labelledby="active-courses-title" className="rounded-xl border bg-card p-4 sm:p-6 lg:col-span-3">
      <div className="mb-4 flex items-center justify-between">
        <h2 id="active-courses-title" className="text-lg font-semibold">
          চলমান কোর্স
        </h2>
        <Button variant="link" className="px-0" asChild>
          <Link href="/courses">All courses</Link>
        </Button>
      </div>
      <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
        {courses.map((course) => (
          <CourseProgressRow key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { BookPlusIcon } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import type { Course, CourseStatus } from "../../types";
import { CourseCard } from "./course-card";
import { CourseStatusFilter, type StatusFilter } from "./course-status-filter";

type CourseListProps = {
  courses: Course[];
};

function countByStatus(courses: Course[], status: CourseStatus) {
  return courses.filter((course) => course.status === status).length;
}

export function CourseList({ courses }: CourseListProps) {
  const [filter, setFilter] = useState<StatusFilter>("all");

  const visibleCourses =
    filter === "all" ? courses : courses.filter((course) => course.status === filter);

  const counts = {
    all: courses.length,
    active: countByStatus(courses, "active"),
    paused: countByStatus(courses, "paused"),
    completed: countByStatus(courses, "completed"),
    draft: countByStatus(courses, "draft"),
  };

  return (
    <div className="flex flex-col gap-5">
      <CourseStatusFilter value={filter} counts={counts} onChange={setFilter} />

      {visibleCourses.length === 0 ? (
        <EmptyState
          icon={BookPlusIcon}
          title="এখানে এখনো একটাও কোর্স নেই 🦗"
          description="কোর্সের আউটলাইন পেস্ট করো, আমরা সেটাকে মডিউল আর লেসনে ভাগ করে দেব।"
          action={
            <Button asChild>
              <Link href="/courses/new">Add course</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visibleCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

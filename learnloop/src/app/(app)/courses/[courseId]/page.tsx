import { notFound } from "next/navigation";

import { CourseWorkspace } from "@/features/courses/components/course-detail/course-workspace";
import { getCourseById } from "@/features/courses/queries";
import { getCurrentUser } from "@/features/user/queries";

export default async function CourseDetailPage({ params }: PageProps<"/courses/[courseId]">) {
  const { courseId } = await params;
  const [course, user] = await Promise.all([getCourseById(courseId), getCurrentUser()]);

  if (!course) notFound();

  return <CourseWorkspace initialCourse={course} dailyGoal={user.dailyGoal} />;
}

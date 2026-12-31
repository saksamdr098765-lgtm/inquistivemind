"use client";

import AddCourseForm from "../../add-course/AddCourses";
import { useGetCourseById } from "@/Hooks/useGetCourseById";
import PortalSkeleton from "@/app/Components/portal-ui/PortalSkeleton";

export default function EditCourseClient({ courseId }) {
  const { data: course, isLoading } = useGetCourseById(courseId);

  if (isLoading) return <PortalSkeleton type="profile" />;

  return <AddCourseForm mode="edit" initialData={course} />;
}

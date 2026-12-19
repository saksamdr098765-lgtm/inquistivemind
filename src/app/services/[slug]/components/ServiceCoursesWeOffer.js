import Link from "next/link";
import { courses } from "@/app/data/courses";
import { FiBookOpen, FiArrowRight, FiClock, FiTag, FiBriefcase } from "react-icons/fi";
import { isFrenchEntity, isTeacherEntity } from "@/lib/subjectUtils";

export default function ServiceCoursesWeOffer({ service }) {
  if (!service) return null;

  const isTeacher = isTeacherEntity(service);
  const relatedSlugs = Array.isArray(service?.relatedCourses) ? service.relatedCourses : [];
  const displayCourses = courses.filter(
    (c) => !c.isDummy && relatedSlugs.includes(c.slug)
  );

  // Hide this section rather than falling back to unrelated French courses
  // when a service does not define its own relatedCourses list.
  if (!displayCourses.length) return null;

  const isFrench = isFrenchEntity(service);
  const heading =
    service.coursesHeading ||
    (isTeacher
      ? "Syllabus & Courses You Will Teach"
      : isFrench
      ? "French Courses & Certification Programs We Offer"
      : "Related Courses & Programs");

  return (
    <section className="py-16 bg-white border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-yellow-700">
              {isTeacher ? <FiBriefcase /> : <FiBookOpen />}
              <span>{isTeacher ? "Teaching Curriculum" : "Structured Programs"}</span>
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {isTeacher
                ? "Explore the structured course modules you may lead as an instructor."
                : "Explore structured tracks matching this service."}
            </p>
          </div>

          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-yellow-700 hover:text-yellow-800 shrink-0"
          >
            <span>View All Courses</span>
            <FiArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayCourses.map((course) => (
            <div
              key={course.slug}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm transition-all duration-300 hover:shadow-xl hover:border-yellow-300"
            >
              <div className="p-6">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 font-semibold text-yellow-700">
                      <FiTag />
                      <span>{course.category || course.level || "Program"}</span>
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <FiClock />
                      <span>{course.duration || (course.durationWeeks ? `${course.durationWeeks} Weeks` : "Flexible")}</span>
                    </span>
                  </div>
                  {course.badge && (
                    <span className="rounded-full bg-yellow-400 px-2.5 py-0.5 text-[10px] font-bold text-slate-950">
                      {course.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-yellow-700 transition-colors">
                  {course.title}
                </h3>

                <p className="mt-2.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {course.shortDescription || course.heroSubtitle}
                </p>
              </div>

              <div className="p-6 pt-0">
                <Link
                  href={`/courses/${course.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-xs font-bold text-white transition-all hover:bg-yellow-500 hover:text-slate-950 shadow-sm"
                >
                  <span>{isTeacher ? "View Course Curriculum" : "Explore Course Details"}</span>
                  <FiArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

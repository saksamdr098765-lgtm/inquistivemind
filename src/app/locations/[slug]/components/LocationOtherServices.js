import Link from "next/link";
import { services } from "@/app/data/services";
import { isFrenchEntity, isTeacherEntity } from "@/lib/subjectUtils";
import { FiBookOpen, FiArrowRight, FiBriefcase } from "react-icons/fi";

export default function LocationOtherServices({ location }) {
  const isTeacher = isTeacherEntity(location);
  const isFrench = isFrenchEntity(location);

  // Separate audience (student vs teacher) and prioritize subject-matched services
  const sameAudience = location
    ? services.filter((svc) => isTeacherEntity(svc) === isTeacher)
    : services;
  const subjectMatched = location
    ? sameAudience.filter((svc) => isFrenchEntity(svc) === isFrench)
    : sameAudience;
  const displayedServices = subjectMatched.length > 0 ? subjectMatched : sameAudience;

  return (
    <section className="py-16 bg-white border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-yellow-700">
              {isTeacher ? <FiBriefcase /> : <FiBookOpen />}
              <span>{isTeacher ? "Teaching Opportunities" : "Programs & Services"}</span>
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {isTeacher
                ? "Other Tutor Opportunities"
                : isFrench
                ? "French Coaching & Related Services"
                : "Tuition & Subject Coaching Services"}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {isTeacher
                ? "Explore other home and online tutoring roles available across the academy."
                : "Explore related live online classes and home tutoring services."}
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-sm font-bold text-yellow-700 hover:text-yellow-800 shrink-0"
          >
            <span>All Services</span>
            <FiArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedServices.map((svc) => {
            const svcIsTeacher = isTeacherEntity(svc);

            return (
              <div
                key={svc.slug}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/50 p-6 shadow-xs transition-all hover:border-yellow-300 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                      {svcIsTeacher ? <FiBriefcase size={10} /> : <FiBookOpen size={10} />}
                      <span>{svcIsTeacher ? "For Teachers" : "For Students"}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-yellow-700 transition-colors">
                    {svc.title}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-yellow-600 line-clamp-1">
                    {svc.subtitle}
                  </p>
                  <p className="mt-3 text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {svc.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="w-full inline-flex items-center justify-center gap-1 text-xs font-bold text-slate-900 hover:text-yellow-700 transition-colors"
                  >
                    <span>{svcIsTeacher ? "View Position" : "Explore Service"}</span>
                    <FiArrowRight size={12} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

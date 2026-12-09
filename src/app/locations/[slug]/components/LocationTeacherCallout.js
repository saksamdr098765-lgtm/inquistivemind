import Link from "next/link";
import { isFrenchEntity, isTeacherEntity } from "@/lib/subjectUtils";
import { FiUserPlus, FiArrowRight } from "react-icons/fi";

export default function LocationTeacherCallout({ location }) {
  if (!location || isTeacherEntity(location)) return null;

  const isFrench = isFrenchEntity(location);
  const custom = location.teacherCallout;

  const title =
    custom?.title ||
    (isFrench
      ? `Are You a Certified French Teacher in ${location.city}?`
      : `Are You a Tutor in ${location.city}?`);

  const description =
    custom?.description ||
    (isFrench
      ? `Join Inquisitive Mind Academy's teaching network for live online batches and 1-on-1 French home tutoring in ${location.city}.`
      : `Apply to teach school subjects, Spoken English, or languages via home tuition or live online classes in ${location.city}.`);

  const linkHref = custom?.link || "/become-a-tutor";
  const buttonText = custom?.buttonText || "Apply as a Tutor";

  return (
    <section className="py-12 bg-white border-b border-slate-100">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-yellow-200 bg-gradient-to-r from-yellow-100/70 via-amber-50 to-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-yellow-500 text-slate-950 shadow-sm">
              <FiUserPlus className="text-2xl" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">{description}</p>
            </div>
          </div>

          <Link
            href={linkHref}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-xs sm:text-sm font-bold text-white transition-all hover:bg-yellow-500 hover:text-slate-950 shrink-0 shadow-sm"
          >
            <span>{buttonText}</span>
            <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

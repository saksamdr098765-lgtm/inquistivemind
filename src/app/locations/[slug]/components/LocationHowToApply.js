import Link from "next/link";
import SITE_CONFIG from "@/app/siteConfig";
import { FiEdit3, FiCheckCircle, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { isFrenchEntity, isTeacherEntity } from "@/lib/subjectUtils";
import TrackedExternalLink from "@/app/Components/tracking/TrackedExternalLink";

export default function LocationHowToApply({ location }) {
  if (!location) return null;

  const isTeacher = isTeacherEntity(location);
  const isFrench = isFrenchEntity(location);

  const defaultSteps = isTeacher
    ? [
        {
          step: "Step 01",
          title: "Share Subjects, Areas & Timings",
          desc: `Tell us the classes or subjects you teach, your preferred sectors in ${location.city}, and when you are free for home or online sessions.`,
        },
        {
          step: "Step 02",
          title: "Profile Check & Short Demo",
          desc: "Complete a quick profile review and short demonstration so we can match you with fitting student requests.",
        },
        {
          step: "Step 03",
          title: "Start Teaching Matched Students",
          desc: `Receive student enquiries in ${location.city} or live online and begin lessons on your agreed schedule.`,
        },
      ]
    : isFrench
    ? [
        {
          step: "Step 01",
          title: "Share Your French Goal & Timing",
          desc: `Tell us your target level (A1–B2, DELF, TEF Canada or TCF Canada) and preferred schedule in ${location.city} or live online.`,
        },
        {
          step: "Step 02",
          title: "Attend a Free Trial & Level Check",
          desc: "Join a live session to check your current French level and see how the tutor teaches before you enrol.",
        },
        {
          step: "Step 03",
          title: "Begin Structured Batches or 1-on-1",
          desc: "Confirm your batch or 1-on-1 slot and start live interactive classes.",
        },
      ]
    : [
        {
          step: "Step 01",
          title: "Share Class, Subject & Sector",
          desc: `Tell us the student's class, school board, subjects needed, and your sector or phase in ${location.city}.`,
        },
        {
          step: "Step 02",
          title: "Attend a Free Trial Class",
          desc: "Every batch starts with a free trial class with your matched tutor before enrolling.",
        },
        {
          step: "Step 03",
          title: "Start Home or Live Online Tuition",
          desc: `Begin regular weekly sessions in ${location.city} or switch to online mode whenever convenient.`,
        },
      ];

  const steps = Array.isArray(location.howToApply) && location.howToApply.length
    ? location.howToApply
    : defaultSteps;

  const pageUrl = `${SITE_CONFIG.url}/locations/${location.slug}`;
  const whatsappMsg = isTeacher
    ? `Hi, I'm interested in applying for ${location.title}. I found you at ${pageUrl}`
    : `Hi, I'm interested in ${location.title}. I found you at ${pageUrl}`;
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <section id="how-to-apply" className="py-16 bg-slate-50/60 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-yellow-700">
            <FiEdit3 />
            <span>{isTeacher ? "Application Process" : "How to Get Started"}</span>
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {isTeacher
              ? `How To Apply as a Tutor in ${location.city}`
              : `How To Book a Free Trial Class in ${location.city}`}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {location.shortDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="relative rounded-3xl border border-slate-200 bg-white p-8 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-yellow-700 bg-yellow-100 px-3 py-1 rounded-full">
                    {s.step}
                  </span>
                  <span className="text-3xl font-black text-slate-200">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {s.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <FiCheckCircle className="text-yellow-500" />
                  <span>{isTeacher ? "Direct Application" : "Simple Setup"}</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
          <TrackedExternalLink
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            trackingType="whatsapp"
            ctaLocation="location_how_to_apply_whatsapp"
            meta={{
              audience: isTeacher ? "tutor" : "student",
              service_slug: location.slug,
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-amber-500 px-8 py-4 text-base font-extrabold text-slate-950 hover:bg-amber-400 transition-all shadow-md hover:shadow-lg scale-105"
          >
            <FaWhatsapp className="text-xl text-slate-950 shrink-0" />
            <span>Message on WhatsApp</span>
          </TrackedExternalLink>
          <Link
            href={isTeacher ? "/become-a-tutor" : "/find-tutor"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-300 bg-white px-7 py-4 text-base font-bold text-slate-800 hover:bg-slate-50 transition-all shadow-xs"
          >
            <span>{isTeacher ? "Fill Tutor Application Form" : "Find a Tutor"}</span>
            <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

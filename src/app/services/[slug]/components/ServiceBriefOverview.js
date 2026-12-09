import { FiCheckCircle, FiInfo, FiZap, FiBriefcase } from "react-icons/fi";

export default function ServiceBriefOverview({ service }) {
  const isTeacher = service.category === "teacher";
  const overview = service?.briefOverview;
  const summary =
    overview?.summary ||
    service?.description ||
    (isTeacher
      ? "Connect with students for home tuition or live online classes with flexible schedules."
      : "Personalized live instruction tailored to your syllabus, goals, and schedule.");

  const defaultHighlights = [];

  const highlights = overview?.highlights || defaultHighlights;

  return (
    <section className="py-14 bg-white border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="max-w-3xl mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-yellow-700">
            {isTeacher ? <FiBriefcase /> : <FiInfo />}
            <span>{isTeacher ? "Opportunity Briefing" : "Service Briefing"}</span>
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {isTeacher ? "Position Overview in Brief" : "Service Overview in Brief"}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {isTeacher
              ? "A quick summary of this teaching opportunity, role flexibility, and educator benefits."
              : "A quick summary of what this educational program offers and how it helps you succeed."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Summary & Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                {summary}
              </p>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-4">
                  {isTeacher ? "Key Opportunity Highlights" : "Core Program Highlights"}
                </h3>
                <ul className="space-y-3">
                  {highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 font-medium">
                      <FiCheckCircle className="text-yellow-500 mt-1 shrink-0 font-bold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Key Takeaway Box */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-3xl border border-yellow-200 bg-gradient-to-br from-yellow-50/70 via-white to-amber-50/40 p-6 sm:p-8 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-500 text-slate-950 font-bold">
                    <FiZap className="text-lg" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {isTeacher ? "Why Teach With Us" : "Key Program Takeaways"}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {service?.subtitle || service?.description}
                </p>

                <div className="mt-6 space-y-2.5 pt-4 border-t border-yellow-200/60">
                  {service?.quickInfo?.mode && (
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-800">
                      <span>{isTeacher ? "Teaching Format" : "Class Mode"}</span>
                      <span className="text-yellow-700 text-right">{service.quickInfo.mode}</span>
                    </div>
                  )}
                  {service?.quickInfo?.batchSize && (
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-800">
                      <span>{isTeacher ? "Class Size" : "Format"}</span>
                      <span className="text-yellow-700 text-right">{service.quickInfo.batchSize}</span>
                    </div>
                  )}
                  {(service?.quickInfo?.certification || service?.quickInfo?.level) && (
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-800">
                      <span>{isTeacher ? "Subjects" : "Focus"}</span>
                      <span className="text-yellow-700 text-right">
                        {service.quickInfo.certification || service.quickInfo.level}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 pt-4">
                <a
                  href="#consultation"
                  className="w-full text-center inline-block rounded-full bg-slate-900 px-6 py-3 text-xs font-bold text-white transition-all hover:bg-yellow-500 hover:text-slate-950 shadow-sm"
                >
                  {isTeacher ? "Apply for Teaching Position" : "Book Academic Consultation"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import SITE_CONFIG from "@/app/siteConfig";
import { FiMonitor, FiVideo, FiMapPin, FiClock, FiUsers, FiArrowRight, FiBookOpen } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { isFrenchEntity, isTeacherEntity, stripSiteBrand } from "@/lib/subjectUtils";
import TrackedExternalLink from "@/app/Components/tracking/TrackedExternalLink";

export default function ServiceOnlineClasses({ service }) {
  if (!service) return null;

  const isTeacher = isTeacherEntity(service);
  const isFrench = isFrenchEntity(service);
  const shortTitle = stripSiteBrand(service.title);
  const customBlock = service.onlineClasses;
  const quickInfo = service.quickInfo || {};
  const hasAreas = Array.isArray(service.areasWeServe) && service.areasWeServe.length > 0;

  if (isTeacher) {
    const eyebrow = customBlock?.eyebrow || quickInfo.mode || "Teaching Formats & Schedule";
    const heading = customBlock?.title || shortTitle;
    const intro = customBlock?.description || service.description;

    const cards = customBlock?.cards || [
      quickInfo.mode && {
        icon: FiVideo,
        title: "Teaching Mode",
        desc: quickInfo.mode,
      },
      quickInfo.duration && {
        icon: FiClock,
        title: "Schedule & Hours",
        desc: quickInfo.duration,
      },
      quickInfo.level && {
        icon: FiBookOpen,
        title: "Subjects & Levels",
        desc: quickInfo.level,
      },
    ].filter(Boolean);

    return (
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-yellow-50/50 via-white to-amber-50/30 p-8 sm:p-12 shadow-sm">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-amber-800 border border-amber-200">
                <FiMonitor className="text-amber-600" />
                <span>{eyebrow}</span>
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {heading}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">{intro}</p>
            </div>

            {cards.length > 0 && (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {cards.map((card, idx) => {
                  const Icon = card.icon || FiVideo;
                  return (
                    <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                      <Icon className="text-amber-500 text-2xl mb-3" />
                      <h3 className="text-base font-bold text-slate-900">{card.title}</h3>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{card.desc}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  const pageUrl = `${SITE_CONFIG.url}/services/${service.slug}`;
  const whatsappMsg = `Hi, I'm interested in ${service.title || shortTitle}. I found you at ${pageUrl}`;
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(whatsappMsg)}`;

  const eyebrow = customBlock?.eyebrow || quickInfo.mode || "Class Format & Availability";
  const heading =
    customBlock?.title ||
    (isFrench
      ? `Live Online & Home Options — ${shortTitle}`
      : `How Classes Work — ${shortTitle}`);
  const intro = customBlock?.description || service.description;

  const cards = customBlock?.cards || [
    quickInfo.mode && {
      icon: FiVideo,
      title: "Learning Format",
      desc: quickInfo.mode,
    },
    (quickInfo.batchSize || quickInfo.duration) && {
      icon: quickInfo.batchSize ? FiUsers : FiClock,
      title: quickInfo.batchSize ? "Class Size & Pace" : "Duration & Schedule",
      desc: [quickInfo.batchSize, quickInfo.duration].filter(Boolean).join(" • "),
    },
    hasAreas
      ? {
          icon: FiMapPin,
          title: "Locations & Coverage",
          desc: service.areasWeServe.map((a) => `${a.city} (${a.center})`).join(" • "),
        }
      : quickInfo.level && {
          icon: FiBookOpen,
          title: "Syllabus & Level",
          desc: quickInfo.level,
        },
  ].filter(Boolean);

  return (
    <section className="py-16 bg-white border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="rounded-3xl border border-amber-200/90 bg-gradient-to-br from-yellow-50/60 via-white to-amber-50/40 p-8 sm:p-12 shadow-sm relative overflow-hidden">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-xs font-bold text-amber-900 border border-amber-300">
              <FiMonitor className="text-amber-600" />
              <span>{eyebrow}</span>
            </span>

            <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {heading}
            </h2>

            <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">{intro}</p>
          </div>

          {cards.length > 0 && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {cards.map((card, idx) => {
                const Icon = card.icon || FiVideo;
                return (
                  <div key={idx} className="rounded-2xl border border-amber-100 bg-white p-6 shadow-xs">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-500 text-slate-950 font-bold mb-4">
                      <Icon className="text-xl" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{card.title}</h3>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 pt-6 border-t border-amber-200/60">
            <TrackedExternalLink
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              trackingType="whatsapp"
              ctaLocation="service_online_classes_whatsapp"
              meta={{
                audience: "student",
                service_slug: service.slug,
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-bold text-slate-950 hover:bg-amber-400 transition-all shadow-sm"
            >
              <FaWhatsapp className="text-base" />
              <span>{service?.finalCta?.buttonText || "Message on WhatsApp"}</span>
            </TrackedExternalLink>

            <Link
              href="/find-tutor"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-all shadow-2xs"
            >
              <span>Find a Tutor</span>
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

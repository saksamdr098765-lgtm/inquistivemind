"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaPhoneAlt, FaWhatsapp, FaCalendarCheck } from "react-icons/fa";
import SITE_CONFIG from "@/app/siteConfig";
import {
  trackBookDemo,
  trackPhoneClick,
  trackWhatsAppClick,
} from "@/lib/traking";

function isStickyEnabledPath(pathname) {
  if (!pathname) return false;
  if (pathname === "/") return true;
  if (pathname.startsWith("/services")) return true;
  if (pathname.startsWith("/locations")) return true;
  if (pathname.startsWith("/blogs")) return true;
  return false;
}

function humanizeSlug(slug) {
  if (!slug) return "";
  return slug
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

export default function MobileStickyBar() {
  const pathname = usePathname();
  const [footerVisible, setFooterVisible] = useState(false);

  const enabled = isStickyEnabledPath(pathname);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      setFooterVisible(false);
      return;
    }

    const footerEl = document.querySelector("footer");
    if (!footerEl || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setFooterVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, [enabled, pathname]);

  if (!enabled || footerVisible) return null;

  const segments = pathname.split("/").filter(Boolean);
  const slug = segments.length > 1 ? segments[1] : undefined;
  const isTutorPage = /tutor-jobs|salary/i.test(pathname);
  const audience = isTutorPage ? "tutor" : "student";
  const contextLabel = slug ? humanizeSlug(slug) : SITE_CONFIG.name;
  const pageUrl = `${SITE_CONFIG.url}${pathname === "/" ? "" : pathname}`;
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    `Hi, I'm interested in ${contextLabel}. I found you at ${pageUrl}`
  )}`;

  const trackingMeta = {
    audience,
    service_slug: slug,
    page_path: pathname,
  };

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-slate-200/90 bg-white/95 backdrop-blur-md shadow-[0_-6px_24px_rgba(15,23,42,0.10)] px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="mx-auto max-w-md flex items-center gap-2">
        <a
          href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
          onClick={() => trackPhoneClick("mobile_sticky_bar", trackingMeta)}
          aria-label="Call Inquisitive Mind Academy"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-900 hover:bg-slate-50 active:scale-[0.98] transition"
        >
          <FaPhoneAlt className="text-yellow-600 text-xs shrink-0" />
          <span>Call</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("mobile_sticky_bar", trackingMeta)}
          aria-label="Chat on WhatsApp"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-2.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-[0.98] transition"
        >
          <FaWhatsapp className="text-sm shrink-0" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/book-free-trial"
          onClick={() => trackBookDemo("mobile_sticky_bar", trackingMeta)}
          className="inline-flex min-h-[44px] flex-[1.35] items-center justify-center gap-1.5 rounded-xl bg-yellow-400 px-3 py-2 text-xs font-extrabold text-slate-950 shadow-xs hover:bg-yellow-500 active:scale-[0.98] transition whitespace-nowrap"
        >
          <FaCalendarCheck className="text-xs shrink-0" />
          <span>Book free trial class</span>
        </Link>
      </div>
    </div>
  );
}

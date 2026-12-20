"use client";
import { useState } from "react";
import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import SITE_CONFIG from "@/app/siteConfig";
import TrackedExternalLink from "@/app/Components/tracking/TrackedExternalLink";

export default function ServiceFAQ({ service }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!service.faq || !service.faq.length) return null;

  const isTeacher = service?.category === "teacher";
  const pageUrl = `${SITE_CONFIG.url}/services/${service.slug}`;
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    `Hi, I have a question about ${service.title}. I found you at ${pageUrl}`
  )}`;
  const telHref = `tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`;

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-yellow-600">
            Got Questions?
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Service FAQs
          </h2>
        </div>

        <div className="space-y-4">
          {service.faq.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className="w-full flex items-center justify-between p-6 text-left font-bold text-slate-900 focus:outline-none min-h-[44px]"
              >
                <span>{item.question}</span>
                <FiChevronDown
                  className={`text-yellow-500 transition-transform shrink-0 ml-3 ${
                    openIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-amber-200/80 bg-white p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
          <p className="text-sm text-slate-700 text-center sm:text-left">
            {isTeacher
              ? "Have questions about teaching slots or subjects?"
              : "Want current fee details or help booking your free trial class?"}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <TrackedExternalLink
              href={telHref}
              trackingType="phone"
              ctaLocation="service_faq_phone"
              meta={{ audience: isTeacher ? "tutor" : "student", service_slug: service.slug }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 transition"
            >
              <FaPhoneAlt className="text-yellow-600 text-xs" />
              <span>Call {SITE_CONFIG.phone}</span>
            </TrackedExternalLink>
            <TrackedExternalLink
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              trackingType="whatsapp"
              ctaLocation="service_faq_whatsapp"
              meta={{ audience: isTeacher ? "tutor" : "student", service_slug: service.slug }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition"
            >
              <FaWhatsapp className="text-sm" />
              <span>WhatsApp</span>
            </TrackedExternalLink>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center rounded-full bg-yellow-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-yellow-500 transition"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

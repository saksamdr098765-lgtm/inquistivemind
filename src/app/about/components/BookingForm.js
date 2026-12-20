"use client";

import SITE_CONFIG from "@/app/siteConfig";
import {
  trackWhatsAppClick,
  trackBookDemo,
  trackFormStart,
  trackGenerateLead,
  trackPhoneClick,
} from "@/lib/traking";
import { useRef, useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    course: "english",
  });
  const formStartedRef = useRef(false);

  const { whatsapp, phone } = SITE_CONFIG;

  const markStarted = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackFormStart("about_demo_form", { audience: "student" });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    markStarted();

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
*New Demo Class Request*

👤 Name: ${form.name}
📞 Phone: ${form.phone}
📚 Course: ${form.course}
    `;

    const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
      message
    )}`;

    trackBookDemo("about_demo_form", { audience: "student", service_slug: form.course });
    trackWhatsAppClick("about_demo_form", { audience: "student", service_slug: form.course });
    trackGenerateLead("about_demo_form", { audience: "student", service_slug: form.course });

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg sm:p-8">
      <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        Book a Free Trial Class
      </h2>

      <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
        Every batch starts with a free trial class. Speak with our coordination team.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
        <input
          type="text"
          name="name"
          autoComplete="name"
          required
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition-colors focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
        />

        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          inputMode="numeric"
          pattern="[0-9]{10}"
          maxLength={10}
          required
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition-colors focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
        />

        <label htmlFor="course" className="sr-only">
          Select Course
        </label>
        <select
          name="course"
          required
          id="course"
          value={form.course}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition-colors focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
        >
          <option value="english">Spoken English</option>
          <option value="ielts">IELTS Preparation</option>
          <option value="french">French Language</option>
          <option value="school">School Classes (1st-12th)</option>
        </select>

        <button
          type="submit"
          className="w-full rounded-xl bg-yellow-400 px-6 py-3.5 font-semibold text-slate-900 transition-colors hover:bg-yellow-500 min-h-[44px]"
        >
          Book Free Trial Class
        </button>

        <a
          href={`tel:${phone.replace(/\s+/g, "")}`}
          onClick={() => trackPhoneClick("about_demo_form", { audience: "student", service_slug: form.course })}
          className="flex flex-wrap items-center justify-center gap-2 pt-2 text-center text-sm text-slate-500 w-full hover:text-slate-900 min-h-[44px]"
        >
          <FaPhoneAlt className="shrink-0 text-yellow-500" />
          <span>Call / WhatsApp:</span>
          <span className="font-semibold text-slate-900">{phone}</span>
        </a>
      </form>
    </div>
  );
}

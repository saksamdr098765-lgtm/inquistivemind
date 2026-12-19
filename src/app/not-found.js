import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export const metadata = {
  title: "Page Not Found | Inquisitive Mind Academy",
  description:
    "The page you requested could not be found. Browse services, find a tutor, or contact Inquisitive Mind Academy.",
};

export default function NotFound() {
  return (
    <main className="relative min-h-[75vh] bg-white text-slate-900 flex items-center justify-center pt-24 pb-20 px-4">
      <div className="max-w-xl w-full text-center rounded-3xl border border-slate-200 bg-slate-50/60 p-8 sm:p-12 shadow-sm">
        <span className="inline-block rounded-full bg-yellow-100 border border-yellow-300 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-yellow-900">
          404 — Page Not Found
        </span>

        <h1 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight text-slate-950">
          We couldn&apos;t find that page
        </h1>

        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          The link may have moved or is no longer available. Explore our tutoring services, request a tutor match, or contact our team directly.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-yellow-500 transition-colors"
          >
            <span>Explore Services</span>
            <FaArrowRight className="text-xs" />
          </Link>
          <Link
            href="/find-tutor"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-colors"
          >
            <span>Find a Tutor</span>
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-colors"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

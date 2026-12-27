import BookFreeTrialClient from "./BookFreeTrialClient";

export const metadata = {
  title: "Book a Free Trial Class | Inquisitive Mind Academy",
  description:
    "Book a free trial class for French (A1–C2), Spoken English, or School Tuition (Class 1–12). Every batch starts with a free trial class.",
  alternates: {
    canonical: "/book-free-trial",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Book a Free Trial Class | Inquisitive Mind Academy",
    description:
      "Book a free trial class for French (A1–C2), Spoken English, or School Tuition (Class 1–12). Every batch starts with a free trial class.",
    url: "/book-free-trial",
    siteName: "Inquisitive Mind Academy",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Book a Free Trial Class | Inquisitive Mind Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Free Trial Class | Inquisitive Mind Academy",
    description:
      "Book a free trial class for French (A1–C2), Spoken English, or School Tuition. Every batch starts with a free trial class.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Book a Free Trial Class | Inquisitive Mind Academy",
      },
    ],
  },
};

export default function BookFreeTrialPage() {
  return (
    <main className="relative min-h-screen overflow-hidden overflow-x-clip bg-gradient-to-b from-amber-50/40 via-white to-slate-50/60 pt-28 pb-20 text-slate-900">
      {/* Background Architectural Patterns matching Home Page */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(250,204,21,0.18),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.035] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="pointer-events-none absolute left-0 sm:-left-10 top-24 h-72 w-72 rounded-full bg-yellow-300/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 sm:-right-10 top-60 h-80 w-80 rounded-full bg-yellow-200/20 blur-3xl" />

      <div className="relative z-10 px-4">
        <header className="mx-auto max-w-2xl text-center mb-6 sm:mb-8">
          <span className="inline-block rounded-full bg-yellow-400/20 text-yellow-800 border border-yellow-300 px-3.5 py-1 text-xs font-bold uppercase tracking-wider mb-3">
            Every Batch Starts With a Free Trial Class
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Book a Free Trial Class
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg mx-auto">
            Book a free trial class across French (A1–C2), Spoken English, or School Tuition (Class 1–12). Every batch starts with a free trial class.
          </p>
        </header>

        <BookFreeTrialClient />
      </div>
    </main>
  );
}

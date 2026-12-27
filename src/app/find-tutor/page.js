import React from 'react'
import Link from 'next/link'
import StudentOnboarding from './components/StudentOnboarding'
import { getSiteUrl } from '@/lib/siteUrl'

export async function generateMetadata({ searchParams }) {
  const resolvedSearchParams = (await searchParams) || {};
  const hasQueryParams = Object.keys(resolvedSearchParams).length > 0;
  const canonicalUrl = `${getSiteUrl()}/find-tutor`;

  return {
    title: "Find a Tutor Online | Inquisitive Mind Academy",

    description:
      "Get matched with profile-checked tutors at Inquisitive Mind Academy for French, English, and school subjects. Live 1-on-1 online and Tricity home classes.",

    keywords: [
      "Find a Tutor",
      "Online Tutor",
      "French Tutor",
      "English Speaking Tutor",
      "Academic Tutor",
      "Home Tutor Online",
      "Private Tutor India",
      "One to One Classes",
      "CBSE ICSE Tutor",
      "French Language Tutor",
      "Online Tutor Jobs",
      "Find French Tutor Online",
    ],

    alternates: {
      canonical: canonicalUrl,
    },

    // Parameterized filter URLs (e.g. ?subject=french, ?track=tutor) remain
    // crawlable/followable while canonicalizing and noindexing back to clean /find-tutor.
    robots: {
      index: !hasQueryParams,
      follow: true,
    },

    openGraph: {
      title: "Find a Tutor Online | Inquisitive Mind Academy",

      description:
        "Connect with qualified tutors for French, English, and academic subjects — personalized online learning made simple.",

      url: canonicalUrl,

      type: "website",

      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Find a Tutor Online | Inquisitive Mind Academy",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",

      title: "Find a Tutor Online",

      description:
        "Personalized tutoring across French, English, and academic subjects.",

      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Find a Tutor Online | Inquisitive Mind Academy",
        },
      ],
    },
  };
}

export default function page() {
  return (
    <div className="relative overflow-hidden bg-white text-slate-900 min-h-screen">
      {/* Unified Full-Page Background Layer */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.15),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:70px_70px]" />
      </div>

      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.inquistivemindacademy.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Find a Tutor",
                item: "https://www.inquistivemindacademy.com/find-tutor",
              },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://www.inquistivemindacademy.com/find-tutor/#webpage",
            url: "https://www.inquistivemindacademy.com/find-tutor",
            name: "Find a Live Online or Tricity Home Tutor",
            description:
              "Share your subject, class or exam goal, and timings to connect with a matched live online tutor across India or home tutor in Chandigarh, Mohali, and Panchkula.",
            isPartOf: {
              "@id": "https://www.inquistivemindacademy.com/#website",
            },
            about: {
              "@id": "https://www.inquistivemindacademy.com/#organization",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How much does tutoring cost?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Tuition rates vary depending on the subject, level, and lesson frequency. We offer transparent, affordable pricing with flexible monthly plans and pay-as-you-go options to fit your budget.",
                },
              },
              {
                "@type": "Question",
                name: "Can I choose my own tutor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "After sharing your learning goals, our team shares matched tutor options based on subject, board, and timings before you proceed with a trial session.",
                },
              },
              {
                "@type": "Question",
                name: "Do you offer a free trial class?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Every batch starts with a free trial class so you can experience our live classroom and meet your matched tutor before enrolling.",
                },
              },
              {
                "@type": "Question",
                name: "What subjects and levels do you cover?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "We cover French language (A1 to C2 levels, TEF Canada & DELF exam prep), English fluency and IELTS coaching, as well as Class 1 to 12 academic subjects for CBSE and ICSE curricula.",
                },
              },
            ],
          }),
        }}
      />

      {/* Page Content Container */}
      <div className="relative">
        {/* Top Hero Banner */}
        <header className="pt-20 sm:pt-28 lg:pt-32 pb-2 sm:pb-4 text-center px-3 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-yellow-300 bg-yellow-100/90 px-3 py-0.5 text-[8.5px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.25em] text-yellow-950 uppercase shadow-2xs mb-2">
            <span>🎮 INTERACTIVE TUTOR MATCH QUEST</span>
          </div>

          <h1 className="mt-1.5 text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black leading-snug sm:leading-tight text-slate-900 tracking-tight">
            Find Your Ideal{" "}
            <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-400 bg-clip-text text-transparent">
              Online Tutor
            </span>
          </h1>

          <div className="mx-auto mt-2.5 sm:mt-3 h-1 w-14 sm:w-20 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500" />

          <p className="mx-auto mt-2 sm:mt-3 max-w-xl text-xs sm:text-base lg:text-lg text-slate-600 font-medium leading-relaxed px-2">
            Share your class, board or exam goal, and preferred timings to get matched with French, English &amp; academic tutors.
          </p>

          {/* Quick Quest Badges */}
          <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 text-[11px] sm:text-xs font-bold text-slate-700">
            <span className="inline-flex items-center gap-1 rounded-full bg-yellow-50 border border-yellow-200 px-2.5 py-0.5 sm:px-3 sm:py-1">
              ⚡ Quick Setup
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 sm:px-3 sm:py-1">
              🎯 Tailored Matchmaking
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-green-50 border border-green-200 px-2.5 py-0.5 sm:px-3 sm:py-1 text-green-800">
              🎁 Free Trial Class
            </span>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            Prefer calling or messaging our team first?{" "}
            <Link href="/contact" className="font-semibold text-yellow-800 underline hover:text-yellow-950">
              Contact us
            </Link>
          </p>
        </header>

        {/* Client Onboarding Multi-Step Form Component */}
        <div className="min-h-[820px] sm:min-h-[700px]">
          <StudentOnboarding />
        </div>

        {/* Process Steps */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <div className="mb-6 sm:mb-10 text-center lg:mb-14">
            <div className="text-[9px] sm:text-[11px] font-extrabold tracking-[0.25em] sm:tracking-[0.35em] text-slate-400 uppercase">
              SIMPLE PROCESS
            </div>

            <h2 className="mt-2.5 sm:mt-3 text-xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-slate-900">
              Start Learning in{" "}
              <span className="bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-300 bg-clip-text text-transparent">
                4 Simple Steps
              </span>
            </h2>

            <div className="mx-auto mt-3 sm:mt-4 h-1 w-12 sm:w-16 rounded-full bg-yellow-500" />

            <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-xs sm:text-base text-slate-600">
              Give details and we will match qualified tutors to your learning goals and schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
            {/* Step 01 */}
            <div className="rounded-2xl sm:rounded-[32px] border border-slate-200/80 bg-white/90 p-5 sm:p-6 shadow-md shadow-slate-200/40 backdrop-blur-md flex flex-col justify-between">
              <div>
                <span className="text-2xl sm:text-3xl font-black text-yellow-500">01</span>
                <h3 className="mt-2.5 sm:mt-3 text-base sm:text-lg font-bold text-slate-900">Give Details</h3>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Share your target subject, proficiency level, and preferred class schedule.
                </p>
              </div>
              <div className="mt-4 sm:mt-6 h-1 w-8 sm:w-10 rounded-full bg-yellow-500" />
            </div>

            {/* Step 02 */}
            <div className="rounded-2xl sm:rounded-[32px] border border-slate-200/80 bg-white/90 p-5 sm:p-6 shadow-md shadow-slate-200/40 backdrop-blur-md flex flex-col justify-between">
              <div>
                <span className="text-2xl sm:text-3xl font-black text-yellow-500">02</span>
                <h3 className="mt-2.5 sm:mt-3 text-base sm:text-lg font-bold text-slate-900">We Match Tutors</h3>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Our team reviews your goals and matches tutors suited to your syllabus and timings.
                </p>
              </div>
              <div className="mt-4 sm:mt-6 h-1 w-8 sm:w-10 rounded-full bg-yellow-500" />
            </div>

            {/* Step 03 */}
            <div className="rounded-2xl sm:rounded-[32px] border border-slate-200/80 bg-white/90 p-5 sm:p-6 shadow-md shadow-slate-200/40 backdrop-blur-md flex flex-col justify-between">
              <div>
                <span className="text-2xl sm:text-3xl font-black text-yellow-500">03</span>
                <h3 className="mt-2.5 sm:mt-3 text-base sm:text-lg font-bold text-slate-900">Review Match Details</h3>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Discuss subject fit, timings, and teaching approach with our coordination team.
                </p>
              </div>
              <div className="mt-4 sm:mt-6 h-1 w-8 sm:w-10 rounded-full bg-yellow-500" />
            </div>

            {/* Step 04 */}
            <div className="rounded-2xl sm:rounded-[32px] border border-slate-200/80 bg-white/90 p-5 sm:p-6 shadow-md shadow-slate-200/40 backdrop-blur-md flex flex-col justify-between">
              <div>
                <span className="text-2xl sm:text-3xl font-black text-yellow-500">04</span>
                <h3 className="mt-2.5 sm:mt-3 text-base sm:text-lg font-bold text-slate-900">Attend Free Trial Class</h3>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Every batch starts with a free trial class before you commit.
                </p>
              </div>
              <div className="mt-4 sm:mt-6 h-1 w-8 sm:w-10 rounded-full bg-yellow-500" />
            </div>
          </div>
        </section>

        {/* Programs / Overview Cards */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <div className="mb-6 sm:mb-10 text-center lg:mb-14">
            <div className="text-[9px] sm:text-[11px] font-extrabold tracking-[0.25em] sm:tracking-[0.35em] text-slate-400 uppercase">
              OUR PROGRAMS
            </div>

            <h2 className="mt-2.5 sm:mt-3 text-xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-slate-900">
              Personalized Tutoring Across{" "}
              <span className="bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-300 bg-clip-text text-transparent">
                Key Disciplines
              </span>
            </h2>

            <div className="mx-auto mt-3 sm:mt-4 h-1 w-12 sm:w-16 rounded-full bg-yellow-500" />

            <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-xs sm:text-base text-slate-600">
              Expert instruction designed to boost confidence, fluency, and academic performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {/* Card 1: French */}
            <div className="rounded-2xl sm:rounded-[36px] border border-slate-200/80 bg-white/90 p-5 sm:p-7 shadow-md sm:shadow-xl shadow-slate-200/30 backdrop-blur-md flex flex-col justify-between">
              <div>
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-yellow-50 text-yellow-800 text-lg sm:text-xl font-bold border border-yellow-200">
                  🇫🇷
                </div>
                <h3 className="mt-4 sm:mt-6 text-base sm:text-xl font-bold text-slate-900">French Language &amp; Exam Prep</h3>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Structured DELF, DALF, and TEF/TCF Canada preparation, spoken French fluency, and school curriculum support with experienced French tutors.
                </p>
              </div>
              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-yellow-700">
                <span>Levels A1 – C2 &bull; TEF / DELF</span>
              </div>
            </div>

            {/* Card 2: English */}
            <div className="rounded-2xl sm:rounded-[36px] border border-slate-200/80 bg-white/90 p-5 sm:p-7 shadow-md sm:shadow-xl shadow-slate-200/30 backdrop-blur-md flex flex-col justify-between">
              <div>
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-yellow-50 text-yellow-800 text-lg sm:text-xl font-bold border border-yellow-200">
                  🇬🇧
                </div>
                <h3 className="mt-4 sm:mt-6 text-base sm:text-xl font-bold text-slate-900">English Fluency &amp; IELTS</h3>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Master conversational English, professional communication, and specialized IELTS exam techniques with personalized 1-on-1 mentorship.
                </p>
              </div>
              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-yellow-700">
                <span>Spoken English &bull; IELTS Prep</span>
              </div>
            </div>

            {/* Card 3: Academic */}
            <div className="rounded-2xl sm:rounded-[36px] border border-slate-200/80 bg-white/90 p-5 sm:p-7 shadow-md sm:shadow-xl shadow-slate-200/30 backdrop-blur-md flex flex-col justify-between">
              <div>
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-yellow-50 text-yellow-800 text-lg sm:text-xl font-bold border border-yellow-200">
                  📚
                </div>
                <h3 className="mt-4 sm:mt-6 text-base sm:text-xl font-bold text-slate-900">Academic Subjects (Class 1–12)</h3>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Comprehensive online tuition for Mathematics, Science, and core subjects tailored to CBSE and ICSE curricula with dedicated exam practice.
                </p>
              </div>
              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs font-semibold text-yellow-700">
                <span>CBSE &amp; ICSE &bull; Grades 1 to 12</span>
                <Link
                  href="/services/online-school-tuition"
                  className="text-yellow-800 hover:text-yellow-950 underline underline-offset-2"
                >
                  Explore School Tuition
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 pb-16 sm:py-12 sm:pb-24">
          <div className="mb-6 sm:mb-10 text-center lg:mb-14">
            <div className="text-[9px] sm:text-[11px] font-extrabold tracking-[0.25em] sm:tracking-[0.35em] text-slate-400 uppercase">
              GOT QUESTIONS?
            </div>

            <h2 className="mt-2.5 sm:mt-3 text-xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-slate-900">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-300 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>

            <div className="mx-auto mt-3 sm:mt-4 h-1 w-12 sm:w-16 rounded-full bg-yellow-500" />

            <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-xs sm:text-base text-slate-600">
              Everything you need to know about finding and matching with our expert tutors.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {/* Q1 */}
            <details className="group rounded-2xl sm:rounded-[24px] border border-slate-200/80 bg-white/90 p-4 sm:p-6 shadow-2xs backdrop-blur-md transition-all duration-200 [&[open]]:border-yellow-400 [&[open]]:shadow-sm">
              <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900 text-xs sm:text-base lg:text-lg list-none select-none min-h-[44px]">
                <span className="pr-2">How much does tutoring cost?</span>
                <span className="ml-2 flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-yellow-50 text-yellow-800 transition-transform duration-200 group-open:rotate-180 group-open:bg-yellow-400 group-open:text-slate-950 text-xs">
                  ▼
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed">
                Tuition rates vary depending on the subject, level, and lesson frequency. We offer transparent, affordable pricing with flexible monthly plans and pay-as-you-go options to fit your budget.
              </p>
            </details>

            {/* Q2 */}
            <details className="group rounded-2xl sm:rounded-[24px] border border-slate-200/80 bg-white/90 p-4 sm:p-6 shadow-2xs backdrop-blur-md transition-all duration-200 [&[open]]:border-yellow-400 [&[open]]:shadow-sm">
              <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900 text-xs sm:text-base lg:text-lg list-none select-none min-h-[44px]">
                <span className="pr-2">Can I choose my own tutor?</span>
                <span className="ml-2 flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-yellow-50 text-yellow-800 transition-transform duration-200 group-open:rotate-180 group-open:bg-yellow-400 group-open:text-slate-950 text-xs">
                  ▼
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed">
                After sharing your learning goals, our team shares matched tutor options based on subject, board, and timings before you proceed with a trial session.
              </p>
            </details>

            {/* Q3 */}
            <details className="group rounded-2xl sm:rounded-[24px] border border-slate-200/80 bg-white/90 p-4 sm:p-6 shadow-2xs backdrop-blur-md transition-all duration-200 [&[open]]:border-yellow-400 [&[open]]:shadow-sm">
              <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900 text-xs sm:text-base lg:text-lg list-none select-none min-h-[44px]">
                <span className="pr-2">Do you offer a free trial class?</span>
                <span className="ml-2 flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-yellow-50 text-yellow-800 transition-transform duration-200 group-open:rotate-180 group-open:bg-yellow-400 group-open:text-slate-950 text-xs">
                  ▼
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed">
                Every batch starts with a free trial class so you can experience our live classroom and meet your matched tutor before enrolling.
              </p>
            </details>

            {/* Q4 */}
            <details className="group rounded-2xl sm:rounded-[24px] border border-slate-200/80 bg-white/90 p-4 sm:p-6 shadow-2xs backdrop-blur-md transition-all duration-200 [&[open]]:border-yellow-400 [&[open]]:shadow-sm">
              <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900 text-xs sm:text-base lg:text-lg list-none select-none min-h-[44px]">
                <span className="pr-2">What subjects and levels do you cover?</span>
                <span className="ml-2 flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-yellow-50 text-yellow-800 transition-transform duration-200 group-open:rotate-180 group-open:bg-yellow-400 group-open:text-slate-950 text-xs">
                  ▼
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed">
                We cover French language (A1 to C2 levels, TEF Canada &amp; DELF exam prep), English fluency and IELTS coaching, as well as Class 1 to 12 academic subjects for CBSE and ICSE curricula.
              </p>
            </details>
          </div>
        </section>
      </div>
    </div>
  );
}

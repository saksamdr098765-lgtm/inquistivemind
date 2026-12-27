import Link from "next/link";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaClock, FaGlobeAsia, FaArrowRight } from "react-icons/fa";
import SITE_CONFIG from "@/app/siteConfig";
import { getSiteUrl } from "@/lib/siteUrl";
import TrackedExternalLink from "@/app/Components/tracking/TrackedExternalLink";

const siteUrl = getSiteUrl();

export const metadata = {
  title: "Contact Inquisitive Mind Academy | Call or WhatsApp",
  description:
    "Contact Inquisitive Mind Academy on +91 98552 93752, WhatsApp, or email (Mon–Sat, 9 AM–8 PM). Online academy (no walk-in office) with Tricity home tutors.",
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Contact Inquisitive Mind Academy | Call or WhatsApp",
    description:
      "Reach Inquisitive Mind Academy by phone, WhatsApp, or email (Mon–Sat, 9 AM–8 PM) for online tuition and home tutoring enquiries.",
    url: `${siteUrl}/contact`,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Contact Inquisitive Mind Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Inquisitive Mind Academy | Call or WhatsApp",
    description:
      "Reach Inquisitive Mind Academy by phone, WhatsApp, or email (Mon–Sat, 9 AM–8 PM) for online tuition and home tutoring enquiries.",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Contact Inquisitive Mind Academy",
      },
    ],
  },
};

export default function ContactPage() {
  const telHref = `tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`;
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    "Hi Inquisitive Mind Academy! I would like to enquire about tutoring / demo classes."
  )}`;

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteUrl}/contact#webpage`,
    url: `${siteUrl}/contact`,
    name: "Contact Inquisitive Mind Academy",
    description:
      "Contact Inquisitive Mind Academy (+91 98552 93752, Mon-Sat 9 AM-8 PM). Online academy with no walk-in office offering online classes across India and Tricity home tuition.",
    inLanguage: "en-IN",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${siteUrl}/contact#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${siteUrl}/contact` },
    ],
  };

  return (
    <main className="relative min-h-screen bg-white text-slate-900 pt-24 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.12),transparent_65%)]" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-yellow-900">
            Student, Parent &amp; Tutor Support
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
            Contact Inquisitive Mind Academy
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Inquisitive Mind Academy is an online academy with no walk-in physical office. Reach out by phone, WhatsApp, or email for live online classes across India or home tuition in the Tricity (Chandigarh, Mohali, Panchkula, and Zirakpur).
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-800">
                <FaPhoneAlt className="text-lg" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900">Phone &amp; WhatsApp</h2>
              <p className="mt-2 text-sm text-slate-600">
                Speak with our academic coordination team directly during support hours or send your class, subject, and preferred schedule on WhatsApp.
              </p>
              <TrackedExternalLink
                href={telHref}
                trackingType="phone"
                ctaLocation="contact_phone_link"
                meta={{ audience: "all" }}
                className="mt-4 inline-block text-lg font-extrabold text-slate-950 hover:text-yellow-700 transition-colors"
              >
                {SITE_CONFIG.phone}
              </TrackedExternalLink>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <TrackedExternalLink
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                trackingType="whatsapp"
                ctaLocation="contact_whatsapp_cta"
                meta={{ audience: "all" }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
              >
                <FaWhatsapp className="text-base" />
                <span>Message on WhatsApp</span>
              </TrackedExternalLink>
              <TrackedExternalLink
                href={telHref}
                trackingType="phone"
                ctaLocation="contact_call_button"
                meta={{ audience: "all" }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-colors"
              >
                <FaPhoneAlt className="text-xs" />
                <span>Call Now</span>
              </TrackedExternalLink>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-800">
                <FaEnvelope className="text-lg" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900">Email &amp; Support Hours</h2>
              <div className="mt-4 space-y-3 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <FaEnvelope className="mt-1 text-yellow-600 shrink-0" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-semibold text-slate-900 hover:text-yellow-700 break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <FaClock className="mt-1 text-yellow-600 shrink-0" />
                  <span>Mon–Sat, 9:00 AM – 8:00 PM</span>
                </div>
                <div className="flex items-start gap-3">
                  <FaGlobeAsia className="mt-1 text-yellow-600 shrink-0" />
                  <span>Online Academy (No Walk-In Office) &bull; Online Classes Across India &amp; Tricity Home Tuition (Chandigarh, Mohali, Panchkula &amp; Zirakpur)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-amber-200 bg-gradient-to-r from-yellow-50/80 via-white to-amber-50/40 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Ready for Your Free Trial Class?</h2>
            <p className="mt-1 text-sm text-slate-600">
              Every batch starts with a free trial class. Share your subject, class or exam goal, and preferred timings.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/find-tutor"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-yellow-500 transition-colors"
            >
              <span>Find a Tutor</span>
              <FaArrowRight className="text-xs" />
            </Link>
            <Link
              href="/book-free-trial"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <span>Book Free Trial</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

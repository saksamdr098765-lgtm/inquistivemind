import dynamic from "next/dynamic";
import HomeHero from "./Components/home/HomeHero";
import HOME_CONTENT from "./data/homeContent";

const HowItWorksSection = dynamic(() => import("./Components/home/HowItWorksSection"));
const BentoFeaturesSection = dynamic(() => import("./Components/home/BentoFeaturesSection"));
const InteractiveRoadmapBuilder = dynamic(() => import("./Components/home/InteractiveRoadmapBuilder"));
const DualCtaSplitSection = dynamic(() => import("./Components/home/DualCtaSplitSection"));
const TestimonialsSection = dynamic(() => import("./Components/home/TestimonialsSection"));
const FaqSection = dynamic(() => import("./Components/home/FaqSection"));
const FinalCtaBanner = dynamic(() => import("./Components/home/FinalCtaBanner"));

export const metadata = {
  metadataBase: new URL("https://www.inquistivemindacademy.com"),
  title: {
    default: "Online, Chandigarh Home Tutors | Inquisitive Mind Academy",
    template: "%s | Inquisitive Mind Academy",
  },

  description:
    "Find 1-on-1 online tutors across India and Tricity home tutors for Maths, Spoken English, French, DELF & TEF. Every batch has a free trial class.",

  keywords: [
    "Inquisitive Mind Academy",
    "Online Tuition Classes",
    "Learn French Online",
    "French Language Classes",
    "French Language Course",
    "French for Beginners",
    "French Tutor",
    "DELF Preparation",
    "English Speaking Course",
    "Spoken English Classes",
    "Academic Tuition Online",
    "CBSE ICSE Tuition",
    "Class 1 to 12 Tuition",
    "Online Tutor Jobs",
    "Become a Tutor",
    "Find a Tutor Online",
    "French Academy India",
    "Online Learning Platform",
  ],

  authors: [
    {
      name: "Inquisitive Mind Academy",
    },
  ],

  creator: "Inquisitive Mind Academy",

  publisher: "Inquisitive Mind Academy",

  alternates: {
    canonical: "/",
  },

  category: "Education",

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Inquisitive Mind Academy",

    title: "Online, Chandigarh Home Tutors | Inquisitive Mind Academy",

    description:
      "Find 1-on-1 online tutors across India and Tricity home tutors for Maths, Spoken English, French, DELF & TEF. Every batch has a free trial class.",

    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Inquisitive Mind Academy — Online classes across India and Home tutors in Chandigarh Tricity",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Online, Chandigarh Home Tutors | Inquisitive Mind Academy",

    description:
      "Find 1-on-1 online tutors across India and Tricity home tutors for Maths, Spoken English, French, DELF & TEF. Every batch has a free trial class.",

    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Inquisitive Mind Academy — Online classes across India and Home tutors in Chandigarh Tricity",
      },
    ],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-white text-slate-900 selection:bg-yellow-400 selection:text-slate-950 overflow-x-clip">
      {/* 1. Hero Section with Dual-Path Switcher & Interactive Match Widget */}
      <HomeHero />

      {/* 2. "How It Works" Animated Step Journey */}
      <HowItWorksSection />

      {/* 4. Bento-Grid Features Section */}
      <BentoFeaturesSection />

      {/* 5. Interactive 1-on-1 Learning Blueprint & Match Engine */}
      <InteractiveRoadmapBuilder />

      {/* 6. Dual CTA Split Section ("Become a Student" & "Become a Tutor") */}
      <DualCtaSplitSection />

      {/* 7. Student Video Stories Section (Restored per client confirmation) */}
      <TestimonialsSection />

      {/* 8. Accessible FAQ Accordion */}
      <FaqSection />

      {/* 9. Final Full-Width High-Impact Closing CTA Banner */}
      <FinalCtaBanner />

      {/* Structured Data: FAQPage JSON-LD for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: HOME_CONTENT.faqs.items.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </main>
  );
}

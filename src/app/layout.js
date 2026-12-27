import "./globals.css";
import Navbar from "./Components/Navbar";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import { Toaster } from "sonner";
import { Inter, Poppins } from "next/font/google";

import { GoogleAnalytics } from "@next/third-parties/google";
import Footer from "./Components/Footer";
import DeveloperCredit from "./Components/DeveloperCredit";
import MobileStickyBar from "./Components/MobileStickyBar";
import AuthProvider from "./Components/AuthProvider";
import { getSiteUrl } from "@/lib/siteUrl";

const siteUrl = getSiteUrl();

export const metadata = {
  title:
    "Inquisitive Mind Academy | Online & Chandigarh Home Tutors",

  description:
    "Live 1-on-1 online tuition across India and home tutors in Chandigarh, Mohali & Panchkula for Maths, Spoken English, French, DELF and TEF Canada prep.",

  keywords: [
    "Inquisitive Mind Academy",
    "Online Tuition India",
    "Home Tutor in Chandigarh",
    "Home Tuition in Mohali",
    "Home Tuition in Panchkula",
    "Online Maths Tutor",
    "Spoken English Classes Chandigarh",
    "French Classes Chandigarh",
    "DELF Preparation",
    "TEF Canada Coaching",
    "TCF Canada Coaching",
  ],

  authors: [
    {
      name: "Inquisitive Mind Academy",
      url: "https://www.inquistivemindacademy.com",
    },
  ],

  creator: "Inquisitive Mind Academy",
  publisher: "Inquisitive Mind Academy",

  metadataBase: new URL(siteUrl),

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title:
      "Inquisitive Mind Academy | Online & Chandigarh Home Tutors",

    description:
      "Live 1-on-1 online tuition across India and home tutors in Chandigarh, Mohali & Panchkula for Maths, Spoken English, French, DELF and TEF Canada prep.",

    url:
      "https://www.inquistivemindacademy.com",

    siteName: "Inquisitive Mind Academy",

    type: "website",

    locale: "en_IN",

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

    title:
      "Inquisitive Mind Academy | Online & Chandigarh Home Tutors",

    description:
      "Live 1-on-1 online tuition across India and home tutors in Chandigarh, Mohali & Panchkula for Maths, Spoken English, French, DELF and TEF Canada prep.",

    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Inquisitive Mind Academy — Online classes across India and Home tutors in Chandigarh Tricity",
      },
    ],
  },

  category: "Education",

  applicationName: "Inquisitive Mind Academy",

  referrer: "origin-when-cross-origin",
    verification: {
    google: "008KSwOu-47s9K24WqUE2ruV6Io9y4UFdssfHyf3M-0",
  },
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
  variable: "--font-body",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: true,
  variable: "--font-heading",
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
      
       

<ReactQueryProvider>
  <AuthProvider>
    <Navbar></Navbar>
    {children}
    <Footer></Footer>
    <DeveloperCredit></DeveloperCredit>
    <MobileStickyBar />
  </AuthProvider>
</ReactQueryProvider>
        <Toaster
  position="bottom-right"
  richColors
  closeButton
  expand
  duration={3000}
  toastOptions={{
    className:
      "!rounded-2xl !border !border-orange-100 !bg-white !text-slate-800 !shadow-2xl",
    style: {
      fontSize: "14px",
      fontWeight: 500,
      padding: "16px",
    },
  }}
/>
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "EducationalOrganization",
          "@id": "https://www.inquistivemindacademy.com/#organization",
          name: "Inquisitive Mind Academy",
          url: "https://www.inquistivemindacademy.com",
          logo: "https://www.inquistivemindacademy.com/web-app-manifest-512x512.png",
          description:
            "Inquisitive Mind Academy matches students with tutors for live online classes across India (Maths, Spoken English, and French) and 1-on-1 home tutoring in Chandigarh, Mohali, Panchkula, and Zirakpur.",
          telephone: "+91 98552 93752",
          email: "inquisitivemindacademy@gmail.com",
          areaServed: [
            { "@type": "Country", name: "India" },
            { "@type": "City", name: "Chandigarh" },
            { "@type": "City", name: "Mohali" },
            { "@type": "City", name: "Panchkula" },
            { "@type": "City", name: "Zirakpur" }
          ],
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday"
            ],
            opens: "09:00",
            closes: "20:00"
          },
          sameAs: [
            "https://www.instagram.com/theinquisitivemindacademy",
            "https://wa.me/919855293752"
          ]
        },
        {
          "@type": "WebSite",
          "@id": "https://www.inquistivemindacademy.com/#website",
          url: "https://www.inquistivemindacademy.com",
          name: "Inquisitive Mind Academy",
          alternateName: "IMA",
          description:
            "Live online 1-on-1 classes across India and home tutoring in Chandigarh, Mohali, Panchkula, and Zirakpur for Maths, Spoken English, and French.",
          inLanguage: "en-IN",
          publisher: {
            "@id": "https://www.inquistivemindacademy.com/#organization"
          }
        }
      ]
    }),
  }}
/>
</body>
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID}  />
    </html>
  );
}

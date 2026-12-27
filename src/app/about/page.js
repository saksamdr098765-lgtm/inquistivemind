import React from 'react'
import Hero from './components/Hero'
import AboutAcademy from './components/AboutAcademy'
import HowItWorks from './components/HowItWorks'
import CTA from './components/CTA'

export const metadata = {
  title: "About Us | Inquisitive Mind Academy",

  description:
    "Inquisitive Mind Academy is an online academy with no walk-in office, offering online classes across India and home tuition in the Chandigarh Tricity.",

  keywords: [
    "About Inquisitive Mind Academy",
    "Online Tuition Academy",
    "French Language Institute",
    "English Speaking Institute",
    "Academic Coaching Institute",
    "Expert Tutors India",
    "Online Learning Platform",
    "French Education",
    "Tuition Classes India",
    "Learning Academy India",
  ],

  alternates: {
    canonical: "/about",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "About Inquisitive Mind Academy",
    description:
      "Inquisitive Mind Academy is an online academy with no walk-in office, offering online classes across India and home tuition in the Chandigarh Tricity.",

    url: "/about",

    siteName: "Inquisitive Mind Academy",

    type: "website",

    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "About Inquisitive Mind Academy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "About Inquisitive Mind Academy",

    description:
      "Inquisitive Mind Academy is an online academy with no walk-in office, offering online classes across India and home tuition in the Chandigarh Tricity.",

    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "About Inquisitive Mind Academy",
      },
    ],
  },
};

export default function page() {
  return (
   <>
   <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": "https://www.inquistivemindacademy.com/about/#webpage",
      url: "https://www.inquistivemindacademy.com/about",
      name: "About Inquisitive Mind Academy",
      description:
        "Inquisitive Mind Academy is an online academy with no walk-in office, offering online classes across India and home tuition across Chandigarh, Mohali, Panchkula, and Zirakpur.",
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
          name: "About",
          item: "https://www.inquistivemindacademy.com/about",
        },
      ],
    }),
  }}
/>
   <Hero></Hero>
   <AboutAcademy></AboutAcademy>
   <HowItWorks></HowItWorks>
   <CTA></CTA>
   </>
  )
}

import { services } from "@/app/data/services";
import SITE_CONFIG from "@/app/siteConfig";
import ServicesClient from "./ServicesClient";

export const metadata = {
  title: "Educational & Career Services | Inquisitive Mind Academy",
  description:
    "Explore 100% live online French language tutoring, TEF/TCF Canada immigration prep, DELF/DALF coaching, 1-on-1 tuition, and teacher job opportunities.",
  keywords: [
    "French tutor online",
    "French tuition online",
    "French tutor near me",
    "French tuition near me",
    "French tutoring services",
    "DELF coaching",
    "TEF Canada prep",
    "Spoken French classes online",
    "French tutor jobs",
    "Online French teacher jobs",
  ],
  openGraph: {
    title: "Educational & Career Services | Inquisitive Mind Academy",
    description:
      "Explore 100% live online French language tutoring, TEF/TCF Canada immigration prep, DELF/DALF coaching, and teacher job opportunities.",
    url: `${SITE_CONFIG.url}/services`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Educational & Career Services | Inquisitive Mind Academy",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Educational & Career Services | Inquisitive Mind Academy",
    description:
      "Explore 100% live online French language tutoring, TEF/TCF Canada immigration prep, DELF/DALF coaching, and teacher job opportunities.",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "Educational & Career Services | Inquisitive Mind Academy",
      },
    ],
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/services`,
  },
};

export default function ServicesPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_CONFIG.url}/services#webpage`,
    url: `${SITE_CONFIG.url}/services`,
    name: "Educational & Career Services | Inquisitive Mind Academy",
    description:
      "Live online 1-on-1 French, Spoken English, and Class 6-12 Maths tutoring across India, Tricity home tutoring, and tutor opportunities.",
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_CONFIG.url}/#website` },
    about: { "@id": `${SITE_CONFIG.url}/#organization` },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE_CONFIG.url}/services#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_CONFIG.url}/services` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServicesClient services={services} />
    </>
  );
}

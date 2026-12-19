import SITE_CONFIG from "@/app/siteConfig";

function getLocationServiceType(location) {
  const slug = location.slug || "";
  if (/tutor-jobs|teacher/i.test(slug) || location.category === "teacher") {
    return "Tutor Recruitment & Teaching Opportunities";
  }
  if (/french|delf|tef|tcf/i.test(slug)) {
    return "French Language Coaching & Home Tuition";
  }
  return "Home & Live Online Tuition";
}

export function getLocationSchema(location) {
  const url = `${SITE_CONFIG.url}/locations/${location.slug}`;
  const areaServed = [
    {
      "@type": "City",
      name: location.city,
    },
    ...(location.areas || []).map((area) => ({
      "@type": "Place",
      name: area,
    })),
  ];

  const schemas = [
    // WebPage
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: location.title,
      description: location.shortDescription,
      inLanguage: "en-IN",
      isPartOf: {
        "@id": `${SITE_CONFIG.url}/#website`,
      },
      about: {
        "@id": `${SITE_CONFIG.url}/#organization`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: location.coverImage?.startsWith("http")
          ? location.coverImage
          : `${SITE_CONFIG.url}${location.coverImage || SITE_CONFIG.ogImage}`,
      },
    },

    // Breadcrumb
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_CONFIG.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Locations",
          item: `${SITE_CONFIG.url}/locations`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: location.city,
          item: url,
        },
      ],
    },

    // Location Service
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: location.title,
      description: location.shortDescription,
      url,
      image: location.coverImage?.startsWith("http")
        ? location.coverImage
        : `${SITE_CONFIG.url}${location.coverImage || SITE_CONFIG.ogImage}`,
      serviceType: getLocationServiceType(location),
      provider: {
        "@id": `${SITE_CONFIG.url}/#organization`,
      },
      areaServed,
    },
  ];

  // FAQ Schema
  if (location.faq?.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: location.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  return schemas;
}

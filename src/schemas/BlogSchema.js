import SITE_CONFIG from "@/app/siteConfig";

function toIsoDate(value) {
  if (!value) return undefined;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toISOString().split("T")[0];
}

export function getBlogSchema(blog) {
  const publishedDate = toIsoDate(blog.publishedAt);
  const modifiedDate = toIsoDate(blog.lastUpdated || blog.updatedAt || blog.publishedAt);

  const schemas = [
    // Blog Article
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${SITE_CONFIG.url}/blogs/${blog.slug}#article`,

      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${SITE_CONFIG.url}/blogs/${blog.slug}`,
      },

      headline: blog.title,
      description: blog.excerpt,

      image: [
        blog.coverImage?.startsWith("http")
          ? blog.coverImage
          : `${SITE_CONFIG.url}${blog.coverImage || SITE_CONFIG.ogImage}`,
      ],

      ...(publishedDate ? { datePublished: publishedDate } : {}),
      ...(modifiedDate ? { dateModified: modifiedDate } : {}),
      inLanguage: "en-IN",

      author: {
        "@type": "EducationalOrganization",
        "@id": `${SITE_CONFIG.url}/#organization`,
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      },

      publisher: {
        "@id": `${SITE_CONFIG.url}/#organization`,
      },

      keywords: blog.tags ? blog.tags.join(", ") : "",
      articleSection: blog.category || "Education",

      articleBody: Array.isArray(blog.content)
        ? blog.content
            .filter((block) => block.type === "paragraph")
            .map((block) => block.text)
            .join("\n\n")
        : typeof blog.content === "string"
        ? blog.content
        : "",

      url: `${SITE_CONFIG.url}/blogs/${blog.slug}`,
    },

    // WebPage
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}/blogs/${blog.slug}#webpage`,
      url: `${SITE_CONFIG.url}/blogs/${blog.slug}`,
      name: blog.title,
      description: blog.excerpt,
      isPartOf: {
        "@id": `${SITE_CONFIG.url}/#website`,
      },
      about: {
        "@id": `${SITE_CONFIG.url}/#organization`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: blog.coverImage?.startsWith("http")
          ? blog.coverImage
          : `${SITE_CONFIG.url}${blog.coverImage || SITE_CONFIG.ogImage}`,
      },
      inLanguage: "en-IN",
    },

    // Breadcrumb
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE_CONFIG.url}/blogs/${blog.slug}#breadcrumb`,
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
          name: "Blogs",
          item: `${SITE_CONFIG.url}/blogs`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: blog.title,
          item: `${SITE_CONFIG.url}/blogs/${blog.slug}`,
        },
      ],
    },
  ];

  // FAQ Schema
  if (blog.faq?.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE_CONFIG.url}/blogs/${blog.slug}#faq`,
      mainEntity: blog.faq.map((item) => ({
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

import { getSiteUrl } from "@/lib/siteUrl";

export default function robots() {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          // Auth-protected portal areas and API routes remain disallowed.
          // Note: /login, /signup, and /forget-password are intentionally allowed
          // so Googlebot can crawl them and honor their noindex metadata for de-indexing.
          "/teacher-profile",
          "/teacher-profile/*",
          "/admin-panel",
          "/admin-panel/*",
          "/student-profile",
          "/student-profile/*",
          "/api/*",
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

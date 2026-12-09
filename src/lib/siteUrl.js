export const CANONICAL_SITE_URL = "https://www.inquistivemindacademy.com";

/**
 * Normalizes any site URL env value so the apex host cannot leak into
 * canonical tags, sitemaps, robots.txt, or JSON-LD URLs.
 */
export function normalizeSiteUrl(rawUrl) {
  const input = (rawUrl || "").trim();
  if (!input) return CANONICAL_SITE_URL;

  try {
    const withProtocol = /^https?:\/\//i.test(input) ? input : `https://${input}`;
    const parsed = new URL(withProtocol);
    if (
      parsed.hostname === "inquistivemindacademy.com" ||
      parsed.hostname === "www.inquistivemindacademy.com"
    ) {
      return CANONICAL_SITE_URL;
    }
    return parsed.origin.replace(/\/$/, "");
  } catch {
    return CANONICAL_SITE_URL;
  }
}

export function getSiteUrl() {
  return normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
}

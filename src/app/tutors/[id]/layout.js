import { getSiteUrl } from "@/lib/siteUrl";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const siteUrl = getSiteUrl();
  const safeId = encodeURIComponent(id || "");

  return {
    title: "Tutor Profile | Inquisitive Mind Academy",
    alternates: {
      canonical: `${siteUrl}/tutors/${safeId}`,
    },
    // NEEDS CLIENT CONFIRMATION: Tutor profiles are client-rendered from API/fallback
    // data without SSR H1/metadata or confirmed public verification consent.
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function TutorProfileLayout({ children }) {
  return children;
}

// src/app/tutors/page.jsx
// Server Component for Tutor Discovery with SEO Metadata & Backend Data Hydration

import TutorDiscoveryClient from "@/components/tutors/TutorDiscoveryClient";
import { TUTORS_DATA, normalizeTutor } from "@/data/tutors";
import { getSiteUrl } from "@/lib/siteUrl";

const siteUrl = getSiteUrl();

export const metadata = {
  title: "Find Your Expert Tutor | Inquisitive Mind Academy",
  description:
    "Connect with 1-on-1 educators for French, Mathematics, Science & English. Online and home tutoring in Chandigarh, Mohali, Panchkula & pan-India.",
  keywords: [
    "Find a tutor online",
    "French tutor Chandigarh",
    "CBSE math tutor",
    "Home tutoring Mohali",
    "Inquisitive Mind Academy tutors",
  ],
  alternates: {
    canonical: `${siteUrl}/tutors`,
  },
  // NEEDS CLIENT CONFIRMATION: Fallback profiles in src/data/tutors.js contain
  // unverified/sample credentials and unconfirmed subjects (e.g., German, Vedic Math).
  // Keep noindex until real, consented, verified tutor profiles are published.
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Find Your Expert Tutor | Inquisitive Mind Academy",
    description:
      "Explore educators and request a 1-on-1 trial session matched to your syllabus.",
    type: "website",
    url: `${siteUrl}/tutors`,
  },
};

async function getInitialTutors() {
  const apiUrl = process.env.NEXT_PUBLIC_API || "http://localhost:5000/api";
  try {
    const res = await fetch(`${apiUrl}/tutors?limit=24&sort=newest`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.tutors) && data.tutors.length > 0) {
        return data.tutors.map(normalizeTutor);
      }
    }
  } catch (err) {
    console.error("Failed to fetch initial tutors from backend:", err.message);
  }
  return TUTORS_DATA;
}

export default async function TutorsPage() {
  const initialTutors = await getInitialTutors();

  return (
    <div className="font-sans min-h-screen">
      <TutorDiscoveryClient initialTutors={initialTutors} />
    </div>
  );
}

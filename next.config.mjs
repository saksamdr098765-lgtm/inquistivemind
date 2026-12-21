/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // Legacy 404 blog URLs found in GSC -> 301 to live equivalents
      {
        source: "/blogs/what-is-tcf-tcf-exam-comparison-scores-fees",
        destination: "/blogs/what-is-tef-tcf-exam-comparison-scores-fees",
        statusCode: 301,
      },
      {
        source: "/blogs/tcf-exam-guide-registration-fees-score-chart",
        destination: "/blogs/tcf-canada-exam-guide-registration-fees-score-chart",
        statusCode: 301,
      },
      {
        source: "/blogs/why-your-choice-of-french-test-matters-for-canada",
        destination: "/blogs/what-is-tef-tcf-exam-comparison-scores-fees",
        statusCode: 301,
      },

      // Part 4 (Batch 9): Single-hop 301 redirects from /courses/* -> live /services/* pages
      {
        source: "/courses/french-a1-beginner-course",
        destination: "/services/french-a1-classes",
        statusCode: 301,
      },
      {
        source: "/courses/french-a2-elementary-course",
        destination: "/services/french-a2-classes",
        statusCode: 301,
      },
      {
        source: "/courses/french-b1-intermediate-course",
        destination: "/services/french-b1-classes",
        statusCode: 301,
      },
      {
        source: "/courses/french-b2-advanced-course",
        destination: "/services/french-b2-classes",
        statusCode: 301,
      },
      {
        source: "/courses/french-c1-proficiency-course",
        destination: "/services/french-c1-c2-classes",
        statusCode: 301,
      },
      {
        source: "/courses/french-c2-mastery-course",
        destination: "/services/french-c1-c2-classes",
        statusCode: 301,
      },
      {
        source: "/courses/french-language-program",
        destination: "/services/french-classes-chandigarh",
        statusCode: 301,
      },
      {
        source: "/courses/tef-canada-preparation-bundle",
        destination: "/services/tef-canada-coaching-chandigarh",
        statusCode: 301,
      },
      {
        source: "/courses/english-speaking-mastery",
        destination: "/services/spoken-english-classes-chandigarh",
        statusCode: 301,
      },
      {
        source: "/courses/academic-excellence-program",
        destination: "/services/online-school-tuition",
        statusCode: 301,
      },

      // Direct single-hop 301 redirects for legacy /course/<slug> URLs (no chain through /courses/*)
      {
        source: "/course/french-a1-beginner-course",
        destination: "/services/french-a1-classes",
        statusCode: 301,
      },
      {
        source: "/course/french-a2-elementary-course",
        destination: "/services/french-a2-classes",
        statusCode: 301,
      },
      {
        source: "/course/french-b1-intermediate-course",
        destination: "/services/french-b1-classes",
        statusCode: 301,
      },
      {
        source: "/course/french-b2-advanced-course",
        destination: "/services/french-b2-classes",
        statusCode: 301,
      },
      {
        source: "/course/french-c1-proficiency-course",
        destination: "/services/french-c1-c2-classes",
        statusCode: 301,
      },
      {
        source: "/course/french-c2-mastery-course",
        destination: "/services/french-c1-c2-classes",
        statusCode: 301,
      },
      {
        source: "/course/french-language-program",
        destination: "/services/french-classes-chandigarh",
        statusCode: 301,
      },
      {
        source: "/course/tef-canada-preparation-bundle",
        destination: "/services/tef-canada-coaching-chandigarh",
        statusCode: 301,
      },
      {
        source: "/course/english-speaking-mastery",
        destination: "/services/spoken-english-classes-chandigarh",
        statusCode: 301,
      },
      {
        source: "/course/academic-excellence-program",
        destination: "/services/online-school-tuition",
        statusCode: 301,
      },

      // Legacy course slug aliases -> single-hop 301 directly to final /services/* targets
      {
        source: "/course/spoken-french-masterclass",
        destination: "/services/french-classes-chandigarh",
        statusCode: 301,
      },
      {
        source: "/courses/spoken-french-masterclass",
        destination: "/services/french-classes-chandigarh",
        statusCode: 301,
      },
      {
        source: "/course/delf-b2-exam-prep-masterclass",
        destination: "/services/french-b2-classes",
        statusCode: 301,
      },
      {
        source: "/courses/delf-b2-exam-prep-masterclass",
        destination: "/services/french-b2-classes",
        statusCode: 301,
      },

      // /courses hub & legacy /prices /course paths -> single-hop 301 to /services
      {
        source: "/courses",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/prices",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/prices/:slug*",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/course",
        destination: "/services",
        statusCode: 301,
      },
      // Fallback only for unmapped singular /course/:slug* URLs
      {
        source: "/course/:slug*",
        destination: "/courses/:slug*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;

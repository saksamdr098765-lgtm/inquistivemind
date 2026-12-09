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
      // Legacy course slug aliases -> single-hop 301 to canonical course URLs
      // Placed before /course/:slug* so /course/<alias> never triggers a 2-hop chain
      {
        source: "/course/spoken-french-masterclass",
        destination: "/courses/french-language-program",
        statusCode: 301,
      },
      {
        source: "/courses/spoken-french-masterclass",
        destination: "/courses/french-language-program",
        statusCode: 301,
      },
      {
        source: "/course/delf-b2-exam-prep-masterclass",
        destination: "/courses/french-b2-advanced-course",
        statusCode: 301,
      },
      {
        source: "/courses/delf-b2-exam-prep-masterclass",
        destination: "/courses/french-b2-advanced-course",
        statusCode: 301,
      },
      // Legacy /prices & /course path redirects (301 permanent)
      {
        source: "/prices",
        destination: "/courses",
        statusCode: 301,
      },
      {
        source: "/prices/:slug*",
        destination: "/courses",
        statusCode: 301,
      },
      {
        source: "/course",
        destination: "/courses",
        statusCode: 301,
      },
      {
        source: "/course/:slug*",
        destination: "/courses/:slug*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;


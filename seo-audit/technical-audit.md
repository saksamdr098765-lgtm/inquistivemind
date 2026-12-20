# Technical SEO, Architecture & Structured Data Audit

**Site:** `https://www.inquistivemindacademy.com/`  
**Stack Verified:** Next.js `16.2.9` (App Router, Turbopack), React `19.2.4`, Tailwind CSS `v4`, Framer Motion `12.40.0`, TanStack React Query `5.101.0`, Zustand `5.0.14`, `@next/third-parties` GoogleAnalytics, `next-sitemap` `4.2.3` (`package.json:13-37`).

---

## 1. Domain, DNS & Redirect Audit

| Check | Live / Code Result | Status | Evidence |
|---|---|---|---|
| **HTTP -> HTTPS & non-www -> www** | `http://inquistivemindacademy.com/` -> `308` `https://inquistivemindacademy.com/` -> `308` `https://www.inquistivemindacademy.com/` (**2-hop redirect**); `http://www.inquistivemindacademy.com/` -> `308` `https://www.inquistivemindacademy.com/` | **P2** | Live HTTP probe (`2026-12-08`) |
| **Misspelled Domain (`inquistive` vs `inquisitive`)** | Live domain is `inquistivemindacademy.com` (missing second `i`). `http://inquisitivemindacademy.com/`, `https://inquisitivemindacademy.com/`, and `https://www.inquisitivemindacademy.com/` all fail DNS/fetch. Meanwhile GSC shows **>95% of brand searches use `inquisitive`** (`inquisitive mind` 184 imp, `inquisitive login` 127 imp, `inquisitive minds` 104 imp, `inquisitive log in` 53 imp vs `inquistive mind` 7 imp). | **P1** | Live DNS check + `/seo-data/Queries.csv` |
| **Redirect Status on `/prices`** | `/prices` and `/prices/:slug*` return **307 Temporary Redirect** to `/courses` because `permanent: false` in `next.config.mjs:17-26`. `/course` and `/course/:slug*` return `308` (`permanent: true`, lines 28–36). | **P2** | `next.config.mjs:17-36` + live `307` check |
| **Broken `/contact`, `/privacy-policy`, `/terms-of-service`** | `/contact` returns `404`; Footer links to `/privacy-policy` and `/terms-of-service` (`Footer.js:298,307`), both missing (`404`). | **P0** | `src/app/Components/Footer.js:297-313` + live `404` |
| **Legacy GSC URLs Returning `404`** | `/blogs/what-is-tcf-tcf-exam-comparison-scores-fees` (2 GSC imp), `/blogs/tcf-exam-guide-registration-fees-score-chart` (1 imp), `/blogs/why-your-choice-of-french-test-matters-for-canada` (1 imp) return `404` with no redirects in `next.config.mjs`. | **P1** | `Pages.csv:69,72,73` + live `404` |
| **Legacy Course Alias Serving Duplicate `200`** | `/courses/spoken-french-masterclass` (1 GSC imp) returns HTTP `200` instead of `301/308` because `getCourse()` aliases it to `french-language-program` (`src/app/data/courses.js:2012-2018`). Same for `delf-b2-exam-prep-masterclass`. | **P2** | `src/app/data/courses.js:2012-2018` + live `200` |

---

## 2. Canonical, Sitemap & Robots.txt Audit (Known Hypotheses Verified)

### Finding 2.1: Split Canonical Hostname (`www` vs non-`www`) — **P0 (HYPOTHESIS CONFIRMED)**
- **Root Cause:** On live Vercel production, `process.env.NEXT_PUBLIC_SITE_URL` is configured as `https://inquistivemindacademy.com` (non-www), whereas `SITE_CONFIG.url` in `src/app/siteConfig.js:34` is `"https://www.inquistivemindacademy.com"` (www).
- **Live Impact Verified:**
  1. `https://www.inquistivemindacademy.com/sitemap.xml` (served by `src/app/sitemap.js:7`) outputs **non-www URLs** (`https://inquistivemindacademy.com/...`) that **308 redirect** to `www`.
  2. `https://www.inquistivemindacademy.com/robots.txt` (served by `src/app/robots.js:2`) outputs `Sitemap: https://inquistivemindacademy.com/sitemap.xml` (non-www).
  3. **All 10 course pages** (`src/app/courses/[slug]/page.js:25-26`) use `NEXT_PUBLIC_SITE_URL`, emitting **non-www canonicals** (`<link rel="canonical" href="https://inquistivemindacademy.com/courses/...">`) and **non-www `@id`/URLs** in `CourseJsonLd.js:4`.
  4. Meanwhile, Home, Services, Locations, Blogs, and Static pages use `SITE_CONFIG.url` (`www`) or `metadataBase` (`www`), creating a canonical conflict across the site.

### Finding 2.2: Dual Conflicting Sitemap Systems & Arbitrary `lastmod` — **P1 (HYPOTHESIS CONFIRMED)**
- Both Next.js App Router dynamic routes (`src/app/robots.js`, `src/app/sitemap.js`) AND `next-sitemap` (`next-sitemap.config.js`, `postbuild` in `package.json:10`, writing `public/robots.txt`, `public/sitemap.xml`, `public/sitemap-0.xml`) are active simultaneously.
- On live production, `src/app/sitemap.js` overrides `/sitemap.xml` (emitting non-www URLs), while `https://www.inquistivemindacademy.com/sitemap-0.xml` (49 URLs, www host, stale `2026-12-02` timestamps) remains publicly accessible directly.
- Every URL in live `/sitemap.xml` shares the exact same build timestamp (`2026-12-02T06:11:01.315Z`) because `src/app/sitemap.js:8,34` checks `blog.updatedAt` (whereas `blogs.js` uses `lastUpdated`, so `blog.updatedAt` is `undefined` and falls back to `new Date()`!).
- `changefreq` (`daily`/`weekly`/`monthly`) and `priority` (`0.7`–`1.0`) in `src/app/sitemap.js:12-53` are hardcoded arbitrarily, and `/tutors/[id]` profiles are omitted while `isDummy: true` course pages and `/find-tutor` / `/book-free-trial` are given `0.8`–`0.9` priority.

### Finding 2.3: `robots.txt` Blocks `noindex` Pages, Keeping `/login` & `/signup` Indexed — **P0**
- `src/app/robots.js:10-12` has `Disallow: /login`, `Disallow: /signup`, `Disallow: /forget-password`.
- `src/app/login/layout.js:4` and `src/app/signup/layout.js:4` set `robots: { index: false, follow: false }`, **but Googlebot cannot crawl those pages to read the `noindex` tag because `robots.txt` disallows them**.
- **GSC Proof (`Pages.csv:17,45`):** `/login` is indexed with **368 impressions & 1 click (pos 8.01)**; `/signup` is indexed with **23 impressions (pos 3.39)**; `/forget-password` lacks `noindex` completely (`src/app/forget-password/layout.js:1-12` has no `metadata` export and renders `robots="index, follow"` live!).
- Furthermore, `/login`, `/signup`, `/signup/pending`, `/forget-password`, `/tutors`, `/tutors/[id]`, `/admin-panel/*`, `/student-profile/*`, and `/teacher-profile/*` inherit `canonical: "/"` from `src/app/layout.js:58-60`, telling Google their canonical URL is the homepage!

### Finding 2.4: Query Parameter URLs & Client-Only Route Indexing — **P1**
- `/find-tutor?subject=french` (linked from `homeContent.js:76,94,112`) returns `200`, `robots="index, follow"`, and canonical `/find-tutor`. Filtered states (`?subject=`, `?track=`) and UTM/tracking URLs like `/about?rwg_token=...` (`Pages.csv:74`) should be canonicalized cleanly or excluded from indexing when parameterized.
- `/tutors/[id]` (`src/app/tutors/[id]/page.js:1`) is `"use client"` with **no `generateMetadata`**, resulting in `h1Count: 0` in SSR HTML, `robots="index, follow"`, and homepage French title/description/canonical (`live_audit.json:208-223`).
- `/book-free-trial` renders `<BookFreeTrialClient />` (`"use client"`, `src/app/book-free-trial/page.js:50`), resulting in **0 `<h1>` tags and 3 words** in initial SSR HTML (`live_audit.json:88-103`).
- `/tutors` (`src/app/tutors/page.jsx:7-26`) omits `alternates.canonical`, inheriting `canonical: "/"` from `layout.js:59` (`live_audit.json:194`).

---

## 3. Metadata, Heading & Internal Link Audit

1. **Root `layout.js` French-Only Fallback Metadata (`src/app/layout.js:13-112`):**
   - Title is 82 chars (`"Inquisitive Mind Academy | Learn French Online | French Language Learning Platform"`), description is **249 chars**, Twitter description still says `"built with Next.js, Node.js, Express.js, and MongoDB"` (`layout.js:107`), `authors/creator/publisher` is `"Sakshi Goel"` (`layout.js:47-54`), and `alternates.canonical: "/"` causes every route without an explicit `alternates.canonical` to declare `/` as canonical!
2. **Heading Bugs Verified on Live Site:**
   - `/find-tutor`: **2 `<h1>` tags** — `src/app/find-tutor/page.js:171` (`"Find Your Ideal Online Tutor"`) and `src/app/find-tutor/components/StudentOnboarding.js:158` (`<h1 className="sr-only">Find a Tutor — Search Qualified Tutors</h1>`).
   - `/book-free-trial`: **0 SSR `<h1>` tags** (`BookFreeTrialClient.js:124` is client-rendered).
   - `/tutors/1`: **0 SSR `<h1>` tags** (`src/app/tutors/[id]/page.js:99` is client-rendered).
   - `/about`: Missing whitespace between inline spans in `src/app/about/components/Hero.js:35-42` produces `"Learn English,French & School SubjectsWith Expert Teachers"`. Same in `src/app/blogs/components/BlogHero.js:32-37` (`"Learn English,French & Academic Success"`).
3. **Orphan / Low-Link Pages (from Codebase Link Graph):**
   - **0 links in Navbar or Footer:** `/services`, `/locations`, `/tutors`, all 3 Online Maths services, `maths-science-tutor-chandigarh`, `home-tutor-chandigarh`, `spoken-english-classes-chandigarh`, `delf-coaching-chandigarh`, `tcf-canada-coaching-chandigarh`, `home-tuition-mohali`, `home-tuition-panchkula`, `delf-classes-mohali`, `home-tutor-jobs-mohali`, `online-tutor-jobs`, `online-french-tutor-jobs`, `home-tutor-jobs-chandigarh`.
   - **0 inbound references in `src/` outside hub listing:** `/courses/french-a1-beginner-course` through `french-c2-mastery-course` and `tef-canada-preparation-bundle`, plus `/blogs/tcf-canada-exam-guide-registration-fees-score-chart`, `/blogs/tef-canada-exam-guide-registration-fees-score-chart`, and `/blogs/best-online-maths-tutor-in-india-how-to-choose` (linked only dynamically via `relatedBlogs` on services).
   - **Dead/Missing Image References:** All 4 new `coverImage` files (`online-maths-tutor`, `class-10`, `class-12`, `best-online-maths-tutor`) were missing during the initial Dec 2 dev check (`cover.webp 404` in `task-128.log:21`) and were just added locally in commit `13604b0` (verified present in `public/`). Note `services/page.js:27` and `locations/page.js:30` reference `${SITE_CONFIG.url}/icon1.png`, whereas `public/` contains `icon1.webp` and `src/app/icon1.png` (Next app icon). Verify `https://www.inquistivemindacademy.com/icon1.png` serves `200` and `/logo.jpg` vs `/web-app-manifest-512x512.png`.

---

## 4. Core Web Vitals & Mobile Performance Audit

1. **Unoptimized Heavy Images & Raw `<img>` Tags:**
   - **18 public components** use raw `<img>` instead of `next/image` (`TestimonialsSection.js:65`, `ServiceOtherServices.js:48`, `services/[slug]/components/Hero.js:82`, `locations/page.js:78`, `ServicesClient.js:206,376`, `courses/components/Hero.js:149`, `Footer.js:139`, `tutors/[id]/page.js:75`, etc.), bypassing automatic AVIF/WebP resizing and responsive `srcset`.
   - Oversized assets in `public/`: `/faculty/jean.jpg` (**4.36 MB**), `/classroom.jpg` (**2.98 MB**), `/faculty/emily.jpg` (**2.19 MB**), `/faculty/michael.jpg` (**1.47 MB**), `/web-app-manifest-512x512.png` (**354 KB**), plus un-streamed MP4 videos (`/students/anjali.mp4` **21.2 MB**, `rahul.mp4` **10.97 MB**, `sofia.mp4` **5.29 MB**).
   - Console warning observed in `task-128.log:20`: `FeaturedBlog` uses `<Image fill>` without `sizes` prop.
2. **Client-Side JS & Hydration Bloat (INP / LCP Risk):**
   - `framer-motion` is imported in **57 files**, including above-the-fold `HomeHero.js:4`, `BentoFeaturesSection.js:3`, `TestimonialsSection.js:4`, `Navbar`'s `MobileMenu.js`, and form pages (`StudentOnboarding.js`, `BecomeTutor.js`). On mobile CPUs, hydrating Framer Motion + `react-icons` + Zustand + React Query on initial load hurts INP and TBT.
   - `HomeHero.js:149-158` runs infinite ambient `motion.div` blur animations (`blur-3xl`) and `animate-ping` (`line 240`) / `animate-spin-slow` (`line 166`) directly in the LCP viewport.
3. **Font Loading & CLS:**
   - `Inter` and `Poppins` load via `next/font/google` (`layout.js:124-133`), which is good.
   - However, `HomeHero.js` uses `animate-pulse` and dynamic tab switching without fixed container min-heights, and raw `<img>` elements in `TestimonialsSection.js:65` and `services/[slug]/components/Hero.js:82` omit explicit `width`/`height` attributes (relying only on CSS classes), risking CLS if CSS loads late.
4. **Tap Targets & Mobile UX:**
   - `Footer.js` phone/email/links and `HomeHero.js` CTA buttons mostly use `min-h-[44px]` to `50px`, which is good, **except** `ServiceAreasWeServe.js:36` (`text-xs` link without padding), `BlogCard.js:82` (`Read` link), and `HomeHero.js:383` compact links have smaller touch targets (<44px height).
   - `MobileFloatingCta.js` sits fixed at the bottom on mobile — verify it does not obscure Footer legal links or WhatsApp buttons at bottom scroll.

---

## 5. Structured Data (JSON-LD) Audit

### Existing Issues Verified in Code & Live HTML
1. **Duplicate `EducationalOrganization` Nodes:** `layout.js:176` outputs `#organization` globally; `CourseJsonLd.js:9` outputs a second `#organization`; `courses/page.js:61` outputs a third; `locationSchema.js:10` creates a *separate* per-URL `#organization` (`${url}#organization`) with `"priceRange": "₹3,000 - ₹25,000"` (`line 31`, **unverified**) and `"name": "French Language Courses"` OfferCatalog (`line 99`) even on school tuition (`home-tuition-mohali`, `home-tuition-panchkula`) and tutor-job (`home-tutor-jobs-mohali`) pages!
2. **Non-WWW `@id` & URLs in `CourseJsonLd.js`:** Uses `NEXT_PUBLIC_SITE_URL` (`https://inquistivemindacademy.com`), conflicting with `layout.js` (`https://www.inquistivemindacademy.com`). Also `courseMode: ["online"]` conflicts with courses where `mode: "both"`.
3. **Wrong `serviceType` in `serviceSchema.js:46`:** Hardcodes `"French Language & Academic Coaching"` on ALL 14 services — including `online-maths-tutor`, `spoken-english-classes-chandigarh`, and all 4 `teacher` job pages.
4. **Incomplete `JobPosting` Schema on `become-a-tutor/page.js:125-138`:** Missing Google-required `datePosted`, `validThrough` (for ongoing/remote roles), and structured compensation/description; meanwhile the 5 dedicated tutor-jobs pages lack `JobPosting` (if real openings exist — requires client confirmation!). Note GSC `Search appearance.csv` shows `Job listing: 3 clicks, 71 impressions`.
5. **`FAQPage` Rich Results Note:** `FAQPage` is present on Home, `/find-tutor`, `/become-a-tutor`, `/courses`, `/courses/[slug]`, `/services/[slug]`, `/locations/[slug]`, and `/blogs/[slug]`. Keep `FAQPage` only where Q&As are visibly rendered on the page (for semantic/AI search parity), noting Google restricts FAQ rich results primarily to authoritative government/health sites.
6. **Zero `Review` / `AggregateRating` Schema:** Currently omitted (good — do NOT add until genuine verified reviews exist).

### Recommended JSON-LD Pattern (Example: Service-Area `EducationalOrganization` in `layout.js` only)
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://www.inquistivemindacademy.com/#organization",
      "name": "Inquisitive Mind Academy",
      "url": "https://www.inquistivemindacademy.com",
      "logo": "https://www.inquistivemindacademy.com/web-app-manifest-512x512.png",
      "description": "Inquisitive Mind Academy matches students with tutors for live online and home tuition in Chandigarh, Mohali, Panchkula, and Zirakpur across Maths, English, and French.",
      "telephone": "+91 98552 93752",
      "email": "inquisitivemindacademy@gmail.com",
      "areaServed": [
        { "@type": "City", "name": "Chandigarh" },
        { "@type": "City", "name": "Mohali" },
        { "@type": "City", "name": "Panchkula" },
        { "@type": "City", "name": "Zirakpur" },
        { "@type": "Country", "name": "India" }
      ],
      "sameAs": [
        "https://www.instagram.com/theinquisitivemindacademy",
        "https://wa.me/919855293752"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.inquistivemindacademy.com/#website",
      "url": "https://www.inquistivemindacademy.com",
      "name": "Inquisitive Mind Academy",
      "inLanguage": "en-IN",
      "publisher": { "@id": "https://www.inquistivemindacademy.com/#organization" }
    }
  ]
}
```
*(Only add `LocalBusiness` + `PostalAddress` if the client confirms a physical walk-in address; otherwise keep as a Service-Area `EducationalOrganization` with `areaServed`.)*

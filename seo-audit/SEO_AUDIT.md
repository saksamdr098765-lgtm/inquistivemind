# Complete SEO, Technical, Content, Local & Conversion Audit — Inquisitive Mind Academy

**Website Audited:** `https://www.inquistivemindacademy.com/`  
**Audit Date:** December 8, 2026  
**Scope:** Full source code inspection (`f:\inquistivemindacademy`), live production HTTP/HTML crawl (60 URLs + DNS/redirects), and Google Search Console export (`/seo-data/https___www.inquistivemindacademy.com_-Performance-on-Search-2026-12-08.zip`).  
**Phase Status:** **Phase 1 Complete (Read-Only). Zero website files were modified.**

---

## 1. Executive Summary

Inquisitive Mind Academy operates a Next.js `16.2.9` (App Router + Turbopack) tutoring and tutor-recruitment platform serving two distinct audiences:
1. **Students & Parents:** French courses (A1–C2, DELF, TEF Canada, TCF Canada), Spoken English/IELTS, and Class 1–12 school tuition (including new Online Maths pages for Class 6–12, Class 9–10, and Class 12) — delivered live online pan-India and via doorstep home tuition in the Chandigarh Tricity (Chandigarh, Mohali, Panchkula, Zirakpur).
2. **Prospective Tutors:** Tutor application (`/become-a-tutor`) and 5 tutor-jobs pages.

### Google Search Console Snapshot (Last 3 Months: `2026-09-06` to `2026-12-05`)
- **Total Clicks:** 141 | **Total Impressions:** 18,862 | **Sitewide CTR:** 0.75% | **Avg Position:** 8.68
- **Device Split:** Mobile 94 clicks / 11,817 imp (0.80% CTR, pos 8.04); Desktop 44 clicks / 6,882 imp (0.64% CTR, pos 9.77); Tablet 3 clicks / 163 imp (1.84% CTR, pos 7.3).
- **Geography Split:** India leads (86 clicks / 10,087 imp, 0.85% CTR, pos 7.78), followed by Canada (21 clicks / 2,788 imp, 0.75% CTR, pos 11.13 — driven by TEF/TCF Canada PR queries).
- **Missing Comparison Data:** `/seo-data/` contains only the "Last 3 months" export (`Filters.csv`: `Search type: Web`, `Date: Last 3 months`). **No previous-3-months comparison export exists**; exact exports needed are listed in `content-roadmap.md`.
- **Internal 90-Day Trend (`Chart.csv`):** Daily impressions grew from ~100–160/day in September to ~290–440/day in late November / early December 2026, while CTR declined from ~1.2% in September to ~0.5–1.0% as informational exam-guide impressions scaled without snippet optimization.

---

## 2. Top 10 Highest-Impact Problems

| Rank | Priority | Effort | Problem | Verified Evidence |
|---|---|---|---|---|
| 1 | **P0** | S | **Split Canonical Host (`www` vs non-`www`) & Broken Sitemap Host** | Live `sitemap.xml` and all 10 `/courses/[slug]` canonicals emit `https://inquistivemindacademy.com/...` (non-www, which 308-redirects to `www`), because production `NEXT_PUBLIC_SITE_URL` is non-www while `SITE_CONFIG.url` is `www`. Meanwhile `robots.txt` points to non-www `sitemap.xml` AND `public/sitemap-0.xml` serves a separate `www` sitemap. |
| 2 | **P0** | S | **`/login`, `/signup`, `/tutors/[id]`, `/forget-password` Indexing & Canonical Bugs** | `/login` has **368 GSC impressions (pos 8.01)** and `/signup` has 23 impressions because `robots.txt` blocks Googlebot (`Disallow: /login`, `/signup`), preventing Googlebot from reading their `noindex` meta tags. Worse, `/login`, `/signup`, `/forget-password`, `/tutors`, and `/tutors/[id]` all inherit `canonical: "https://www.inquistivemindacademy.com"` (pointing to `/`) and `/forget-password` + `/tutors/[id]` are `index, follow`. |
| 3 | **P0** | M | **Broken Legal Links (`/privacy-policy`, `/terms-of-service` -> 404) & Missing `/contact` (404)** | `Footer.js` (lines 298–312) links to `/privacy-policy` and `/terms-of-service`, both returning **404**. `/contact` also returns **404**. Minor/parent data is collected across `/find-tutor`, `/book-free-trial`, and `/signup` with no published Privacy Policy or Terms. |
| 4 | **P0** | M | **Unverified Guarantees, Metrics & Placeholder `isDummy` Course Pages Indexed** | Homepage and service/course pages contain unverified claims (`4-Stage Faculty Vetting`, `99` match score, `24h` match, `15 mins` reply, `0% Commission`, `Verified Student`, `IELTS 7.5`, `B1 -> C1 in 6 Months`, `Exam-Ready Score Guarantee Program`). All 10 `/courses/[slug]` pages are flagged `isDummy: true` in `src/app/data/courses.js:4` yet are `index, follow` and in the sitemap. |
| 5 | **P1** | S | **Hardcoded French Copy Injected onto Non-French Service & Location Pages** | `ServiceOnlineClasses.js:70-76` injects `"French Tutor Online & Live French Tuition Near Me for {service.title}"` onto **Online Maths Tutor**, **Class 10/12 Maths**, **Maths & Science**, and **Spoken English** pages, and `"Online French Teacher"` onto general tutor job pages. `ServiceCoursesWeOffer.js:25`, `LocationBriefOverview.js:9,35`, and `LocationCourses.js:21` similarly inject French-only headings/courses onto school home-tuition pages. |
| 6 | **P1** | S | **Severe CTR Collapse (0.34%–0.60%) on Top-10 Exam Blog Pages** | Top 4 blogs account for **14,611 of 18,862 sitewide impressions (77.5%)** at avg positions `6.98–9.70`, yet get only 64 clicks (0.44% CTR). Root causes: zero-click score-chart queries (`tcf score chart` pos 1.38, 104 imp, 0 clicks), weak/fee-locked titles, and missing `lastUpdated` freshness dates on 3 of the 4 blogs. |
| 7 | **P1** | S | **SSR SEO Defects on Core Conversion Pages (`/book-free-trial`, `/find-tutor`, `/about`)** | `/book-free-trial` is client-rendered (`BookFreeTrialClient`), returning **0 `<h1>` tags and 3 words** in initial SSR HTML. `/find-tutor` renders **2 `<h1>` tags** (`page.js:171` + `sr-only` in `StudentOnboarding.js:158`). `/about` H1 concatenates spans without spaces (`"Learn English,French & School SubjectsWith Expert Teachers"`). |
| 8 | **P1** | M | **Misspelled Domain (`inquistivemindacademy.com`) vs Brand Search Spelling (`inquisitive`)** | Over **95% of branded GSC queries** spell the brand `inquisitive` (`inquisitive mind` 184 imp, `inquisitive login` 127 imp, `inquisitive minds` 104 imp), while the domain is missing the second `i` (`inquistive`). `inquisitivemindacademy.com` does not resolve (DNS `fetch failed`), creating brand leakage and lost branded clicks. |
| 9 | **P1** | M | **Severe Keyword Cannibalization & Orphaned Service/Course Pages** | 12+ overlapping French pages compete across `/courses/*`, `/services/*`, and `/locations/*`. `french-classes-mohali` and `french-classes-zirakpur` share **55.3% 5-gram similarity** (doorway risk). Meanwhile, **all 3 Online Maths services, `/services`, `/locations`, and `/tutors` have 0 header/footer links**, and 7 of 10 course pages have 0 internal inbound links in code outside `/courses` hub. |
| 10 | **P2** | M | **Heavy Mobile Assets & Conversion Friction** | `homeContent.js` loads `/classroom.jpg` (2.98 MB) and `/faculty/jean.jpg` (4.36 MB in `public/`), 18 public components use raw `<img>` instead of `next/image`, `framer-motion` is bundled across 57 files, `/find-tutor` forces an 8-step gamified flow with sound effects before contact capture, and `LocationOtherServices.js` mixes tutor hiring ads into student location pages. |

---

## 3. Audit Matrix by Area

| Area | Status | Key Findings | Effort | Priority |
|---|---|---|---|---|
| **Technical SEO & Indexing** | Critical | Non-www sitemap + course canonicals (`308` mismatch); `robots.txt` blocks `/login` & `/signup` causing indexed login pages; dual sitemap system (`sitemap.js` vs `next-sitemap`); `/prices` uses `307` temp redirect; 3 GSC-indexed old blog slugs return `404`; query params (`?subject=`) lack `noindex`. | S–M | P0–P1 |
| **On-Page & Content** | Needs Work | French template leakage in `ServiceOnlineClasses.js`, `ServiceCoursesWeOffer.js`, `LocationBriefOverview.js`, `LocationCourses.js`; 2 `<h1>` on `/find-tutor`; 0 SSR `<h1>` on `/book-free-trial`; `isDummy: true` courses indexed; student & tutor intents mixed in `LocationOtherServices.js` & `ServiceOtherServices.js`. | M | P1 |
| **GSC & Keywords** | High Opportunity | 77.5% of impressions on 4 TEF/TCF/DELF blogs at pos 7–10 with <0.6% CTR; rising local/online Maths impressions (`online-maths-tutor`, `class-12`); strong `inquisitive login` brand demand hitting `/login` snippet. | M | P1–P2 |
| **Local SEO** | Needs Work | No confirmed physical address (Service-Area Business across Chandigarh/Mohali/Panchkula/Zirakpur); 55.3% similarity on Mohali/Zirakpur French pages; missing Zirakpur & Chandigarh school-tuition location/hub alignment; `locationSchema.js` hardcodes French OfferCatalog & unverified `priceRange` on non-French locations. | M | P1–P2 |
| **Trust & Claims** | High Risk | Unverified guarantees (`Score Guarantee`, `Rematch Guarantee`, `24h`, `15m`, `0% commission`), unverified `B1->C1` / `IELTS 7.5` video testimonials, `Verified Faculty` badges without a verification policy, missing `/privacy-policy`, `/terms-of-service`, `/contact`. | M | P0 |
| **Structured Data** | Moderate Errors | Duplicate `EducationalOrganization` across `layout.js` + `CourseJsonLd` + `courses/page.js` + `locationSchema.js`; `serviceSchema.js` hardcodes French `serviceType` on Maths/English/Jobs; `JobPosting` on `/become-a-tutor` missing `datePosted`; `CourseJsonLd` uses non-www URLs. | S–M | P1–P2 |
| **CRO & Mobile CWV** | Needs Work | 8-step `/find-tutor` quest friction; no visible fee range guide link on service/course pages; raw `<img>` on 18 components; 2.98 MB `/classroom.jpg` & 4.36 MB `/faculty/jean.jpg`; GA4 tracking exists (`src/lib/traking.js`) but lacks thank-you page & several CTA wrappers (`ServiceCTA`, `BookFreeTrial` WhatsApp links). | M | P2 |

---

## 4. Phase 1 Deliverables Index

1. `seo-audit/SEO_AUDIT.md` — Executive summary & prioritized overview (this file)
2. `seo-audit/technical-audit.md` — Complete technical SEO, robots/sitemap, canonicals, structured data, and mobile CWV audit with file paths & line numbers
3. `seo-audit/url-map.csv` — Full route inventory and URL-level action plan (`KEEP` / `UPDATE` / `MERGE` / `REDIRECT` / `NOINDEX`)
4. `seo-audit/blog-audit.csv` — Individual SEO audit for all 8 blogs + legacy 404 blog URLs
5. `seo-audit/query-plan.csv` — GSC query-to-page mapping grouped by intent and audience
6. `seo-audit/claims-audit.md` — Line-by-line trust, claims, testimonial, and policy audit
7. `seo-audit/local-seo-audit.md` — Tricity local SEO, doorway-risk analysis, GBP checklist, and local schema plan
8. `seo-audit/content-roadmap.md` — Separated 30/60/90-day content roadmap + required GSC comparison exports
9. `seo-audit/client-confirmation.md` — Complete list of items marked `NEEDS CLIENT CONFIRMATION`
10. `seo-audit/implementation-plan.md` — Ordered 10-batch Phase 2 execution plan (awaiting approval)

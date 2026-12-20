# Content Roadmap (30 / 60 / 90 Days) & Conversion Rate Optimization Plan

---

## 1. Missing Google Search Console Exports (Action Required)

`/seo-data/` currently contains only **one** 3-month snapshot (`2026-09-06` to `2026-12-05`, `Filters.csv: Date = Last 3 months`). **No previous-3-months comparison export exists.**

Please download from Google Search Console (`Search Results` -> `Date: Compare -> Compare last 3 months to previous period` or custom `2026-06-06–2026-09-05` vs `2026-09-06–2026-12-05`) and export:
1. `Queries.csv` (with Clicks, Impressions, CTR, Position for both periods + Differences)
2. `Pages.csv` (both periods + Differences)
3. `Countries.csv` (both periods)
4. `Devices.csv` (both periods)
5. `Search appearance.csv` (both periods)
6. **GSC Indexing Report CSVs** (`Pages` -> Not indexed reasons: `Blocked by robots.txt`, `Excluded by noindex`, `Duplicate without user-selected canonical`, `Alternate page with proper canonical tag`, `Not found (404)`)

---

## 2. Audience Separation Architecture

To stop tutor recruitment and student/parent content from diluting each other:
- **Track 1 — School Tuition & Parents:** `/services/home-tutor-chandigarh`, `/services/maths-science-tutor-chandigarh`, `/services/online-maths-tutor`, `/services/online-maths-tuition-class-10`, `/services/online-maths-tuition-class-12`, `/locations/home-tuition-mohali`, `/locations/home-tuition-panchkula`, parent guides (`home-tuition-fees-*`, `best-online-maths-tutor-*`).
- **Track 2 — Language & Exam Prep (Adults / PR / Study Abroad):** `/services/french-classes-chandigarh`, `/services/tcf-canada-coaching-chandigarh`, `/services/tef-canada-coaching-chandigarh`, `/services/delf-coaching-chandigarh`, `/services/spoken-english-classes-chandigarh`, `/locations/french-classes-*`, `/courses/*`, exam blogs (`what-is-tef-tcf-*`, `tcf-*`, `tef-*`, `delf-*`, `french-classes-fees-*`).
- **Track 3 — Tutor Recruitment (Educators):** `/become-a-tutor`, `/services/home-tutor-jobs-chandigarh`, `/services/online-tutor-jobs`, `/services/french-tutor-jobs-chandigarh`, `/services/online-french-tutor-jobs`, `/locations/home-tutor-jobs-mohali`, `/blogs/home-tutor-salary-in-chandigarh-how-much-can-you-earn`. **Must not link out to parent/student tuition sales pages in body grids, and student/location grids must not embed tutor-job cards.**

---

## 3. 30 / 60 / 90-Day Content & SEO Roadmap

*(No traffic or ranking guarantees; prioritized by existing GSC impressions and commercial intent.)*

### Days 1–30: Quick Wins (Technical Fixes, CTR Rescue & Template Cleanup)
- **Technical & Indexing (P0):** Fix `NEXT_PUBLIC_SITE_URL` (`www`), unify single dynamic `sitemap.xml` + `robots.txt` (unblock `/login` & `/signup` so `noindex` is processed; add `noindex` to `/forget-password`, `/tutors/[id]`, query params, and `isDummy` courses until verified). Add `301` redirects for the 3 GSC `404` blog slugs and `/prices` (`permanent: true`).
- **Snippet & CTR Rescue on Top 4 Blogs (14,611 GSC Impressions):**
  - Rewrite titles & meta descriptions on `what-is-tef-tcf-exam-comparison-scores-fees` (6,177 imp, 0.34% CTR), `delf-exam-guide-levels-fees-pattern-results` (4,058 imp, 0.44% CTR), `tcf-canada-exam-guide-registration-fees-score-chart` (2,831 imp, 0.60% CTR), and `tef-canada-exam-guide-registration-fees-score-chart` (1,545 imp, 0.52% CTR).
  - Add HTML comparison tables + CLB conversion tables (using `BlogTable.js`, which already exists in the codebase!) + `"Last verified"` dates against CCI Paris, FEI, IRCC, and Alliance Française official pages.
  - Add `"Next Step"` mid-article CTAs linking straight to `/services/tef-canada-coaching-chandigarh`, `/services/tcf-canada-coaching-chandigarh`, and `/services/delf-coaching-chandigarh` (currently `BlogCTA.js:93` ignores `cta.serviceLink` and hardcodes `/find-tutor`!).
- **Fix French Template Leakage:** Clean `ServiceOnlineClasses.js`, `ServiceCoursesWeOffer.js`, `LocationBriefOverview.js`, and `LocationCourses.js` so Online Maths, Spoken English, Home Tuition, and Tutor Job pages show relevant copy.
- **Trust & Policy Foundations:** Publish `/contact`, `/privacy-policy`, `/terms-of-service`, `/tutor-verification-policy`; remove/verify unsubstantiated claims on Home & Services.

### Days 31–60: Medium-Term Opportunities (Local Differentiation, School-Parent Funnel & Course Verification)
- **Separate Student & Tutor Interlinking:** Update `LocationOtherServices.js` & `ServiceOtherServices.js` to filter by audience (`student` vs `teacher`). Update `Navbar.js` / `Footer.js` so `/services`, `/locations`, `/tutors`, and the 3 Online Maths pages are discoverable within 1–2 clicks.
- **De-duplicate Location Pages (Doorway Risk Fix):** Rewrite `french-classes-mohali`, `french-classes-zirakpur`, and `delf-classes-mohali` (or 301 merge `delf-classes-mohali` -> `french-classes-mohali` / `delf-coaching-chandigarh` if thin) with genuinely distinct local details; enrich `home-tuition-mohali` and `home-tuition-panchkula` with board-specific & sector-specific info.
- **Replace `isDummy: true` Course Data:** Confirm real syllabus/batch/fee structure with client across `courses.js`, then either un-dummy verified courses or consolidate overlapping French pages (`french-language-program` vs `french-classes-chandigarh` vs A1–C2).
- **New Parent-Intent & Exam Content (Only After Existing Page Optimization):**
  1. **Parent Guide:** *"How to Choose a Safe Home Tutor in Chandigarh, Mohali & Panchkula (Checklist)"* (targets parent safety/trust intent, feeds `/services/home-tutor-chandigarh` & `/tutor-verification-policy`).
  2. **Exam Guide (if AF Chandigarh/India booking queries grow):** *"DELF & TEF Canada Exam Dates & Centres in Chandigarh / Delhi NCR (Verified Guide)"* (targets `tef chandigarh`, `tcf exam dates in india 2026`, `alliance francaise chandigarh`).
  3. **School Parent Guide:** *"CBSE Class 10 Maths Standard vs Basic: How Parents & Students Should Decide"* (supports `online-maths-tuition-class-10`).

### Days 61–90: Long-Term Expansion & Competitive Keywords
- **Confirmed Program Expansion (Conditional on Client Confirmation):**
  - Dedicated `/services/ielts-coaching-chandigarh` (only if active IELTS faculty exist — currently promoted on Home & About with no page, while `toefl coaching in mohali` / `ielts` queries have no target).
  - Dedicated `/services/online-maths-tuition-class-11` or `/locations/home-tuition-zirakpur` (only if GSC impressions & tutor supply confirm demand).
  - Subject-specific school pages (e.g., `Class 12 Physics & Chemistry` or `Class 6–8 Foundation Maths`) if `maths-science-tutor-chandigarh` gains traction.
- **Digital PR & Local Citations:** Build verified local directory citations, school-calendar revision guides (Pre-Boards / CBSE / ICSE), and genuine post-demo student/parent Google Reviews.

---

## 4. Conversion Rate Optimization (CRO) Audit by Persona

### Persona A: Parent Looking for a School Tutor (Class 1–12, Home or Online Maths)
- **Friction & Leaks Found:**
  1. **Homepage split (`I Want to Learn` / `I Want to Teach`) + `"CURIOSITY CONNECTS"`:** Parents scanning for *"Class 10 Maths home tutor in Mohali"* immediately see tutor-earnings UI tabs (`HomeHero.js:171-197`) and illustrative French/Math avatars (`₹750/hr`, `99%` match).
  2. **8-Step Gamified Quest (`/find-tutor`):** `StudentOnboarding.js` uses 8 steps (`0–7`), sound effects (`soundEffects.js`), Fox avatars, and XP popups (`showXpGain`) before collecting phone/email — high drop-off risk for busy parents expecting a simple 3-field callback form (like `/book-free-trial` or `/about`'s `BookingForm.js`).
  3. **No Clear Pricing Range Upfront:** Course prices are commented out (`courses.js`), `SchedulePricing.js` shows a generic fallback, and `/services/online-maths-tutor` sends users off to a Chandigarh home-tuition blog (`home-tuition-fees-in-chandigarh-cost-guide`).
  4. **Missing Child-Safety / Verification Details:** No tutor verification or parent safety page exists before asking for a child's home address/sector.
- **Recommended Improvements:**
  - Keep `/book-free-trial` as a fast 1-screen form (Name, Class/Subject, Mode Online/Home, City/Sector, Phone/WhatsApp) and add it as an alternative `"Quick 30-Sec Callback"` on `/find-tutor` and service pages.
  - Surface a clear `"How Fees Work"` summary box (per-session / monthly factors + link to `/fees`) before the CTA.
  - Display verified trust bullets (profile check, trial class before monthly payment, parent support number `+91 98552 93752`) right next to every form.

### Persona B: Adult Learning French for Canada PR (TEF/TCF) or IELTS
- **Friction & Leaks Found:**
  1. **`BlogCTA.js:93` Ignores `cta.serviceLink`!** Every blog defines a tailored `serviceLink` (e.g., `/services/tef-canada-coaching-chandigarh`, `/services/online-maths-tutor`), **yet `BlogCTA.js:93` hardcodes `<Link href="/find-tutor">` and ignores `targetHref` (`line 27`)!** High-intent Canada PR readers clicking from TEF/TCF blogs never land on the dedicated TEF/TCF coaching page.
  2. **`BlogSideBar.js:76` Links to `/courses` (dummy pages) with generic French copy** even on Maths and Home Tuition blogs.
  3. **High-impression blogs lack inline mid-article diagnostic/mock-test CTAs** (only one bottom `BlogCTA` after 2,200+ words).

### Persona C: Prospective Tutor
- **Friction & Leaks Found:**
  1. **`BecomeTutor.js` mixes password creation (`form.password`, line 54) into a 7+ step gamified quest**, creating confusion between a job application and account signup.
  2. **Payout inconsistency:** Homepage promises `"0% commission first 10 lessons"` and `"guaranteed weekly payouts"`, whereas `services/online-tutor-jobs` says `"discussed during onboarding"`.
  3. **Tutor links pollute student pages:** `Footer.js` & `LocationOtherServices.js` place tutor job links inside student funnels.

### Analytics & Conversion Tracking Audit (`src/lib/traking.js` & `src/lib/analytics.js`)
- GA4 (`G-PBKT65W5NE`) is loaded via `@next/third-parties` (`layout.js:208`).
- `TrackedLink` / `TrackedButton` and `traking.js` define `whatsapp_click`, `phone_call`, `book_demo`, `form_submit`, `course_click`, `search`, `filter_select`.
- **Gaps Found:**
  1. **Raw `<a>` WhatsApp/tel links bypass tracking** on `Footer.js:104`, `ServiceCTA.js:49`, `ServicePricing.js:59,69`, `BlogCTA.js:81`, `BookFreeTrialClient.js:251,261`, `CourseJsonLd`/course `SchedulePricing.js:104`, `BookingModal.jsx:60`, `TutorSheet.jsx:48`.
  2. **No dedicated `/thank-you` pages** (e.g., `/thank-you/trial` vs `/thank-you/tutor-application`) for clean GA4/Google Ads conversion attribution.
  3. **`BookingForm.js:110` (`About` page) fires `trackPhoneClick(phone)` on a `<button>` that doesn't actually open `tel:+919855293752`!** (It's a dead click on mobile — same in `Footer.js:245`, where the phone button fires `trackPhoneClick` instead of being an `<a href="tel:+919855293752">`!)

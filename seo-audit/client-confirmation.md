# Items Requiring Client Confirmation (`NEEDS CLIENT CONFIRMATION`)

Before Phase 2 edits any copy, fees, policies, credentials, or schema, please confirm each item below:

---

## 1. Business Entity, Domain & Local Setup
1. **Correctly Spelled Domain (`inquisitivemindacademy.com`):** Do you own `inquisitivemindacademy.com`? If not, can you register it and 301-redirect it to `https://www.inquistivemindacademy.com/` (or migrate)? Over 95% of brand searches in GSC spell it `inquisitive`.
2. **Preferred Canonical Host (`www` vs non-`www`):** Confirm `https://www.inquistivemindacademy.com` is the permanent primary host so Vercel env `NEXT_PUBLIC_SITE_URL` and `sitemap.xml` match it.
3. **Physical Office vs Service-Area Business (SAB):** Confirm there is **no** walk-in office/classroom and that you operate strictly as a Service-Area Business (online + home visits). If there *is* an office, share the exact verified address.
4. **Google Business Profile (GBP):** Do you already have a GBP listing? If yes, share its exact name, primary category, URL, and whether address is hidden.
5. **Operating Hours:** Confirm official support hours (`Footer.js` says `Mon–Sat, 9:00 AM – 8:00 PM`; `locations.js` says `09:00 AM – 07:00 PM` + batches `07:00 AM – 10:00 PM IST`).
6. **Legal Entity & Founder Bio for `/about`, `/privacy-policy`, `/terms-of-service`:** Confirm legal business/proprietor name, whether Sakshi Goel is the founder/lead faculty to feature on `/about`, and data retention/contact terms for minors' enquiries.

---

## 2. Services, Programs & Geographical Coverage
7. **Active Languages & Subjects (`RESOLVED IN BATCH 4`):** Unconfirmed German (`Goethe`), Spanish (`DELE`), and Italian (`CILS`) promotional claims removed from indexable homepage, `/find-tutor`, and `/become-a-tutor` flows (`Batch 4`). Tell us later only if you want to launch them with verified faculty.
8. **Active Course Catalog (`courses.js` `isDummy: true`) — `OPTION B APPLIED IN BATCH 4`:** Client confirmed Option B (`2026-12-19`). All `/courses` & `/courses/*` pages set `noindex` (while returning `200`), removed from `sitemap.xml`, `Navbar`, `Footer`, and promo cards. Confirm later if real course data will replace them or keep permanently deprecated.
9. **Home Tuition Service Areas:** Confirm whether doorstep home tutors actively cover **Zirakpur**, **Kharar**, **New Chandigarh**, and **Pinjore/Kalka** in addition to Chandigarh, Mohali, and Panchkula.
10. **Vedic Maths / Class 11 / Other Subjects:** Confirm whether you want dedicated pages later or only Class 6–12 / 9–10 / 12 Maths for now.

---

## 3. Claims, Guarantees, SLAs & Policies (`BATCH 4 STATUS UPDATED`)
11. **Tutor Vetting Process (Needed for Batch 8 `/tutor-verification-policy`):** All `"4-Stage Faculty Vetting"` / `"100% Vetted"` claims were removed in Batch 4. Confirm the exact steps performed before onboarding a tutor (ID check, degree check, demo class, background check for home tutors?) before Batch 8 publishes `/tutor-verification-policy`.
12. **Tutor Match & Support SLAs (`REMOVED IN BATCH 4`):** All `15 mins`, `2 hours`, `24h`, and `48h` SLAs removed per client instruction (`NONE` confirmed). Confirm actual response-time expectations before Batch 8/10.
13. **Free Trial Policy (Needed for Batch 8 Legal Pages):** Batch 4 standardized copy to `"Trial Class First"` / `"No Payment Required Upfront"`. Before publishing `/terms-of-service`, confirm whether the first trial is always **100% free** across all subjects (including Class 10/12 home & online Maths) and its duration.
14. **Tutor Rematch & Refund Policy (Needed for Batch 8 Legal Pages):** `"100% Satisfaction"` / `"Rematch Guarantee"` removed in Batch 4. Before publishing `/terms-of-service`, confirm exact rematch/refund eligibility rules, billing cadence, and missed-class rescheduling terms.
15. **Exam Score Claims (`REMOVED IN BATCH 4`):** `"Exam-Ready Score Guarantee Program"` and `"95%+ Boards"` removed across site and blogs.
16. **Tutor Payouts & Commission (`REMOVED IN BATCH 4`):** `"0% commission"`, `"weekly direct deposits"`, and `"₹400–₹1,200/hr"` removed across site and blogs. Confirm whether tutors are independent contractors or staff before Batch 8 legal publication.

---

## 4. Testimonials, Tutor Profiles & Official Exam Facts (`BATCH 4 STATUS UPDATED`)
17. **Video Testimonials (`HIDDEN IN BATCH 4`):** Hidden on `/` and blog/course components because client confirmed `NONE` had verified consent/results (`Mansi Sharma` / `anjali.mp4`, etc.). Provide signed consent + scorecards if you want them restored later.
18. **Public Tutor Directory (`/tutors` & `src/data/tutors.js`):** Confirmed `/tutors` and `/tutors/[id]` remain `noindex` and `src/data/tutors.js` renders on **zero** indexable pages. Confirm later if live backend profiles with consent should replace `TUTORS_DATA`.
19. **Official Exam Fees (Unverifiable Nationwide TEF/TCF Rates):** DELF 2026 rates aligned to AF Delhi/Lucknow (`₹11,210` / `₹13,263` / `₹14,549`) with `"Checked against official sources on 11 December 2026"`. Nationwide uniform TEF/TCF India exam fees remain marked `UNVERIFIABLE` (centres have recently listed ~₹26,000 but vary by centre/GST), so blogs now instruct candidates to verify current fees with their test centre.

---

## 5. Additional Batch 4 & Batch 5 Items for Legal & Business Confirmation (Before Batches 6–8)
20. **LinkedIn URL (`RESOLVED IN BATCH 4`):** Broken `404` URL removed from `siteConfig.js`; confirm if a live company page is ever created later.
21. **Legal Entity, Address, Grievance Officer & DPDP Minor Consent (`FOOTER LINKS TEMPORARILY REMOVED IN BATCH 5`):** `/privacy-policy` and `/terms-of-service` links returned `404` and were removed from `Footer.js` in Batch 5 (no other files linked to them). **Restore both footer links once Batch 8 publishes lawyer-reviewed routes.** Before publishing, review the `NEEDS CLIENT CONFIRMATION` placeholders in `seo-audit/legal-drafts/privacy-policy.md` and `seo-audit/legal-drafts/terms-of-service.md` (legal business name, jurisdiction, Service-Area Business vs correspondence address, Grievance Officer contact, backend data retention periods, payment methods, and parent/guardian consent flow for Class 1–12 enquiries) with a qualified lawyer.
22. **Unconfirmed `4.9/5` Ratings Removed:** Confirmed no verified rating source exists; removed fabricated `4.9/5` pills on `/services`.
23. **`courses/[slug]/opengraph-image.js` OG Badge (`"✓ Certified Mentors"`):** Left on `noindex` `/courses/*` routes under Option B; update if `/courses/*` are ever restored.
24. **Free Trial / Free Demo Confirmation (`UNCONFIRMED IN BATCH 5`):** Client did not select `YES` (`NOT SURE` / unconfirmed), so existing `"free trial"` / `"free demo"` wording was left untouched across CTA/page copy and documented in full for client review. Confirm whether the first trial/demo class is genuinely free (and conditions, e.g., duration/subjects) before Batch 8/10.
25. **`LocalBusiness` Schema & `JobPosting` Requirements (Batch 5):** No confirmed street address exists, so `LocalBusiness` JSON-LD was **not** added (`EducationalOrganization` Service-Area Business schema is used instead). To add `LocalBusiness` later, confirm a real physical street address, postal code, and GBP listing URL. Incomplete `JobPosting` schema on `/become-a-tutor` was removed because it lacked verified `datePosted`, `validThrough`, salary/rate ranges, and active dated role specs; supply those before restoring `JobPosting`.
26. **DELF 2027 & Centre Fee Verification (`BATCH 5–6`):** Updated exam blogs with sourced `"Fees by centre"` tables only from opened official Alliance Française India URLs (`chandigarh.afindia.org`, `lucknow.afindia.org`, `hyderabad.afindia.org`, `afdelhi.org` — see `seo-audit/fee-sources.md`). Batch 6 labeled all DELF rates explicitly as `"2027 national rates, published 10 December 2026"` with zero unlabelled 2026 figures; AF Delhi / Chandigarh / Bombay / Pune / Bangalore / Ahmedabad PDFs/portals without HTML fee text stay `UNVERIFIED` and excluded. Confirm whether the coaching team checks fee notices quarterly.
27. **GA4 Admin Configuration & Free Trial Wording (`BATCH 6`):** Batch 6 wired `generate_lead`, `whatsapp_click`, `phone_call_click`, `form_start`, `form_step`, `book_demo`, and deduplicated `RouteTracker` (`seo/batch-6-tracking-conversion`), and consolidated the mobile bar with `"Book trial class"` because free trial remained unconfirmed. Complete the GA4 Admin setup in `seo-audit/ga4-setup.md` (mark Key Events, add Custom Dimensions, and uncheck Enhanced Measurement -> "Page changes based on browser history events" so `RouteTracker` SPA `page_view`s aren't double-counted). Confirm whether the trial/demo class is genuinely free before Batch 8/10.
28. **Owner Content Questionnaire, Unused Media & Hero Animation Tradeoff (`BATCH 7`):** Answer `seo-audit/client-content-questionnaire.md` (prioritizing Sections 1, 2, 5, 6, 8, and 9) before Batch 8 writes `/about`, `/tutor-verification-policy`, `/privacy-policy`, `/terms-of-service`, or non-templated location/course content. Also confirm: (a) live GA4 DebugView test result on `/` -> `/contact` (`ONE` vs `TWO page_view`s), (b) whether the unused `public/students/*.mp4` videos (`36.6 MB`) can be deleted if no consent exists, and (c) whether reducing above-the-fold `framer-motion` effects in `HomeHero.js` is approved to further lower homepage JS/TBT.

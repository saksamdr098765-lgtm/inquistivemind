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
7. **Active Languages & Subjects:** Homepage & About currently promote **IELTS**, **Goethe German**, **Spanish (DELE)**, and **Italian (CILS)**. Do you actively have verified tutors for German, Spanish, Italian, and IELTS? If not, should they be removed?
8. **Active Course Catalog (`courses.js` `isDummy: true`):** Confirm real durations, hours/week, batch sizes (6–8 vs 6–10), and fee ranges (or `"Contact for fees"`) for all 10 courses so dummy placeholders can be replaced or merged.
9. **Home Tuition Service Areas:** Confirm whether doorstep home tutors actively cover **Zirakpur**, **Kharar**, **New Chandigarh**, and **Pinjore/Kalka** in addition to Chandigarh, Mohali, and Panchkula.
10. **Vedic Maths / Class 11 / Other Subjects:** Confirm whether you want dedicated pages later or only Class 6–12 / 9–10 / 12 Maths for now.

---

## 3. Claims, Guarantees, SLAs & Policies
11. **Tutor Vetting Process:** Confirm the exact steps performed before onboarding a tutor (e.g., ID check, degree check, demo class, police/background check for home tutors?) so we can replace `"4-Stage Faculty Vetting"` / `"100% Vetted Faculty"` with factual copy on `/tutor-verification-policy`.
12. **Tutor Match & Support SLAs:** Confirm whether `"24h Tutor Match"`, `"48h Screening"`, and `"Replies within 15 mins"` are true operational SLAs or should be softened.
13. **Free Trial Policy:** Confirm whether the first trial/demo class is **100% free** for **all** subjects (including Class 10/12 home & online Maths) and what its duration is (e.g., 30 mins vs full lesson).
14. **Tutor Rematch Guarantee & Refund Policy:** Confirm exact terms (free rematch within X lessons/days? refund rules if no match found?).
15. **Exam Score Claims:** Confirm removal of `"Exam-Ready Score Guarantee Program"` (in `services.js` & `blogs.js`) and `"95%+ Boards"` claims in favor of non-guarantee wording.
16. **Tutor Payouts & Commission:** Confirm whether `"0% commission on first 10 lessons"` and `"weekly direct deposits"` are actually true, or whether payouts are monthly/per-session as stated in `services.js`. Also confirm if `"₹400–₹1,200/hr"` reflects current French tutor earnings.

---

## 4. Testimonials, Tutor Profiles & Official Exam Facts
17. **Video Testimonials (`homeContent.js:324-358`):** Confirm student names vs filenames (`Mansi Sharma` -> `anjali.mp4`, `Ishika` -> `rahul.mp4`, `Ishita Dutt Sharma` -> `sofia.mp4`), whether the claimed results (`B1 -> C1 in 6 Months`, `IELTS 7.5`, `CLB 7`) are documented, and whether written consent exists to display them.
18. **Public Tutor Directory (`/tutors` & `src/data/tutors.js`):** Confirm whether the fallback tutors in `tutors.js` and live backend `/tutors` profiles are real, active, consenting tutors with verified hourly rates (`₹600–₹750/hr`) and credentials.
19. **Official Exam Fees (Last Verified Date):** Confirm current 2026 official exam fees directly with:
    - **Alliance Française India** for DELF/DALF (`₹11,210` A1/A2, `₹13,265` vs `₹13,263` B1/B2, `₹14,553` vs `₹14,549` C1/C2 — see `seo-audit/exam-facts-verification.md`).
    - **Alliance Française / CCIP / FEI centres in India** for TEF Canada and TCF Canada (`~₹26,000` currently stated — verify exact centre-by-centre range & date).

---

## 5. New Items Flagged in Batch 3 (`NEEDS CLIENT CONFIRMATION`)
20. **No Non-Dummy Courses (`courses.js`):** All 10 `/courses/*` entries are currently marked `isDummy: true`. Confirm whether to replace their copy with real course details, convert them into service pages, or hide/remove them from `Footer.js`, `Hero.js`, `LocationCourses`, `RelatedCourses`, `/courses`, and `sitemap.xml` (meanwhile `ServiceCoursesWeOffer` stays hidden on all 14 services, including the 4 French services).
21. **LinkedIn URL (`siteConfig.js:74`):** `https://www.linkedin.com/company/inquisitivemindacademy` returns HTTP `404`. Confirm whether an active company LinkedIn URL exists or if this should be removed.
22. **Booking Confirmation SLA (`BookFreeTrialClient.js:93`):** The post-submit confirmation message states `"will contact you via WhatsApp ... within 2 hours"`. Confirm whether this response-time SLA is accurate.
23. **Exam Blog Body Factual Fixes (`seo-audit/exam-facts-verification.md`):** Approve editing `blogs.js` in the blog batch to fix TCF/TEF CLB 4–9 multi-skill tables, TCF duration (`2h 47m` vs `2h 42m`), progressive difficulty vs `"adaptive"` phrasing, removing `"Score Guarantee"`, and adding `"check current fee with your centre"` + `"Last verified"` dates.

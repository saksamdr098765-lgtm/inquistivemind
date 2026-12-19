# DRAFT Privacy Policy — Inquisitive Mind Academy

> **IMPORTANT LEGAL NOTICE (DO NOT PUBLISH AS-IS):**  
> This document is an internal **DRAFT ONLY** prepared from a source-code inspection of data collection and third-party scripts in the Inquisitive Mind Academy web application. It is **not legal advice** and **must be reviewed and finalized by a qualified lawyer** (including compliance with India's Digital Personal Data Protection Act, 2023 and applicable rules) before creating a public `/privacy-policy` route.

**Effective Date:** `[NEEDS CLIENT CONFIRMATION]`  
**Last Updated:** `[NEEDS CLIENT CONFIRMATION]`  
**Legal Entity / Proprietor Name:** `[NEEDS CLIENT CONFIRMATION — currently listed on site as "Inquisitive Mind Academy"]`  
**Website:** `https://www.inquistivemindacademy.com`  
**Registered / Correspondence Address:** `[NEEDS CLIENT CONFIRMATION — confirm Service-Area Business disclosure or correspondence address]`  
**Support Contact:** `+91 98552 93752` | `inquisitivemindacademy@gmail.com` (Mon–Sat, 9:00 AM – 8:00 PM)  
**Grievance Officer / Privacy Contact:** `[NEEDS CLIENT CONFIRMATION — name, designation, email, response SLA]`

---

## 1. Personal Data We Collect (Observed in Application Code)

Based on the forms and authentication flows currently implemented on the website, Inquisitive Mind Academy collects the following personal information when you submit a form or create an account:

### A. Student & Parent Enquiry / Trial Forms
1. **`/find-tutor` (`StudentOnboarding` -> `POST /leads/students/save`):**
   - Full name, email address, and phone number.
   - Learning preferences: goal (Languages or Academics), target subject or language, proficiency/class level (including school classes Class 1–12), preferred days (`Mon–Sun`), preferred time slots, and preferred tutoring mode (Live Online or Home Tutoring), plus selected companion avatar.
2. **`/book-free-trial` (`BookFreeTrialClient` -> WhatsApp redirect):**
   - Full name, WhatsApp mobile number, selected program/subject, current level, and preferred timing. Submitting opens a pre-filled WhatsApp message to `+91 98552 93752`.
3. **`/about` Demo Request Form (`BookingForm` -> WhatsApp redirect):**
   - Full name, phone number, and selected course category. Submitting opens a pre-filled WhatsApp message to `+91 98552 93752`.
4. **`/tutors` Booking Modal (`BookingModal` -> WhatsApp follow-up):**
   - Student name, mobile number, grade level (e.g., Class 10), and optional learning goal.

### B. Tutor Applications (`/become-a-tutor` -> `POST /leads/teacher/save`)
- Full name, email address, phone number, city, account password, subject expertise, teaching experience, preferred student levels, teaching mode (online/home), available days and time slots, educational qualifications, and selected profile avatar.

### C. Account Registration & Portal Login (`/signup` & `/login`)
- **All Users:** Name, email address (with email OTP verification), password, and account role (`student` or `teacher`).
- **Teacher Accounts (additional fields on `/signup`):** Subject, custom subject, teaching mode, experience, qualification, student level, phone number, city, availability days/time slots, and short bio.
- **Session Handling:** Authenticated requests use `withCredentials: true` (HTTP cookies for session/refresh tokens via `/auth/refresh-token`) and in-memory access tokens (`useAuthStore`).

### D. Analytics & Technical Data (Third-Party Scripts)
- **Google Analytics (`@next/third-parties/google`, `NEXT_PUBLIC_GA_ID`):** Collects pageview URLs (`page_path`) and interaction events (`whatsapp_click`, `phone_call`, `book_demo`, `social_click`, `course_click`, `search`, `form_submit`, `filter_select`) when configured.
- **UI Preferences:** Client-side UI sound mute state in browser `localStorage` (not personally identifiable).
- **Fonts:** Google Fonts (`Inter`, `Poppins`) loaded via `next/font/google`.

---

## 2. How We Use Personal Data

We use the data collected above strictly to:
- Match students and parents with suitable tutors based on subject, class/board, level, location/mode, and preferred timings.
- Coordinate trial classes, ongoing lessons, and schedule communication via phone, WhatsApp, or email.
- Review tutor applications, verify onboarding details (`[NEEDS CLIENT CONFIRMATION on exact checks performed]`), and manage student/teacher/admin portal access.
- Measure website usage and enquiry button interactions through Google Analytics.

---

## 3. Data Regarding Children & Minors (School Tuition Class 1–12)

Because Inquisitive Mind Academy offers school tutoring for **Class 1 to Class 12**, enquiries submitted through `/find-tutor`, `/book-free-trial`, `/about`, or WhatsApp may relate to students under 18 years of age.
- `[NEEDS CLIENT CONFIRMATION]`: Require that bookings and enquiries for students under 18 be submitted and consented to by a parent or lawful guardian, and document how verifiable parental consent is obtained prior to onboarding or home tutoring visits.
- `[NEEDS CLIENT CONFIRMATION]`: State internal retention limits and safeguards for minors' contact details and home-visit addresses.

---

## 4. Third-Party Sharing & Service Providers

- **Messaging & Coordination:** Enquiries submitted via WhatsApp buttons/forms initiate direct conversations on **WhatsApp** (`wa.me/919855293752`), subject to WhatsApp's own privacy terms.
- **Matched Tutors:** Relevant student learning details (subject, level, timings, and for Tricity home tutoring, area/address needed for visits) are shared with matched tutors strictly to conduct classes. `[NEEDS CLIENT CONFIRMATION on exact tutor confidentiality obligations]`.
- **Analytics & Infrastructure:** Website hosting, backend API storage (`NEXT_PUBLIC_API` server), and Google Analytics (`[NEEDS CLIENT CONFIRMATION on hosting provider, backend database location, and backup/retention duration]`).
- **Payments:** No third-party online card/UPI payment gateway SDK is currently embedded in the public frontend forms; `[NEEDS CLIENT CONFIRMATION on payment methods used (e.g., UPI/bank transfer/Razorpay) and billing data handling]`.

---

## 5. Data Retention, Security & Your Rights

- **Retention:** `[NEEDS CLIENT CONFIRMATION — specify how long enquiry leads, inactive accounts, and tutor applications are retained and when they are deleted upon request]`.
- **Security:** `[NEEDS CLIENT CONFIRMATION — describe backend encryption, access controls, and password hashing]`.
- **User Rights:** You may request access to, correction of, or deletion of your personal data (or withdraw consent) by emailing `inquisitivemindacademy@gmail.com` or calling `+91 98552 93752` (`[NEEDS CLIENT CONFIRMATION on Grievance Officer details and turnaround SLA]`).

---

## 6. Checklist Before Publishing (`/privacy-policy`)
- [ ] Legal review by a qualified Indian lawyer (DPDP Act 2023 compliance, especially for minors' data).
- [ ] Confirm Legal Entity / Proprietor Name & Jurisdiction.
- [ ] Confirm Address / Service-Area Business wording.
- [ ] Confirm Grievance Officer name & email.
- [ ] Confirm Data Retention periods & Hosting/Backend regions.
- [ ] Confirm Payment collection channels.

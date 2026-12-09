import { CANONICAL_SITE_URL, getSiteUrl } from "@/lib/siteUrl";

const SITE_CONFIG = {
  /* -------------------------------------------------------------------------- */
  /*                                Basic Details                               */
  /* -------------------------------------------------------------------------- */

  name: "Inquisitive Mind Academy",
  shortName: "IMA",
  legalName: "Inquisitive Mind Academy",

  tagline: "Live Online & Home Tutoring in Chandigarh — Maths, English, French & More",
  description:
    "Inquisitive Mind Academy matches students with tutors for live online and home tuition in Chandigarh, Mohali and Panchkula. Maths, English and French.",

  keywords: [
    "Inquisitive Mind Academy",
    "Home Tutor in Chandigarh",
    "Home Tuition in Mohali",
    "Home Tuition in Panchkula",
    "Online Maths Tutor",
    "Spoken English Classes Chandigarh",
    "French Classes Chandigarh",
    "DELF Preparation Coaching",
    "TEF Canada Prep",
  ],

  /* -------------------------------------------------------------------------- */
  /*                                  Website                                   */
  /* -------------------------------------------------------------------------- */

  url: getSiteUrl(),
  domain: "inquistivemindacademy.com",

  language: "en-IN",
  locale: "en_IN",
  country: "India",

  /* -------------------------------------------------------------------------- */
  /*                                   Images                                   */
  /* -------------------------------------------------------------------------- */

  logo: "/web-app-manifest-512x512.png",
  favicon: "/favicon.ico",
  ogImage: "/web-app-manifest-512x512.png",

  /* -------------------------------------------------------------------------- */
  /*                                  Contact                                   */
  /* -------------------------------------------------------------------------- */

  phone: "+91 98552 93752",
  whatsapp: "919855293752",
  landLine: "+91 98552 93752",
  email: "inquisitivemindacademy@gmail.com",
  bookingPhone: "+91 98552 93752",

  /* -------------------------------------------------------------------------- */
  /*                               Service Areas                                */
  /* -------------------------------------------------------------------------- */

  serviceAreas: [
    "Chandigarh",
    "Mohali",
    "Panchkula",
    "Zirakpur",
    "Online across India",
  ],

  socialLinks: {
    // facebook: "https://www.facebook.com/inquisitivemindacademy",
    instagram:
      "https://www.instagram.com/theinquisitivemindacademy?igsh=MWFrY2owbmJnMTJwdA==",
    // youtube: "https://www.youtube.com/@inquisitivemindacademy",
    // linkedin: "https://www.linkedin.com/company/inquisitivemindacademy",
    whatsapp: "https://wa.me/919855293752"
  },
};

export default SITE_CONFIG;
export { SITE_CONFIG };
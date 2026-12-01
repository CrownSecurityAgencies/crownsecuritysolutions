// Settings for lead capture and ad tracking.
// A feature stays switched off while its value is empty.

// WhatsApp number in international format, digits only (e.g. "919876543210").
export const WHATSAPP_NUMBER = "";
export const WHATSAPP_MESSAGE = "Hi, I'd like to discuss security for my site";

// LinkedIn Insight Tag partner ID (from LinkedIn Campaign Manager).
export const LINKEDIN_PARTNER_ID = "";

// Meta Pixel ID (from Meta Business Manager).
export const META_PIXEL_ID = "";

export const LEAD_CITIES = ["Mumbai", "Thane", "Navi Mumbai", "Pune", "Other"];
export const LEAD_SITE_TYPES = [
  "Corporate office",
  "Industrial / Factory",
  "Warehouse / Logistics",
  "Residential society",
  "Other",
];
export const LEAD_GUARD_COUNTS = ["1–5", "6–15", "16–50", "50+"];
export const LEAD_TIMELINES = ["Immediately", "1–3 months", "Just exploring"];

// Set in sessionStorage by a successful form submit; the thank-you page reads it
// once so conversions are only counted for real submissions.
export const LEAD_SUBMITTED_KEY = "crown_lead_submitted";

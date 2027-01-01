// Settings for lead capture and ad tracking.
// A feature stays switched off while its value is empty.

// WhatsApp number in international format, digits only (e.g. "919876543210").
export const WHATSAPP_NUMBER = "918108107824";
export const WHATSAPP_MESSAGE = "Hi, I'd like to discuss security for my site";

// LinkedIn Insight Tag partner ID (from LinkedIn Campaign Manager).
export const LINKEDIN_PARTNER_ID = "11435001";

// Meta Pixel ID (from Meta Business Manager).
export const META_PIXEL_ID = "1881420396324151";

export const LEAD_CITIES = ["Mumbai", "Thane", "Navi Mumbai", "Pune", "Other"];
export const LEAD_SITE_TYPES = [
  "Corporate office",
  "Industrial / Factory",
  "Warehouse / Logistics",
  "Residential society",
  "Other",
];
export const LEAD_GUARD_COUNTS = ["Not sure yet", "1–6", "7–15", "16–50", "50+"];
export const LEAD_TIMELINES = ["Immediately", "1–3 months", "Just exploring"];

// "Site type" option for job seekers: sends them to Careers and never creates a lead row.
export const JOB_SEEKER_OPTION = "Applying for a job at Crown";

// Google Sheet "Crown – Leads" (tab "Leads"). The website's service account needs Editor access.
// LEADS_SHEET_ID in the server environment overrides this.
export const LEADS_SHEET_ID = "1OH-YkaySJODCmEaf7Mq3N-EX11LH149g_NP_4XxZx-8";
export const LEADS_TAB = "Leads";
// Keep the default new-sheet layout aligned with the current Leads tracker.
export const LEADS_HEADER = [
  "Date-time (IST)",
  "Source",
  "Page URL",
  "Service",
  "Name",
  "Company / Society",
  "Mobile",
  "Email",
  "City",
  "Site type",
  "Guards needed",
  "Timeline",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "",
  "Status",
  "Notes",
  "Lead owner",
  "First call time",
  "Score",
  "Survey date",
  "Proposal date",
  "utm_id",
  "Alert sent",
  "Lead source",
  "Referrer",
  "Landing page"
];

// Set in sessionStorage by a successful form submit; the thank-you page reads it
// once so conversions are only counted for real submissions.
export const LEAD_SUBMITTED_KEY = "crown_lead_submitted";

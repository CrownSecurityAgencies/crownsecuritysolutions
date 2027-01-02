import { NextRequest, NextResponse } from "next/server";
import GoogleSheetsService from "@/lib/google-services/sheets";
import { sendLeadEmail } from "@/lib/leads/notify";
import { leadSource } from "@/lib/leads/leadSource";
import { mapLeadSheetRow } from "@/lib/leads/sheetRow";
import {
  JOB_SEEKER_OPTION,
  LEAD_CITIES,
  LEAD_GUARD_COUNTS,
  LEAD_SITE_TYPES,
  LEAD_TIMELINES,
  LEADS_HEADER,
  LEADS_SHEET_ID,
  LEADS_TAB,
} from "@/lib/leadConfig";

const SITE_ORIGIN = "https://crownsecuritysolutions.com";

const str = (value: unknown, max = 200) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const oneOf = (value: string, options: string[]) => (options.includes(value) ? value : "");

// Page URL without query string, always on the public domain.
function pageUrl(raw: string) {
  try {
    const url = new URL(raw, SITE_ORIGIN);
    return `${SITE_ORIGIN}${url.pathname}`;
  } catch {
    return SITE_ORIGIN + "/";
  }
}

export async function POST(request: NextRequest) {
  let input: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    input = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Bots fill the hidden "website" field; pretend success and drop the submission.
  if (str(input.website)) return NextResponse.json({ ok: true });

  // Job seekers go to Careers; they never create a lead row.
  if (str(input.siteType) === JOB_SEEKER_OPTION) {
    return NextResponse.json({ error: "For job applications, please visit our Careers page.", careers: true }, { status: 400 });
  }

  const lead = {
    name: str(input.name, 120),
    company: str(input.company, 160),
    mobile: str(input.mobile, 25),
    email: str(input.email, 160),
    city: oneOf(str(input.city), LEAD_CITIES),
    siteType: oneOf(str(input.siteType), LEAD_SITE_TYPES),
    guards: oneOf(str(input.guards), LEAD_GUARD_COUNTS), // optional: blank when not chosen
    timeline: oneOf(str(input.timeline), LEAD_TIMELINES),
    service: str(input.service, 160),
    page: pageUrl(str(input.page, 300)),
    utm_source: str(input.utm_source, 120),
    utm_medium: str(input.utm_medium, 120),
    utm_campaign: str(input.utm_campaign, 160),
    utm_content: str(input.utm_content, 160),
    utm_id: str(input.utm_id, 120),
    referrer: str(input.referrer, 300),
    landing_page: str(input.landing_page, 200),
    click_id: str(input.click_id, 20),
  };
  const source = leadSource({
    referrer: lead.referrer, clickId: lead.click_id, utmSource: lead.utm_source, utmMedium: lead.utm_medium,
  });
  const landing = lead.landing_page ? pageUrl(lead.landing_page) : "";

  const digits = lead.mobile.replace(/\D/g, "");
  if (!lead.name || !lead.company || !lead.city || !lead.siteType) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  if (!/^[+]?[\d\s()-]+$/.test(lead.mobile) || digits.length < 10 || digits.length > 13) {
    return NextResponse.json({ error: "Please enter a valid mobile number." }, { status: 400 });
  }
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  });

  // Map website data by the current tracker headers so inserted/reordered columns
  // cannot shift attribution into Alert sent or overwrite team-managed fields.
  const values = {
    "Date-time (IST)": timestamp,
    "Source": "Website",
    "Page URL": lead.page,
    "Service": lead.service,
    "Name": lead.name,
    "Company / Society": lead.company,
    "Mobile": lead.mobile,
    "Email": lead.email,
    "City": lead.city,
    "Site type": lead.siteType,
    "Guards needed": lead.guards,
    "Timeline": lead.timeline,
    "utm_source": lead.utm_source,
    "utm_medium": lead.utm_medium,
    "utm_campaign": lead.utm_campaign,
    "utm_content": lead.utm_content,
    "utm_id": lead.utm_id,
    "Lead source": source,
    "Referrer": lead.referrer,
    "Landing page": landing,
  };

  // 1. Google Sheet. The lead is only acknowledged once it is saved here.
  try {
    const sheets = new GoogleSheetsService();
    const config = { spreadsheetId: process.env.LEADS_SHEET_ID || LEADS_SHEET_ID, sheetName: LEADS_TAB };
    await sheets.ensureSheetExists(config);
    let headers = await sheets.getHeaderRow(config);
    if (!headers.length) {
      if ((await sheets.getNextRowNumber(config)) !== 1) throw new Error("Lead sheet header is missing");
      await sheets.appendRow(config, LEADS_HEADER);
      headers = LEADS_HEADER;
    }
    await sheets.appendRow(config, mapLeadSheetRow(headers, values));
  } catch (error) {
    console.error("Lead not saved to sheet:", error);
    return NextResponse.json(
      { error: "We could not send your enquiry. Please try again, or call us directly." },
      { status: 503 }
    );
  }

  // 2. Email alert to the lead handler (only if SMTP is configured). Never blocks the visitor.
  try {
    await sendLeadEmail(`New website lead: ${lead.company} (${lead.city}, ${lead.siteType})`, [
      ["Name", lead.name], ["Company / Society", lead.company], ["Mobile", lead.mobile],
      ["Email", lead.email], ["City", lead.city], ["Site type", lead.siteType],
      ["Guards needed", lead.guards], ["Timeline", lead.timeline], ["Service", lead.service],
      ["Page URL", lead.page],
      ["Lead source", source],
      ["Source", [lead.utm_source, lead.utm_medium, lead.utm_campaign, lead.utm_content, lead.utm_id].filter(Boolean).join(" / ")],
      ["Received (IST)", timestamp],
    ]);
  } catch (error) {
    console.error("Lead saved, but email alert failed:", error);
  }

  return NextResponse.json({ ok: true });
}

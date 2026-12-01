import { NextRequest, NextResponse } from "next/server";
import GoogleSheetsService from "@/lib/google-services/sheets";
import { sendLeadEmail } from "@/lib/leads/notify";
import { LEAD_CITIES, LEAD_GUARD_COUNTS, LEAD_SITE_TYPES, LEAD_TIMELINES } from "@/lib/leadConfig";

const SHEET_NAME = "Website_Leads";
const HEADER = [
  "Timestamp (IST)", "Name", "Company / Society", "Mobile", "Email", "City", "Site type",
  "Guards needed", "When needed", "Service / page", "Page URL", "utm_source", "utm_medium", "utm_campaign",
];

const str = (value: unknown, max = 200) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const oneOf = (value: string, options: string[]) => (options.includes(value) ? value : "");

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

  const lead = {
    name: str(input.name, 120),
    company: str(input.company, 160),
    mobile: str(input.mobile, 25),
    email: str(input.email, 160),
    city: oneOf(str(input.city), LEAD_CITIES),
    siteType: oneOf(str(input.siteType), LEAD_SITE_TYPES),
    guards: oneOf(str(input.guards), LEAD_GUARD_COUNTS),
    timeline: oneOf(str(input.timeline), LEAD_TIMELINES),
    service: str(input.service, 160),
    page: str(input.page, 300),
    utm_source: str(input.utm_source, 120),
    utm_medium: str(input.utm_medium, 120),
    utm_campaign: str(input.utm_campaign, 160),
  };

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
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });

  // Written with valueInputOption RAW, so nothing is ever read as a formula.
  const row = [
    timestamp, lead.name, lead.company, lead.mobile, lead.email, lead.city, lead.siteType,
    lead.guards, lead.timeline, lead.service, lead.page, lead.utm_source, lead.utm_medium, lead.utm_campaign,
  ];

  // 1. Google Sheet backup. The lead is only acknowledged once it is saved here.
  try {
    const sheets = new GoogleSheetsService();
    const config = { spreadsheetId: process.env.GOOGLE_CONTACT_SHEET_ID!, sheetName: SHEET_NAME };
    await sheets.ensureSheetExists(config);
    if ((await sheets.getNextRowNumber(config)) === 1) await sheets.appendRow(config, HEADER);
    await sheets.appendRow(config, row);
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
      ["Guards needed", lead.guards], ["When needed", lead.timeline], ["Service / page", lead.service],
      ["Page URL", lead.page], ["Source", [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(" / ")],
      ["Received (IST)", timestamp],
    ]);
  } catch (error) {
    console.error("Lead saved, but email alert failed:", error);
  }

  return NextResponse.json({ ok: true });
}

// Turns what the browser saw on arrival (referrer, click IDs, UTM tags) into a plain
// "Lead source" label for the leads sheet, e.g. "Google search", "Instagram", "LinkedIn ad".

export type VisitInfo = {
  referrer: string;
  clickId: string; // which ad click ID was in the landing URL (gclid, fbclid, li_fat_id …), not its value
  utmSource: string;
  utmMedium: string;
};

const PAID_MEDIUMS = ["cpc", "ppc", "paid", "paid_social", "paidsocial", "paid-social", "ads", "ad", "display", "cpm", "sponsored"];

// Checked in order; the first match wins (so gemini.google.com is checked before google).
const REFERRER_RULES: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)openai\.com$/, "AI assistant (ChatGPT)"],
  [/(^|\.)perplexity\.ai$/, "AI assistant (Perplexity)"],
  [/^gemini\.google\.com$|^bard\.google\.com$/, "AI assistant (Gemini)"],
  [/(^|\.)claude\.ai$/, "AI assistant (Claude)"],
  [/^copilot\.microsoft\.com$/, "AI assistant (Copilot)"],
  [/^mail\.google\.com$|com\.google\.android\.gm$/, "Email (Gmail)"],
  [/(^|\.)google\.[a-z.]+$|com\.google\.android\.googlequicksearchbox$/, "Google search"],
  [/(^|\.)bing\.com$/, "Bing search"],
  [/(^|\.)duckduckgo\.com$/, "DuckDuckGo search"],
  [/(^|\.)yahoo\.com$/, "Yahoo search"],
  [/(^|\.)instagram\.com$|com\.instagram\.android$/, "Instagram"],
  [/(^|\.)facebook\.com$|(^|\.)fb\.com$|^fb\.me$|com\.facebook\.katana$/, "Facebook"],
  [/(^|\.)linkedin\.com$|^lnkd\.in$|com\.linkedin\.android$/, "LinkedIn"],
  [/(^|\.)youtube\.com$|^youtu\.be$|com\.google\.android\.youtube$/, "YouTube"],
  [/(^|\.)whatsapp\.com$|^wa\.me$|com\.whatsapp$/, "WhatsApp"],
  [/^t\.co$|(^|\.)twitter\.com$|(^|\.)x\.com$/, "X (Twitter)"],
  [/(^|\.)justdial\.com$/, "Justdial"],
  [/(^|\.)indiamart\.com$/, "IndiaMART"],
];

const SOURCE_NAMES: [RegExp, string][] = [
  [/linkedin/, "LinkedIn"],
  [/facebook|^fb$|^meta$/, "Facebook"],
  [/instagram|^ig$/, "Instagram"],
  [/google/, "Google"],
  [/whatsapp/, "WhatsApp"],
  [/youtube/, "YouTube"],
  [/bing/, "Bing"],
];

function referrerHost(referrer: string) {
  if (!referrer) return "";
  try {
    const url = new URL(referrer);
    // Android apps send referrers like android-app://com.instagram.android/
    return (url.protocol === "android-app:" ? url.host || url.pathname.replace(/^\/\//, "") : url.hostname)
      .toLowerCase()
      .replace(/^www\./, "")
      .replace(/^(m|l|lm|mobile)\./, "");
  } catch {
    return "";
  }
}

function prettySource(source: string) {
  const s = source.toLowerCase();
  return SOURCE_NAMES.find(([re]) => re.test(s))?.[1] || source;
}

export function leadSource({ referrer, clickId, utmSource, utmMedium }: VisitInfo): string {
  const host = referrerHost(referrer);
  const fromReferrer = host ? REFERRER_RULES.find(([re]) => re.test(host))?.[1] : undefined;

  // 1. Tagged links (our ads and shared campaign links).
  if (utmSource) {
    const name = prettySource(utmSource);
    return PAID_MEDIUMS.includes(utmMedium.toLowerCase()) ? `${name} ad` : `${name} (tagged link)`;
  }

  // 2. Ad click IDs added automatically by the ad platforms.
  if (clickId === "gclid" || clickId === "gbraid" || clickId === "wbraid") return "Google ad";
  if (clickId === "li_fat_id") return "LinkedIn ad";
  if (clickId === "msclkid") return "Bing ad";
  // fbclid is added to every Facebook/Instagram link click, ads or not.
  if (clickId === "fbclid") return fromReferrer === "Instagram" || fromReferrer === "Facebook" ? fromReferrer : "Facebook / Instagram";

  // 3. Where the visitor clicked through from.
  if (fromReferrer) return fromReferrer;
  if (host) return `Website: ${host}`;

  // 4. No referrer: typed the address, a bookmark, or a link inside an app that hides it.
  return "Direct (typed, bookmark or app link)";
}

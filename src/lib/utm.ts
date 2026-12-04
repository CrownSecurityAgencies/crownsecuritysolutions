// Keeps the ad source (UTM parameters) of a visit so it can be sent with a lead,
// even if the visitor browses other pages before filling in a form.
export type UtmData = { utm_source: string; utm_medium: string; utm_campaign: string; utm_content: string; utm_id: string };

const STORAGE_KEY = "crown_utm";
const KEYS: (keyof UtmData)[] = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_id"];
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

const empty = (): UtmData => ({ utm_source: "", utm_medium: "", utm_campaign: "", utm_content: "", utm_id: "" });

export function captureUtm() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  if (!KEYS.some((k) => params.get(k))) return;
  const data = empty();
  KEYS.forEach((k) => (data[k] = (params.get(k) || "").slice(0, 120)));
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...data, savedAt: Date.now() }));
  } catch {
    // Storage blocked (private mode etc.): fall back to the current URL only.
  }
}

export function getUtm(): UtmData {
  if (typeof window === "undefined") return empty();
  const params = new URLSearchParams(window.location.search);
  if (KEYS.some((k) => params.get(k))) {
    const data = empty();
    KEYS.forEach((k) => (data[k] = (params.get(k) || "").slice(0, 120)));
    return data;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty();
    const saved = JSON.parse(raw);
    if (!saved.savedAt || Date.now() - saved.savedAt > MAX_AGE_MS) return empty();
    const data = empty();
    KEYS.forEach((k) => (data[k] = typeof saved[k] === "string" ? saved[k] : ""));
    return data;
  } catch {
    return empty();
  }
}

// Where the visitor arrived from (saved by the script in the page head on each full page load).
// Kept for 30 days; a visit from a search, social site or ad replaces an older one.
export type VisitData = { referrer: string; landing_page: string; click_id: string };
const VISIT_KEY = "crown_visit";

export function getVisit(): VisitData {
  const fallback = (): VisitData => {
    if (typeof window === "undefined") return { referrer: "", landing_page: "", click_id: "" };
    let external = "";
    try {
      if (document.referrer && new URL(document.referrer).host !== window.location.host) external = document.referrer;
    } catch {
      /* ignore */
    }
    return { referrer: external.slice(0, 300), landing_page: window.location.pathname.slice(0, 200), click_id: "" };
  };
  if (typeof window === "undefined") return fallback();
  try {
    const raw = window.localStorage.getItem(VISIT_KEY);
    if (!raw) return fallback();
    const saved = JSON.parse(raw);
    if (!saved.savedAt || Date.now() - saved.savedAt > MAX_AGE_MS) return fallback();
    return {
      referrer: typeof saved.ref === "string" ? saved.ref : "",
      landing_page: typeof saved.landing === "string" ? saved.landing : "",
      click_id: typeof saved.click === "string" ? saved.click : "",
    };
  } catch {
    return fallback();
  }
}

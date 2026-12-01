"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import { LEAD_SUBMITTED_KEY } from "@/lib/leadConfig";
import { getUtm } from "@/lib/utm";

// Counts a conversion only when the visitor arrived here from a successful form submit,
// so a refresh or a direct visit to /thank-you is never counted as a lead.
export default function LeadConversion() {
  useEffect(() => {
    let detail: Record<string, string> | null = null;
    try {
      const raw = sessionStorage.getItem(LEAD_SUBMITTED_KEY);
      if (raw) {
        sessionStorage.removeItem(LEAD_SUBMITTED_KEY);
        detail = JSON.parse(raw);
      }
    } catch {
      return;
    }
    if (!detail) return;

    const utm = getUtm();
    trackEvent("generate_lead", {
      form_name: detail.form,
      service: detail.service || undefined,
      city: detail.city || undefined,
      site_type: detail.siteType || undefined,
      utm_source: utm.utm_source || undefined,
      utm_campaign: utm.utm_campaign || undefined,
    });

    // Ad platforms may still be loading; retry briefly.
    let tries = 0;
    const fire = () => {
      const w = window as Window & { fbq?: (...a: unknown[]) => void; lintrk?: (...a: unknown[]) => void };
      if (w.fbq || w.lintrk || tries > 20) {
        w.fbq?.("track", "Lead", { content_name: detail!.service });
        // LinkedIn counts this page URL as the conversion (set up in Campaign Manager).
        return;
      }
      tries += 1;
      window.setTimeout(fire, 250);
    };
    fire();
  }, []);

  return null;
}

"use client";

import Script from "next/script";
import { useEffect } from "react";
import { GA_MEASUREMENT_ID, trackEvent } from "@/lib/analytics";
import { captureUtm } from "@/lib/utm";

// Loads GA4, keeps the visit's UTM source for lead forms, and records taps on
// phone, email and WhatsApp links anywhere on the site.
export default function GoogleAnalytics() {
  useEffect(() => {
    captureUtm();
  }, []);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest?.(
        "a[href^='tel:'], a[href^='mailto:'], a[href*='wa.me/'], a[href*='api.whatsapp.com']"
      ) as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href") || "";
      const page = window.location.pathname;

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", { phone_number: href.slice(4), page_path: page });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", { email_address: href.slice(7).split("?")[0], page_path: page });
      } else {
        trackEvent("whatsapp_click", { page_path: page });
      }
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}

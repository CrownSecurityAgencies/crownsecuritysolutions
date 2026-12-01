"use client";

import { useEffect } from "react";

export const ENQUIRY_ANCHOR_ID = "enquiry";

// On pages that have an enquiry form, "Contact Us" / "Learn More" buttons that point
// to the contact page scroll to that page's own form instead. Footer links still
// go to the contact page.
export default function EnquiryScroll() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = (event.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.closest("footer")) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || !/^\/contact-us\/?$/.test(url.pathname)) return;

      const form = document.getElementById(ENQUIRY_ANCHOR_ID);
      if (!form) return;

      // preventDefault stops Next's Link from navigating; other click handlers (e.g. closing the mobile menu) still run.
      event.preventDefault();
      form.scrollIntoView({ behavior: "smooth", block: "start" });
      const firstField = form.querySelector<HTMLInputElement>("input:not([type=hidden])");
      window.setTimeout(() => firstField?.focus({ preventScroll: true }), 600);
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

"use client";

import { usePathname } from "next/navigation";

// Pages that run without the site's menu, footer and floating buttons (ad landing pages).
export const LANDING_PATHS = ["/security-assessment"];

export function isLandingPath(pathname: string | null) {
  return !!pathname && LANDING_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

// Renders its children everywhere except on landing pages.
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (isLandingPath(pathname)) return null;
  return <>{children}</>;
}

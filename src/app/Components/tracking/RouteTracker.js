"use client";

import { useEffect, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { pageview } from "@/lib/analytics";

function RouteTrackerContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const query = searchParams?.toString();
    const url = pathname + (query ? `?${query}` : "");

    // <GoogleAnalytics /> in layout.js already fires the initial page_view on mount.
    // Because template.js remounts RouteTracker on every SPA navigation, guard the first
    // load on window so we avoid a duplicate initial page_view.
    if (!window.__imaInitialGaTracked) {
      window.__imaInitialGaTracked = true;
      window.__imaLastTrackedUrl = url;
      return;
    }

    if (window.__imaLastTrackedUrl === url) return;
    window.__imaLastTrackedUrl = url;
    pageview(url);
  }, [pathname, searchParams]);

  return null;
}

export default function RouteTracker() {
  return (
    <Suspense fallback={null}>
      <RouteTrackerContent />
    </Suspense>
  );
}

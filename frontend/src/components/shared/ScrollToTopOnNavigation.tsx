"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Ensures that whenever the route / pathname changes,
 * the window instantly resets scroll position to the very top (0,0).
 */
export default function ScrollToTopOnNavigation() {
  const pathname = usePathname();

  useEffect(() => {
    // Reset window and document scroll immediately to top
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
}

"use client";

import { useEffect } from "react";

/**
 * Dynamically updates the browser tab favicon to match the OS/browser
 * light or dark theme (white mark on dark theme, black mark on light theme),
 * mirroring ChatGPT / GitHub live theme adaptation in Chromium & Safari.
 */
export function FaviconSync() {
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mq = window.matchMedia("(prefers-color-scheme: dark)");

    const applyFavicon = (isDark: boolean) => {
      const targetHref = isDark
        ? "/favicon-light.svg?v=3"
        : "/favicon-dark.svg?v=3";

      const existing = document.querySelectorAll<HTMLLinkElement>(
        'link[rel="icon"], link[rel="shortcut icon"]'
      );

      if (existing.length === 0) {
        const link = document.createElement("link");
        link.rel = "icon";
        link.type = "image/svg+xml";
        link.href = targetHref;
        document.head.appendChild(link);
        return;
      }

      // Update primary icon and remove conflicting media overrides so browsers swap immediately
      const primary = existing[0];
      primary.rel = "icon";
      primary.type = "image/svg+xml";
      primary.removeAttribute("media");
      primary.removeAttribute("sizes");
      if (primary.getAttribute("href") !== targetHref) {
        primary.href = targetHref;
      }
      for (let i = 1; i < existing.length; i++) {
        existing[i].remove();
      }
    };

    applyFavicon(mq.matches);

    const onChange = (e: MediaQueryListEvent) => applyFavicon(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return null;
}

export default FaviconSync;

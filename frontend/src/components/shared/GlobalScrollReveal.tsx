"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * GlobalScrollReveal - Lightweight, hardware-safe IntersectionObserver + MutationObserver
 * that applies crisp entrance Scroll Reveal animations to below-the-fold sections across all routes
 * while preserving above-the-fold hero LCP, sticky columns, and internal A4 resume paper markup.
 */
export function GlobalScrollReveal() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReduced) return;

    // Limit heavy scroll reveal & MutationObserver to editorial marketing routes so interactive workspaces never stall
    const isMarketingSurface =
      pathname === "/" ||
      pathname === "/about" ||
      pathname === "/pricing" ||
      pathname === "/faq" ||
      pathname.startsWith("/templates");

    // Ensure no element from a previous route remains hidden
    document.querySelectorAll<HTMLElement>(".hv-sr-pending").forEach((el) => {
      el.classList.remove("hv-sr-pending");
      el.classList.add("hv-sr-visible");
    });

    if (!isMarketingSurface) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.remove("hv-sr-pending");
            el.classList.add("hv-sr-visible");
            observer.unobserve(el);
          }
        });
      },
      {
        threshold: 0.04,
        rootMargin: "0px 0px -28px 0px",
      }
    );

    const tracked = new Set<HTMLElement>();

    const scanTargets = () => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>(
          "main section:not(#hero), .min-h-screen section:not(#hero), [data-scroll-reveal='true']"
        )
      ).filter(
        (el) =>
          !el.closest('[data-resume-paper="true"]') &&
          !el.closest("header") &&
          !el.closest("nav") &&
          !el.closest("footer") &&
          !el.closest('[role="dialog"]') &&
          !el.closest('[aria-modal="true"]')
      );

      const viewportBottom = window.innerHeight * 0.96;

      nodes.forEach((el) => {
        if (tracked.has(el)) return;
        tracked.add(el);

        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportBottom) {
          el.classList.remove("hv-sr-pending");
          el.classList.add("hv-sr-visible");
        } else if (!el.classList.contains("hv-sr-visible")) {
          el.classList.add("hv-sr-pending");
          observer.observe(el);
        }
      });
    };

    scanTargets();

    let scanFrame = 0;
    const scheduleScan = () => {
      if (scanFrame) return;
      scanFrame = window.requestAnimationFrame(() => {
        scanFrame = 0;
        scanTargets();
      });
    };

    const mutationObserver = new MutationObserver(scheduleScan);
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    const onScrollCheck = () => {
      const triggerY = window.innerHeight * 0.98;
      tracked.forEach((el) => {
        if (!el.classList.contains("hv-sr-pending")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          el.classList.remove("hv-sr-pending");
          el.classList.add("hv-sr-visible");
          observer.unobserve(el);
        }
      });
    };

    window.addEventListener("scroll", onScrollCheck, { passive: true });
    window.addEventListener("resize", scheduleScan, { passive: true });

    // Safety sweep: guarantee no section stays hidden if IntersectionObserver is skipped during rapid scrolls
    const safetyTimer = window.setTimeout(() => {
      tracked.forEach((el) => {
        if (el.classList.contains("hv-sr-pending")) {
          el.classList.remove("hv-sr-pending");
          el.classList.add("hv-sr-visible");
        }
      });
    }, 900);

    return () => {
      window.clearTimeout(safetyTimer);
      if (scanFrame) window.cancelAnimationFrame(scanFrame);
      mutationObserver.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", onScrollCheck);
      window.removeEventListener("resize", scheduleScan);
    };
  }, [pathname]);

  return null;
}

export default GlobalScrollReveal;

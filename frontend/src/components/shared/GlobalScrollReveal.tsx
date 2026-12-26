"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * GlobalScrollReveal — Site-wide GSAP AnimatedContent enhancer.
 * Applies smooth React Bits AnimatedContent motion (vertical distance, opacity,
 * power3.out easing) to below-the-fold sections across EVERY route while preserving
 * instant above-the-fold LCP, sticky navbars, modals, and A4 resume paper markup.
 */
export function GlobalScrollReveal() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (pathname.startsWith("/resume/builder")) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReduced) return;

    // Reset any legacy pending class from previous navigations
    document.querySelectorAll<HTMLElement>(".hv-sr-pending").forEach((el) => {
      el.classList.remove("hv-sr-pending");
      el.classList.add("hv-sr-visible");
    });

    const animated = new WeakSet<HTMLElement>();
    const triggers: ScrollTrigger[] = [];
    const tweens: gsap.core.Tween[] = [];

    const scanTargets = () => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>(
          "main section:not(#hero), .min-h-screen section:not(#hero), [data-scroll-reveal='true']"
        )
      ).filter(
        (el) =>
          !animated.has(el) &&
          !el.closest('[data-resume-paper="true"]') &&
          !el.closest('[data-no-animate="true"]') &&
          !el.closest('.hirevix-paper-preserve') &&
          !el.closest('[data-testid="templates-panel-scroll"]') &&
          !el.closest("header") &&
          !el.closest("nav") &&
          !el.closest("footer") &&
          !el.closest('[role="dialog"]') &&
          !el.closest('[aria-modal="true"]') &&
          !el.hasAttribute("data-no-animate")
      );

      const viewportThreshold = window.innerHeight * 0.94;

      nodes.forEach((el) => {
        animated.add(el);
        const rect = el.getBoundingClientRect();

        // Keep above-the-fold sections immediately visible for crisp LCP
        if (rect.top <= viewportThreshold) {
          gsap.set(el, { clearProps: "transform,opacity" });
          return;
        }

        // Below-the-fold: apply AnimatedContent vertical reveal
        const tween = gsap.fromTo(
          el,
          { y: 56, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity",
            paused: true,
          }
        );
        tweens.push(tween);

        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => tween.play(),
          onRefresh: (self) => {
            if (self.progress > 0 || el.getBoundingClientRect().top <= window.innerHeight * 0.95) {
              tween.play();
            }
          },
        });
        triggers.push(st);
      });
    };

    const rafId = window.requestAnimationFrame(() => {
      scanTargets();
      ScrollTrigger.refresh();
    });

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

    return () => {
      window.cancelAnimationFrame(rafId);
      if (scanFrame) window.cancelAnimationFrame(scanFrame);
      mutationObserver.disconnect();
      triggers.forEach((st) => st.kill());
      tweens.forEach((tw) => {
        tw.progress(1);
        tw.kill();
      });
    };
  }, [pathname]);

  return null;
}

export default GlobalScrollReveal;

"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Variants,
  Transition,
  useScroll,
  useSpring,
  useTransform,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import Lenis from "lenis";

/* ═══════════════════════════════════════════════════════════════
   HIREVIX MOTION SYSTEM — Single Centralized Physics & Presets
   ═══════════════════════════════════════════════════════════════ */

/* ── 1. EASING CONSTANTS ─────────────────────────────────────── */
export const EASINGS = {
  /** Entrance easing: fast acceleration with a long elegant deceleration */
  easeOutExpo: [0.16, 1, 0.3, 1] as const,
  /** Transition easing: smooth symmetric easing */
  easeInOut: [0.65, 0, 0.35, 1] as const,
};

/* ── 2. DURATION CONSTANTS (in seconds for framer-motion) ────── */
export const DURATIONS = {
  micro: 0.15,
  base: 0.28,
  section: 0.64,
  hero: 0.9,
  stagger: 0.07,
  underlineDraw: 0.6,
  countUp: 1.2,
};

/* ── 3. SPRING PRESETS ───────────────────────────────────────── */
export const SPRINGS = {
  /** Standard UI interaction spring (stiffness 300, damping 30) */
  ui: {
    type: "spring",
    stiffness: 300,
    damping: 30,
  } as Transition,
  /** Soft ambient motion and gentle floating panels (stiffness 180, damping 26) */
  soft: {
    type: "spring",
    stiffness: 180,
    damping: 26,
  } as Transition,
  /** Snappy tactile feedback & bottom sheet snap (stiffness 420, damping 34) */
  snappy: {
    type: "spring",
    stiffness: 420,
    damping: 34,
  } as Transition,
  /** Margin Note callouts pop-in */
  marginNote: {
    type: "spring",
    stiffness: 260,
    damping: 24,
    mass: 0.8,
  } as Transition,
  /** Backward compat alias for soft */
  gentle: {
    type: "spring",
    stiffness: 180,
    damping: 26,
  } as Transition,
};

/* ── 4. CANONICAL FRAMER-MOTION VARIANTS ──────────────────────── */

/** Section reveal on viewport entry (fade + 20px rise) */
export const sectionRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.section,
      ease: EASINGS.easeOutExpo,
      staggerChildren: DURATIONS.stagger,
    },
  },
};

/** Stagger child container */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: DURATIONS.stagger,
      delayChildren: 0.04,
    },
  },
};

/** Headline line-by-line mask reveal (translateY 100% to 0 inside overflow: hidden) */
export const lineMaskChild: Variants = {
  hidden: {
    y: "100%",
    opacity: 0,
  },
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: DURATIONS.hero,
      ease: EASINGS.easeOutExpo,
    },
  },
};

/** Word-level stagger inside line reveal */
export const wordStaggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
};

/** Margin Note callout pop-in (scale 0.9 to 1 with spring) */
export const marginNoteVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 4,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: SPRINGS.marginNote,
  },
};

/** Card hover interaction preset */
export const cardHoverMotion = {
  whileHover: {
    y: -3,
    transition: {
      duration: 0.2,
      ease: EASINGS.easeOutExpo,
    },
  },
};

/** Button tap interaction preset */
export const buttonTapMotion = {
  whileTap: {
    scale: 0.98,
    transition: {
      duration: 0.1,
    },
  },
};

/* ── 5. SMOOTH SCROLL PROVIDER (Lenis) ───────────────────────── */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (typeof window === "undefined") return;
    // Disable global Lenis hijacking inside multi-pane studio routes
    if (
      pathname?.startsWith("/resume/builder") ||
      pathname?.startsWith("/cover-letter") ||
      pathname?.startsWith("/templates/studio")
    ) {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Check for touch device or low capability
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch && window.innerWidth < 768) {
      // Allow native mobile scroll on small touchscreens for 60fps performance
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1,
      prevent: (node) =>
        Boolean(node?.closest?.("[data-lenis-prevent], [role='dialog']")),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const reqId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(reqId);
      lenis.destroy();
    };
  }, [pathname]);

  return React.createElement(React.Fragment, null, children);
}

/* ── 6. SCROLL PROGRESS BAR (2px violet bar at top of viewport) ── */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return React.createElement(motion.div, {
    className: "fixed top-0 left-0 right-0 h-[2px] bg-[#5B3FD9] z-[100] pointer-events-none origin-left",
    style: { scaleX },
    "aria-hidden": "true",
  });
}

/* ── 7. ACCENT ITALIC UNDERLINE DRAW ─────────────────────────── */
export function AccentUnderline({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const shouldReduceMotion = useReducedMotion();

  return React.createElement(
    "span",
    { ref, className: `relative inline-block ${className}` },
    React.createElement("span", { className: "font-editorial italic font-normal text-[#5B3FD9] dark:text-[#A78BFA]" }, children),
    React.createElement(
      "svg",
      {
        className: "absolute left-0 -bottom-1 w-full h-[6px] overflow-visible pointer-events-none",
        viewBox: "0 0 100 6",
        preserveAspectRatio: "none",
        "aria-hidden": "true",
      },
      React.createElement(motion.path, {
        d: "M 0 3 Q 50 6 100 2",
        fill: "none",
        stroke: "#FFB88A",
        strokeWidth: "2",
        strokeLinecap: "round",
        initial: { pathLength: shouldReduceMotion ? 1 : 0 },
        animate: isInView ? { pathLength: 1 } : { pathLength: 0 },
        transition: {
          duration: DURATIONS.underlineDraw,
          ease: EASINGS.easeOutExpo,
          delay: 0.35,
        },
      })
    )
  );
}

/* ── 8. HEADLINE LINE-BY-LINE REVEAL ─────────────────────────── */
export function HeadlineReveal({
  children,
  className = "",
  as: Tag = "h1",
}: {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return React.createElement(Tag, { className }, children);
  }

  return React.createElement(
    "div",
    { ref, className: "overflow-hidden" },
    React.createElement(
      motion.div,
      {
        variants: lineMaskChild,
        initial: "hidden",
        animate: isInView ? "visible" : "hidden",
      },
      React.createElement(Tag, { className }, children)
    )
  );
}

/* ── 9. COUNT-UP TABULAR NUMERAL ─────────────────────────────── */
export function CountUpNumber({
  value,
  duration = 1.2,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }

    let start = 0;
    const startTime = performance.now();

    function update(now: number) {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = start + (value - start) * eased;

      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }, [isInView, value, duration, shouldReduceMotion]);

  return React.createElement(
    "span",
    { ref, className: "tabular-nums" },
    prefix,
    displayValue.toFixed(decimals),
    suffix
  );
}

/* ── 10. CAREER THREAD SCROLL-LINKED DRAW HOOK ────────────────── */
export function useCareerThreadScroll(targetRef: React.RefObject<HTMLElement>) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start center", "end center"],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return { pathLength, scrollYProgress };
}

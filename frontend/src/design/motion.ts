/**
 * Hirevix. ANIMATION & MOTION SYSTEM (src/design/motion.ts)
 * Single source of truth for all choreographed, purposeful, performant animations.
 *
 * Core principles:
 * 1. Motion explains cause -> effect.
 * 2. Animate transform and opacity ONLY (never width, height, top, left).
 * 3. 150-250ms micro, 400-700ms section, 60-80ms stagger.
 * 4. Easing cubic-bezier(0.2, 0.8, 0.2, 1) standard, spring physics for accordions/drag.
 * 5. Strict prefers-reduced-motion fallback (instant/static transitions).
 */

import type { Variants, Transition } from "framer-motion";

// ── 1. DURATION TOKENS (seconds) ──────────────────────────────────
export const MOTION_DURATIONS = {
  instant: 0,
  microFast: 0.15,  // 150ms: hover, focus, ripple
  micro: 0.2,       // 200ms: buttons, chips, toggles
  microSlow: 0.25,  // 250ms: tooltips, popovers, icon spins
  sectionFast: 0.4, // 400ms: tab transitions, alert dismiss
  section: 0.5,     // 500ms: card reveal, bento entrance
  sectionSlow: 0.7, // 700ms: hero headline, stage entrance
  countUp: 1.2,     // 1200ms: score gauge count-up
  scanStep: 1.4,    // 1400ms: minimum perceived quality per step
  ambientLoop: 20,  // 20s: soft blob morphing loop
  meshDrift: 40,    // 40s: hero mesh gradient drift
} as const;

// ── 2. EASING CURVES ──────────────────────────────────────────────
export const MOTION_EASES = {
  // Canonical Hirevix. Standard Easing: cubic-bezier(0.2, 0.8, 0.2, 1)
  standard: [0.2, 0.8, 0.2, 1] as [number, number, number, number],
  // Snappy: Quick acceleration into graceful landing
  snappy: [0.16, 1, 0.3, 1] as [number, number, number, number],
  // Expressive: Smooth cinematic reveal
  expressive: [0.25, 1, 0.5, 1] as [number, number, number, number],
  // Linear: Strictly for infinite background rotations / drift
  linear: [0, 0, 1, 1] as [number, number, number, number],
} as const;

// ── 3. SPRING PHYSICS CONFIGURATIONS ──────────────────────────────
export const MOTION_SPRINGS = {
  // Standard UI spring: drawers, modals, accordions
  standard: {
    type: "spring",
    stiffness: 100,
    damping: 20,
    mass: 1,
  } as Transition,

  // Snappy spring: button click press, tab pill indicator
  snappy: {
    type: "spring",
    stiffness: 220,
    damping: 24,
    mass: 0.8,
  } as Transition,

  // Soft bouncy spring: floating chips, badge pop-in
  bouncy: {
    type: "spring",
    stiffness: 280,
    damping: 18,
    mass: 0.9,
  } as Transition,

  // Heavy spring: bottom sheet drawer dismissal
  heavy: {
    type: "spring",
    stiffness: 160,
    damping: 22,
    mass: 1.2,
  } as Transition,
} as const;

// ── 4. STAGGER DELAYS (seconds) ───────────────────────────────────
export const MOTION_STAGGERS = {
  tight: 0.04,   // 40ms: fast list items, badges
  standard: 0.06, // 60ms: card grids, feature lists
  relaxed: 0.08,  // 80ms: hero headline words, section blocks
  dramatic: 0.12, // 120ms: stage reveal milestones
} as const;

// ── 5. REUSABLE MOTION VARIANTS ───────────────────────────────────

/**
 * Standard Fade Up entrance for section cards and blocks
 */
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATIONS.section,
      ease: MOTION_EASES.standard,
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: MOTION_DURATIONS.microSlow,
      ease: MOTION_EASES.standard,
    },
  },
};

/**
 * Smooth Fade In without vertical displacement
 */
export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: MOTION_DURATIONS.sectionFast,
      ease: MOTION_EASES.standard,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: MOTION_DURATIONS.microFast,
      ease: MOTION_EASES.standard,
    },
  },
};

/**
 * Scale In entrance (for modals, Quick Scan card, score badges)
 */
export const scaleInVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: MOTION_DURATIONS.sectionFast,
      ease: MOTION_EASES.snappy,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    transition: {
      duration: MOTION_DURATIONS.microFast,
      ease: MOTION_EASES.standard,
    },
  },
};

/**
 * Container variants for orchestrating staggered child animations
 */
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: MOTION_STAGGERS.standard,
      delayChildren: 0.05,
    },
  },
};

/**
 * Hero headline word-by-word reveal variants
 */
export const heroWordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: MOTION_DURATIONS.sectionSlow,
      ease: MOTION_EASES.snappy,
    },
  },
};

/**
 * Tactile Card Hover & Active Press
 */
export const cardHoverVariants: Variants = {
  initial: {
    y: 0,
    scale: 1,
  },
  hover: {
    y: -4,
    transition: {
      duration: MOTION_DURATIONS.microFast,
      ease: MOTION_EASES.snappy,
    },
  },
  tap: {
    y: -1,
    scale: 0.98,
    transition: {
      duration: MOTION_DURATIONS.microFast,
      ease: MOTION_EASES.snappy,
    },
  },
};

/**
 * Tactile Button Press feedback
 */
export const buttonPressVariants: Variants = {
  initial: { scale: 1 },
  hover: { scale: 1.02 },
  tap: {
    scale: 0.98,
    transition: {
      duration: MOTION_DURATIONS.microFast,
      ease: MOTION_EASES.snappy,
    },
  },
};

/**
 * Ambient floating animation for Hero Glass Chips
 */
export const floatingChipVariants = (yOffset = 8, duration = 4): Variants => ({
  animate: {
    y: [-yOffset / 2, yOffset / 2, -yOffset / 2],
    transition: {
      duration,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
});

/**
 * Accordion Expand / Collapse with height auto
 */
export const accordionVariants: Variants = {
  collapsed: {
    opacity: 0,
    height: 0,
    overflow: "hidden",
    transition: {
      duration: MOTION_DURATIONS.microSlow,
      ease: MOTION_EASES.standard,
    },
  },
  expanded: {
    opacity: 1,
    height: "auto",
    overflow: "visible",
    transition: {
      duration: MOTION_DURATIONS.sectionFast,
      ease: MOTION_EASES.snappy,
    },
  },
};

/**
 * Stepper state transition variants for Quick Scan pipeline
 */
export const stepperStepVariants: Variants = {
  inactive: {
    opacity: 0.45,
    scale: 0.97,
  },
  active: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: MOTION_DURATIONS.microSlow,
      ease: MOTION_EASES.snappy,
    },
  },
  completed: {
    opacity: 0.9,
    scale: 1,
    transition: {
      duration: MOTION_DURATIONS.microFast,
      ease: MOTION_EASES.standard,
    },
  },
};

// ── 6. REDUCED MOTION SAFE GUARDS ─────────────────────────────────

/**
 * Replaces dynamic transitions with instantaneous, zero-motion states
 * when the user requests prefers-reduced-motion in browser/OS settings.
 */
export const reducedMotionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.01 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.01 },
  },
};

/**
 * Helper to select the appropriate variant based on prefersReducedMotion
 */
export function getMotionVariant(standard: Variants, prefersReduced: boolean): Variants {
  if (prefersReduced) {
    return reducedMotionVariants;
  }
  return standard;
}

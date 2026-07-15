/* ═══════════════════════════════════════════════════════════════
   HIREVIX PREMIUM ANIMATION VARIANTS
   Framer Motion Variants for World-Class Animations
   ═══════════════════════════════════════════════════════════════ */

import { Variants, Transition } from "framer-motion";

// === FADE ANIMATIONS ===
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  }
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

// === SCALE ANIMATIONS ===
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  }
};

export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 0.5, 
      ease: [0.34, 1.56, 0.64, 1],
      delay: 0.1
    }
  }
};

// === SLIDE ANIMATIONS ===
export const slideUp: Variants = {
  hidden: { y: "100%" },
  visible: { 
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

export const slideDown: Variants = {
  hidden: { y: "-100%" },
  visible: { 
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

export const slideLeft: Variants = {
  hidden: { x: "100%" },
  visible: { 
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

export const slideRight: Variants = {
  hidden: { x: "-100%" },
  visible: { 
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

// === STAGGER ANIMATIONS ===
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  }
};

// === CARD ANIMATIONS ===
export const cardHover: Variants = {
  rest: { scale: 1, y: 0 },
  hover: { 
    scale: 1.02, 
    y: -4,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
  }
};

export const cardTap: Variants = {
  tap: { scale: 0.98 }
};

// === BUTTON ANIMATIONS ===
export const buttonHover: Variants = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
  }
};

export const buttonTap: Variants = {
  tap: { scale: 0.95 }
};

export const magneticButton = {
  rest: { x: 0, y: 0 },
  hover: {
    x: 0,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 17
    }
  }
};

// === MODAL ANIMATIONS ===
export const modalOverlay: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.3 }
  }
};

export const modalContent: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1,
    y: 0,
    transition: { 
      duration: 0.4, 
      ease: [0.16, 1, 0.3, 1] 
    }
  }
};

// === DROPDOWN ANIMATIONS ===
export const dropdownMenu: Variants = {
  hidden: { 
    opacity: 0, 
    scale: 0.95,
    y: -10
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    y: 0,
    transition: { 
      duration: 0.2, 
      ease: [0.16, 1, 0.3, 1] 
    }
  }
};

// === LOADING ANIMATIONS ===
export const shimmer: Variants = {
  initial: { backgroundPosition: "0 0" },
  animate: {
    backgroundPosition: ["0 0", "200% 0"],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

export const pulse: Variants = {
  initial: { opacity: 1 },
  animate: {
    opacity: [0.5, 1, 0.5],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

export const spin: Variants = {
  initial: { rotate: 0 },
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

// === SUCCESS/ERROR ANIMATIONS ===
export const successCheck: Variants = {
  hidden: { 
    pathLength: 0, 
    opacity: 0,
    scale: 0.5
  },
  visible: { 
    pathLength: 1,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

export const errorShake: Variants = {
  initial: { x: 0 },
  animate: {
    x: [0, -10, 10, -10, 10, 0],
    transition: {
      duration: 0.5,
      ease: "easeInOut"
    }
  }
};

// === PARALLAX EFFECTS ===
export const parallaxY = (value: number) => ({
  y: value,
  transition: { type: "spring", stiffness: 100, damping: 20 }
});

// === CURSOR EFFECTS ===
export const cursorHover = {
  scale: 2.5,
  backgroundColor: "rgba(122, 23, 48, 0.1)",
  borderColor: "rgba(122, 23, 48, 0.3)"
};

export const cursorClick = {
  scale: 0.8
};

// === TEXT ANIMATIONS ===
export const textReveal: Variants = {
  hidden: { 
    opacity: 0,
    y: 20
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1]
    }
  })
};

// === PROGRESS BAR ANIMATIONS ===
export const progressFill: Variants = {
  initial: { width: 0 },
  animate: (width: number) => ({
    width: `${width}%`,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1]
    }
  })
};

// === COUNTER ANIMATIONS ===
export const counterUp = (value: number) => ({
  initial: 0,
  animate: value,
  transition: {
    duration: 2,
    ease: [0.16, 1, 0.3, 1]
  }
});

// === TRANSITION PRESETS ===
export const transitions = {
  smooth: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  spring: { type: "spring", stiffness: 400, damping: 30 },
  bounce: { type: "spring", stiffness: 300, damping: 20 },
  snappy: { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
} as const;

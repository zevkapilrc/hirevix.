"use client";
import React, { useRef, useEffect, useState, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagnetButtonProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  href?: string;
  /** Magnetic pull strength 0-1. Default 0.3 */
  strength?: number;
  /** Magnet radius in px. Default 80 */
  radius?: number;
  as?: "button" | "a";
}

/**
 * MagnetButton - subtle magnetic cursor pull on hover.
 * prefers-reduced-motion: behaves as a regular button (no pull).
 */
export function MagnetButton({
  children,
  className = "",
  style,
  onClick,
  href,
  strength = 0.3,
  radius = 80,
  as: Tag = "button",
}: MagnetButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPrefersReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 350, damping: 25 });
  const springY = useSpring(y, { stiffness: 350, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < radius) {
      x.set(dx * strength);
      y.set(dy * strength);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const motionProps = prefersReduced
    ? {}
    : { style: { x: springX, y: springY, ...style } };

  if (href) {
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={className}
        {...motionProps}
        style={prefersReduced ? style : (motionProps.style as React.CSSProperties)}
        whileTap={{ scale: 0.96 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      {...motionProps}
      style={prefersReduced ? style : (motionProps.style as React.CSSProperties)}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.button>
  );
}

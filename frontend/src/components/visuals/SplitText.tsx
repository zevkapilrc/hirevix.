"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface SplitTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
  /** Split by "words" (default) or "chars" */
  by?: "words" | "chars";
}

/**
 * SplitText - animates text word-by-word (or char-by-char) on mount.
 * prefers-reduced-motion: renders instantly with no motion.
 */
export function SplitText({
  text,
  className = "",
  style,
  delay = 0,
  stagger = 0.06,
  by = "words",
}: SplitTextProps) {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPrefersReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, []);

  const units = by === "words" ? text.split(" ") : text.split("");

  if (prefersReduced) {
    return (
      <span className={className} style={style}>
        {text}
      </span>
    );
  }

  return (
    <span className={className} style={style} aria-label={text}>
      {units.map((unit, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            delay: delay + i * stagger,
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: "inline-block", willChange: "transform" }}
        >
          {unit}
          {by === "words" && i < units.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </span>
  );
}

"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface SplitTextProps {
  text: string;
  className?: string;
  highlightText?: string;
  highlightClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

/**
 * SplitText — Crisp word-level entrance reveal (ease-out, 220ms per token).
 * Preserves semantic heading tag & honors prefers-reduced-motion.
 */
export function SplitText({
  text,
  className,
  highlightText,
  highlightClassName = "text-primary-600",
  delay = 0,
  as: Tag = "h1",
}: SplitTextProps) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");
  const highlightWords = highlightText ? highlightText.split(" ") : [];

  if (reduceMotion) {
    return (
      <Tag className={className}>
        {text}
        {highlightText ? (
          <>
            {" "}
            <span className={highlightClassName}>{highlightText}</span>
          </>
        ) : null}
      </Tag>
    );
  }

  const renderWord = (word: string, index: number, isHighlight = false) => (
    <span
      key={`${word}-${index}-${isHighlight ? "hl" : "base"}`}
      className="inline-block align-bottom"
    >
      <motion.span
        className={cn("inline-block", isHighlight && highlightClassName)}
        initial={{ y: 6, opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.22,
          delay: delay + index * 0.02,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {word}
      </motion.span>
      <span aria-hidden="true">&nbsp;</span>
    </span>
  );

  return (
    <Tag className={className}>
      {words.map((w, i) => renderWord(w, i, false))}
      {highlightWords.map((w, i) => renderWord(w, words.length + i, true))}
    </Tag>
  );
}

export default SplitText;

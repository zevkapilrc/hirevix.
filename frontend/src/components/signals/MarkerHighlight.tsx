"use client";

import React, { useEffect, useState, useRef } from "react";

export interface MarkerHighlightProps {
  children: React.ReactNode;
  onDark?: boolean;
  className?: string;
  delay?: number;
}

export function MarkerHighlight({
  children,
  onDark = false,
  className = "",
  delay = 300,
}: MarkerHighlightProps) {
  const [swiped, setSwiped] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer = setTimeout(() => setSwiped(true), delay);
          return () => clearTimeout(timer);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  // Amber #FFC857 on dark canvas; Azure tint #EAF2FF with #000000 text on light canvas
  const backgroundStyle = onDark
    ? "linear-gradient(120deg, rgba(255, 200, 87, 0.35) 0%, rgba(255, 200, 87, 0.35) 100%)"
    : "linear-gradient(120deg, #EAF2FF 0%, #EAF2FF 100%)";

  return (
    <span
      ref={ref}
      className={`inline-block relative px-1 py-0.5 rounded-sm transition-all duration-700 ease-out bg-no-repeat ${className}`}
      style={{
        backgroundImage: backgroundStyle,
        backgroundSize: swiped ? "100% 88%" : "0% 88%",
        backgroundPosition: "0 88%",
      }}
    >
      <span className={onDark ? "text-white" : "text-[#28252D]"}>
        {children}
      </span>
    </span>
  );
}


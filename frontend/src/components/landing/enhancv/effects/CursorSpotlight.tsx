"use client";

import React, { useRef, useEffect, useState, ReactNode } from "react";

interface CursorSpotlightProps {
  children: ReactNode;
  className?: string;
  radius?: number;
  glowColor?: string;
}

export function CursorSpotlight({
  children,
  className = "",
  radius = 240,
  glowColor = "rgba(178, 71, 99, 0.22)",
}: CursorSpotlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: -500, y: -500 });
  const [opacity, setOpacity] = useState(0);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsTouch("ontouchstart" in window || navigator.maxTouchPoints > 0);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {!isTouch && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity,
            background: `radial-gradient(${radius}px circle at ${position.x}px ${position.y}px, ${glowColor}, transparent 80%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}

export default CursorSpotlight;

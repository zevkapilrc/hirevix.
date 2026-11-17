"use client";

import React, { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface SoftBlobProps {
  children?: React.ReactNode;
  className?: string;
  variant?: "left" | "right" | "center";
}

export function SoftBlob({
  children,
  className,
  variant = "center",
}: SoftBlobProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  // Performance guard: Pause CSS morph animations when offscreen
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden bg-white", className)}>
      {/* ── Background Organic Pastel Blob (20s Morphing Loop) ── */}
      <div
        className={cn(
          "pointer-events-none absolute w-[640px] h-[520px] rounded-[42%_58%_65%_35%/45%_40%_60%_55%] blur-[60px] opacity-70 transition-transform duration-1000",
          !isVisible && "[animation-play-state:paused]",
          variant === "left" && "-top-12 -left-20 animate-soft-blob-morph",
          variant === "right" && "-top-12 -right-20 animate-soft-blob-morph",
          variant === "center" && "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-soft-blob-morph"
        )}
        style={{
          background:
            variant === "left"
              ? "radial-gradient(circle at 35% 35%, #FAF8FF 0%, #E7E3F5 30%, #FAF8FF 65%, #F0ECFF 85%, transparent 100%)"
              : variant === "right"
              ? "radial-gradient(circle at 65% 35%, #FAF8FF 0%, #F0ECFF 35%, #FAF8FF 65%, #FAF8FF 85%, transparent 100%)"
              : "radial-gradient(circle at 50% 50%, #FAF8FF 0%, #FAF8FF 40%, #FAF8FF 70%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Foreground Content ── */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default SoftBlob;

"use client";

import React, { useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

export type SurfaceVariant =
  | "canvas"
  | "dot-grid"
  | "blueprint"
  | "mesh-blobs"
  | "dark-hero"
  | "card"
  | "card-premium"
  | "glass"
  | "spotlight-card";

export interface SurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SurfaceVariant;
  children?: React.ReactNode;
  className?: string;
  hasNoise?: boolean;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * SURFACE PRIMITIVE — Master Section 6 Visual Language
 * Reusable utility wrapper for hand-crafted backgrounds, cards,
 * spotlight effects, and ambient mesh depth.
 * ═══════════════════════════════════════════════════════════════
 */
export const Surface = React.forwardRef<HTMLDivElement, SurfaceProps>(
  ({ variant = "canvas", children, className, hasNoise = false, ...props }, ref) => {
    // Spotlight cursor tracking
    const innerRef = useRef<HTMLDivElement | null>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
      const target = innerRef.current || e.currentTarget;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }, []);

    // ── Variant 1: Base Canvas ──
    if (variant === "canvas") {
      return (
        <div
          ref={ref}
          className={cn("relative min-h-screen bg-[#FFFFFF] text-[#28252D]", className)}
          {...props}
        >
          {/* Noise Grain Overlay */}
          <div
            className="fixed inset-0 pointer-events-none z-50 bg-noise-grain"
            aria-hidden="true"
          />
          {children}
        </div>
      );
    }

    // ── Variant 2: Dot Grid ──
    if (variant === "dot-grid") {
      return (
        <div
          ref={ref}
          className={cn("relative overflow-hidden bg-[#FFFFFF]", className)}
          {...props}
        >
          <div
            className="absolute inset-0 bg-dot-grid pointer-events-none z-0"
            aria-hidden="true"
          />
          {hasNoise && (
            <div
              className="absolute inset-0 bg-noise-grain pointer-events-none z-0"
              aria-hidden="true"
            />
          )}
          <div className="relative z-10">{children}</div>
        </div>
      );
    }

    // ── Variant 3: Blueprint Lines ──
    if (variant === "blueprint") {
      return (
        <div
          ref={ref}
          className={cn("relative overflow-hidden bg-[#FFFFFF]", className)}
          {...props}
        >
          <div
            className="absolute inset-0 bg-blueprint-lines pointer-events-none z-0"
            aria-hidden="true"
          />
          <div className="relative z-10">{children}</div>
        </div>
      );
    }

    // ── Variant 4: Mesh Blobs ──
    if (variant === "mesh-blobs") {
      return (
        <div
          ref={ref}
          className={cn("relative overflow-hidden bg-[#FFFFFF]", className)}
          {...props}
        >
          <div className="mesh-blobs-container" aria-hidden="true">
            {/* Violet Blob */}
            <div
              className="absolute -top-[10%] -left-[10%] w-[500px] h-[500px] rounded-full bg-[#7355EA]/20 blur-[90px] animate-pulse"
              style={{ animationDuration: "35s" }}
            />
            {/* Peach Blob */}
            <div
              className="absolute top-[20%] -right-[10%] w-[450px] h-[450px] rounded-full bg-[#FFB88A]/25 blur-[90px] animate-pulse"
              style={{ animationDuration: "40s" }}
            />
            {/* Sky Blob */}
            <div
              className="absolute -bottom-[10%] left-[25%] w-[480px] h-[480px] rounded-full bg-[#0EA5E9]/15 blur-[90px] animate-pulse"
              style={{ animationDuration: "30s" }}
            />
          </div>
          <div className="relative z-10">{children}</div>
        </div>
      );
    }

    // ── Variant 5: Dark Hero Panel ──
    if (variant === "dark-hero") {
      return (
        <div
          ref={ref}
          className={cn("dark-hero-panel p-8 sm:p-12 text-white", className)}
          {...props}
        >
          <div className="relative z-10">{children}</div>
        </div>
      );
    }

    // ── Variant 6: Standard Card ──
    if (variant === "card") {
      return (
        <div ref={ref} className={cn("card-crafted p-6", className)} {...props}>
          {children}
        </div>
      );
    }

    // ── Variant 7: Premium Card with Hairline ──
    if (variant === "card-premium") {
      return (
        <div ref={ref} className={cn("card-premium p-6", className)} {...props}>
          {children}
        </div>
      );
    }

    // ── Variant 8: Glass ──
    if (variant === "glass") {
      return (
        <div
          ref={ref}
          className={cn("glass-pill px-4 py-2 rounded-full", className)}
          {...props}
        >
          {children}
        </div>
      );
    }

    // ── Variant 9: Spotlight Card ──
    if (variant === "spotlight-card") {
      return (
        <div
          ref={(node) => {
            innerRef.current = node;
            if (typeof ref === "function") ref(node);
            else if (ref) (ref as any).current = node;
          }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={cn("card-crafted p-6 relative overflow-hidden", className)}
          {...props}
        >
          {/* Radial Spotlight Follower */}
          {isHovered && (
            <div
              className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
              style={{
                background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(91, 63, 217, 0.12), transparent 80%)`,
              }}
              aria-hidden="true"
            />
          )}
          <div className="relative z-10">{children}</div>
        </div>
      );
    }

    return (
      <div ref={ref} className={className} {...props}>
        {children}
      </div>
    );
  }
);

Surface.displayName = "Surface";

export default Surface;


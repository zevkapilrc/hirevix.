"use client";
import "@/src/styles/loader.css";

interface HvLoaderProps {
  variant?: "circle" | "triangle" | "rect";
  className?: string;
}

export function HvLoader({ variant = "circle", className = "" }: HvLoaderProps) {
  if (variant === "triangle") {
    return (
      <div className={`hv-loader triangle ${className}`}>
        <svg viewBox="0 0 86 80">
          <polygon points="43 8 79 72 7 72" />
        </svg>
      </div>
    );
  }
  if (variant === "rect") {
    return (
      <div className={`hv-loader ${className}`}>
        <svg viewBox="0 0 80 80">
          <rect height="64" width="64" y="8" x="8" />
        </svg>
      </div>
    );
  }
  return (
    <div className={`hv-loader ${className}`}>
      <svg viewBox="0 0 80 80">
        <circle r="32" cy="40" cx="40" />
      </svg>
    </div>
  );
}

/** Full-page overlay loader shown during route transitions */
export function PageLoader() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-6"
      style={{ background: "var(--bg)" }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(107,18,56,0.15), transparent 65%)",
        }}
      />

      {/* Three loaders */}
      <div className="relative z-10 flex items-center gap-8">
        <HvLoader variant="circle" />
        <HvLoader variant="triangle" />
        <HvLoader variant="rect" />
      </div>

      <p className="relative z-10 text-xs font-bold uppercase tracking-[0.3em] text-text-muted animate-pulse">
        Loading
      </p>
    </div>
  );
}

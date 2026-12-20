"use client";
import { ReactNode } from "react";
import { useInView } from "@/src/hooks/useInView";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
  noPadding?: boolean;
  label?: string;
  style?: React.CSSProperties;
}

export default function Section({
  children,
  className = "",
  id,
  dark = false,
  noPadding = false,
  label,
  style,
}: SectionProps) {
  const [ref, isVisible] = useInView<HTMLElement>({ threshold: 0.05 });

  return (
    <section
      ref={ref}
      id={id}
      className={`relative overflow-hidden ${className}`}
      style={{
        padding: noPadding ? 0 : undefined,
        background: dark ? "var(--bg-secondary)" : undefined,
        ...style,
      }}
    >
      <div
        className={`section-container transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
        style={{
          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {label && (
          <div
            className="flex items-center gap-3 mb-8"
            style={{ color: "var(--text-faint)" }}
          >
            <span
              className="font-mono text-xs font-bold tracking-widest uppercase"
              style={{ color: "var(--brand-primary, #000000)" }}
            >
              {label}
            </span>
            <span
              className="flex-1 h-px"
              style={{ background: "var(--border)" }}
            />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

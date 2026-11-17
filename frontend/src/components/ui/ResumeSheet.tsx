"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ResumeSheetProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  role?: string;
  summary?: string;
  experience?: Array<{
    role: string;
    company: string;
    period: string;
    bullets: string[];
  }>;
  skills?: string[];
  tilt?: boolean;
  isScanning?: boolean;
  score?: number;
  className?: string;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * RESUME SHEET PRIMITIVE — Section 6.10 & 10.1 & 10.2
 * Real product UI rendered in code: crisp A4 proportions,
 * paper shadow, optional scan beam, zero fake stock imagery.
 * ═══════════════════════════════════════════════════════════════
 */
export function ResumeSheet({
  name = "Arjun Venkat",
  role = "Full-Stack Engineer & Systems Specialist",
  summary = "Software engineer focused on high-throughput microservices, React UI performance, and deterministic ATS-compliant pipelines. 3+ years production experience.",
  experience = [
    {
      role: "Software Engineering Intern",
      company: "Apex Telemetry Labs",
      period: "2024 — Present",
      bullets: [
        "Reduced p99 Redis latency by 34% by refactoring pipeline batching in Node.js.",
        "Implemented real-time telemetry ingestion processing 12,000 events/sec.",
      ],
    },
    {
      role: "Undergraduate Researcher",
      company: "Distributed Systems Lab",
      period: "2023 — 2024",
      bullets: [
        "Authored benchmark suite for Raft consensus across 5 distributed node clusters.",
      ],
    },
  ],
  skills = ["TypeScript", "Next.js", "Python", "PostgreSQL", "Docker", "Tailwind CSS"],
  tilt = false,
  isScanning = false,
  score,
  className,
  ...props
}: ResumeSheetProps) {
  return (
    <div
      className={cn(
        "relative bg-white text-[#1B1535] rounded-xl border border-[#E7E3F5] overflow-hidden select-none transition-transform duration-300",
        "aspect-[1/1.414] w-full max-w-[480px] p-6 sm:p-8 flex flex-col justify-between text-left",
        tilt && "rotate-2 hover:rotate-0",
        className
      )}
      style={{
        boxShadow:
          "0 1px 3px rgba(18, 13, 43, 0.06), 0 20px 48px -12px rgba(18, 13, 43, 0.18)",
      }}
      {...props}
    >
      {/* Optional Violet Scan Beam */}
      {isScanning && (
        <div
          className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#7355EA] to-transparent shadow-[0_0_12px_#5B3FD9] z-20 pointer-events-none animate-bounce"
          style={{ animationDuration: "2.4s" }}
        />
      )}

      {/* Header */}
      <div className="border-b border-[#E7E3F5] pb-4 mb-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="font-display font-extrabold text-base sm:text-lg text-[#1B1535] tracking-tight leading-snug">
              {name}
            </div>
            <p className="text-[11px] sm:text-xs font-semibold text-[#5B3FD9] mt-0.5">
              {role}
            </p>
          </div>
          {typeof score === "number" && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F3EFFF] border border-[#E9E2FF] text-[11px] font-mono font-bold text-[#5B3FD9]">
              <span>ATS {score}</span>
            </div>
          )}
        </div>
        <p className="text-[9px] sm:text-[10px] text-[#6B6585] mt-1.5 font-mono">
          bengaluru, in · github.com/arjunv · arjun@example.com
        </p>
      </div>

      {/* Summary */}
      <div className="mb-4">
        <div className="text-[9px] font-mono uppercase tracking-[0.12em] font-bold text-[#6B6585] mb-1">
          Professional Summary
        </div>
        <p className="text-[10px] sm:text-[11px] text-[#3B3558] leading-relaxed line-clamp-3">
          {summary}
        </p>
      </div>

      {/* Experience */}
      <div className="mb-4 flex-1">
        <div className="text-[9px] font-mono uppercase tracking-[0.12em] font-bold text-[#6B6585] mb-2">
          Experience
        </div>
        <div className="space-y-3">
          {experience.map((exp, i) => (
            <div key={i} className="text-left">
              <div className="flex items-baseline justify-between text-[10px] sm:text-[11px]">
                <span className="font-bold text-[#1B1535]">{exp.role}</span>
                <span className="text-[9px] font-mono text-[#6B6585]">{exp.period}</span>
              </div>
              <p className="text-[10px] text-[#5B3FD9] font-medium">{exp.company}</p>
              <ul className="mt-1 space-y-1 list-disc list-inside text-[9px] sm:text-[10px] text-[#3B3558] leading-relaxed">
                {exp.bullets.map((b, bi) => (
                  <li key={bi} className="truncate">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Footer */}
      <div className="border-t border-[#E7E3F5] pt-3">
        <div className="text-[9px] font-mono uppercase tracking-[0.12em] font-bold text-[#6B6585] mb-1.5">
          Key Skills
        </div>
        <div className="flex flex-wrap gap-1">
          {skills.map((s, idx) => (
            <span
              key={idx}
              className="px-1.5 py-0.5 rounded bg-[#FAF8FF] border border-[#E7E3F5] text-[9px] font-mono text-[#3B3558]"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ResumeSheet;


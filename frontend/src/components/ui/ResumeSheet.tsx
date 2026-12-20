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

export function ResumeSheet({
  name = "Arjun Venkat",
  role = "Staff Systems Engineer",
  summary = "Software engineer focused on high-throughput microservices, React performance, and deterministic ATS pipelines with measurable production outcomes.",
  experience = [
    {
      role: "Senior Software Engineer",
      company: "Apex Telemetry Labs",
      period: "2023 - Present",
      bullets: [
        "Reduced p99 Redis latency by 34% by refactoring pipeline batching in Node.js.",
        "Architected real-time telemetry ingestion handling 12,000 events/sec.",
      ],
    },
    {
      role: "Systems Researcher",
      company: "Distributed Systems Lab",
      period: "2021 - 2023",
      bullets: [
        "Authored benchmark suite for Raft consensus across 5 distributed node clusters.",
      ],
    },
  ],
  skills = ["TypeScript", "Next.js", "Python", "PostgreSQL", "Docker", "Kubernetes"],
  tilt = false,
  isScanning = false,
  score,
  className,
  ...props
}: ResumeSheetProps) {
  return (
    <div
      data-resume-paper="true"
      className={cn(
        "hirevix-paper-preserve relative bg-[#FFFFFF] text-[#111111] rounded-xl border border-[#E6E1EC] overflow-hidden select-none transition-transform duration-300",
        "aspect-[1/1.414] w-full max-w-[480px] p-6 sm:p-7 flex flex-col justify-between text-left",
        tilt && "rotate-1 hover:rotate-0",
        className
      )}
      style={{
        boxShadow:
          "0 18px 44px -14px rgba(0, 0, 0, 0.75)",
      }}
      {...props}
    >
      {/* Subtle Scan Line */}
      {isScanning && (
        <div
          className="animate-scan-beam absolute left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#5F4A8B] to-transparent z-20 pointer-events-none"
        />
      )}

      {/* Header */}
      <div className="border-b border-[#E6E1EC] pb-3.5 mb-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="font-display font-bold text-base sm:text-lg text-[#111111] tracking-tight leading-snug">
              {name}
            </div>
            <p className="text-[11px] sm:text-xs font-semibold text-[#5F4A8B] mt-0.5 m-0">
              {role}
            </p>
          </div>
          {typeof score === "number" && (
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[10px] font-mono font-bold text-[#047857]">
              <span>ATS {score}</span>
            </div>
          )}
        </div>
        <p className="text-[9px] sm:text-[10px] text-[#71717A] mt-1.5 font-mono m-0">
          Bengaluru, IN · github.com/arjunv · arjun@example.com
        </p>
      </div>

      {/* Summary */}
      <div className="mb-3.5">
        <div className="text-[9px] font-mono uppercase tracking-[0.12em] font-bold text-[#71717A] mb-1">
          Summary
        </div>
        <p className="text-[10px] sm:text-[11px] text-[#3F3F46] leading-relaxed line-clamp-3 m-0">
          {summary}
        </p>
      </div>

      {/* Experience */}
      <div className="mb-3.5 flex-1">
        <div className="text-[9px] font-mono uppercase tracking-[0.12em] font-bold text-[#71717A] mb-2">
          Experience
        </div>
        <div className="space-y-3">
          {experience.map((exp, i) => (
            <div key={i} className="text-left">
              <div className="flex items-baseline justify-between text-[10px] sm:text-[11px]">
                <span className="font-bold text-[#111111]">{exp.role}</span>
                <span className="text-[9px] font-mono text-[#71717A]">{exp.period}</span>
              </div>
              <p className="text-[10px] text-[#5F4A8B] font-medium m-0">{exp.company}</p>
              <ul className="mt-1 space-y-1 list-disc list-inside text-[9px] sm:text-[10px] text-[#3F3F46] leading-relaxed p-0 m-0">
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
      <div className="border-t border-[#E6E1EC] pt-2.5">
        <div className="text-[9px] font-mono uppercase tracking-[0.12em] font-bold text-[#71717A] mb-1.5">
          Skills
        </div>
        <div className="flex flex-wrap gap-1">
          {skills.map((s, idx) => (
            <span
              key={idx}
              className="px-1.5 py-0.5 rounded bg-[#FAFAFB] border border-[#E6E1EC] text-[9px] font-mono text-[#3F3F46]"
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

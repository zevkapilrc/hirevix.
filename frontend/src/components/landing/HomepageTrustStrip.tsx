"use client";

import React from "react";
import { ShieldCheck, Lock, FileCheck, Cpu, CheckCircle2 } from "lucide-react";

export default function HomepageTrustStrip() {
  return (
    <section className="py-6 bg-[var(--surface-alt)] border-b border-[var(--hairline)] select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Left: Capability Pillar */}
          <div className="shrink-0 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-mono font-medium tracking-wide text-[var(--wine-700)]">
              <Cpu size={16} strokeWidth={1.5} className="text-[var(--wine-600)]" />
              <span>Deterministic engineering standards</span>
            </div>
            <p className="text-xs text-[var(--text-2)] mt-0.5">
              Verified against enterprise applicant tracking architectures and recruiter rubrics
            </p>
          </div>

          {/* Center: Real Verified Capabilities */}
          <div className="flex items-center justify-center gap-2.5 flex-wrap">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--hairline)] shadow-soft text-xs text-[var(--text-1)]">
              <CheckCircle2 size={14} strokeWidth={1.5} className="text-[var(--status-success)]" />
              <span className="font-medium">Workday, Greenhouse &amp; Taleo</span>
              <span className="text-[var(--text-3)]">calibrated</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--hairline)] shadow-soft text-xs text-[var(--text-1)]">
              <CheckCircle2 size={14} strokeWidth={1.5} className="text-[var(--status-success)]" />
              <span className="font-medium">28-point audit matrix</span>
              <span className="text-[var(--text-3)] font-mono">mathematical</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--hairline)] shadow-soft text-xs text-[var(--text-1)]">
              <CheckCircle2 size={14} strokeWidth={1.5} className="text-[var(--status-success)]" />
              <span className="font-medium">PDF, DOCX &amp; DOC</span>
              <span className="text-[var(--text-3)]">up to 10MB</span>
            </div>
          </div>

          {/* Right: Security Guarantee */}
          <div className="shrink-0 flex items-center gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] lg:pl-6 text-center lg:text-left">
            <div className="w-8 h-8 rounded-full bg-[var(--wine-50)] border border-[var(--hairline)] flex items-center justify-center shrink-0">
              <Lock size={15} strokeWidth={1.5} className="text-[var(--wine-700)]" />
            </div>
            <div>
              <div className="text-xs font-medium text-[var(--text-1)]">
                Private by architecture
              </div>
              <div className="text-[11px] text-[var(--text-2)]">
                AES-256 encrypted &bull; Zero public model training
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


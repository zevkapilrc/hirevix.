"use client";

import React from "react";
import { ShieldCheck, Cpu, CheckCircle2, Lock } from "lucide-react";

const ARCHITECTURE_PROOFS = [
  {
    icon: Cpu,
    title: "28 Deterministic Checks",
    detail: "Mathematical scoring across 5 calibrated pillars - zero LLM randomness.",
  },
  {
    icon: CheckCircle2,
    title: "ATS Parser Compliant",
    detail: "Calibrated against Workday, Greenhouse, Lever, and Taleo parsing rules.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence-First Grounding",
    detail: "Every bullet rewrite is verified against your actual background. Zero invented facts.",
  },
  {
    icon: Lock,
    title: "Zero Cross-Contamination",
    detail: "Ephemeral analysis buffers with strictly isolated candidate sessions.",
  },
];

export default function TrustProofStrip() {
  return (
    <section className="py-8 bg-[#FFFFFF] border-y border-[#E6E1EC]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {ARCHITECTURE_PROOFS.map((proof, idx) => {
            const Icon = proof.icon;
            return (
              <div key={idx} className="flex items-start gap-3 text-left">
                <div className="w-8 h-8 rounded-md bg-[#F4F7FC] text-[#28252D] flex items-center justify-center shrink-0 mt-0.5 border border-[#E6ECF7]">
                  <Icon size={16} strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#28252D] tracking-tight">
                    {proof.title}
                  </h4>
                  <p className="text-[11px] text-[#7E778B] leading-snug mt-0.5">
                    {proof.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

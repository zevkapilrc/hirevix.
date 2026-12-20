"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Command,
  ArrowRight,
  FileSearch,
  Briefcase,
  Mic,
  Compass,
  CheckCircle2,
  Terminal,
} from "lucide-react";

interface SuggestedCommand {
  label: string;
  category: string;
  responsePreview: string;
  icon: React.ElementType;
}

const SUGGESTED_COMMANDS: SuggestedCommand[] = [
  {
    label: "Audit my resume for Staff Engineer roles",
    category: "Resume Intelligence",
    responsePreview: "Calculated 82/100 baseline. 3 missing scale metrics identified in Datadog role.",
    icon: FileSearch,
  },
  {
    label: "Show missing competencies for Stripe opening",
    category: "Job Matching",
    responsePreview: "Matched 94% of core skills. Missing eBPF in-kernel telemetry evidence.",
    icon: Briefcase,
  },
  {
    label: "Simulate distributed consensus interview question",
    category: "Interview Arena",
    responsePreview: "Configured multi-turn challenge: Paxos vs Raft leader lease expiration.",
    icon: Mic,
  },
  {
    label: "Benchmark my compensation against market p75",
    category: "Career Radar",
    responsePreview: "Verified median at $245K base + equity across 500K data points.",
    icon: Compass,
  },
];

export default function AICopilotOperatingSection() {
  const [activeCommandIdx, setActiveCommandIdx] = useState<number>(0);
  const activeCommand = SUGGESTED_COMMANDS[activeCommandIdx];

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] text-[#171719] border-b border-[#E7E4E1]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F8ECEF] border border-[#5F4A8B]/20 text-xs font-bold font-mono uppercase tracking-wider text-[#28252D] mb-2.5">
            <Sparkles size={12} />
            <span>Unified AI Copilot Layer</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171719]">
            A system-wide operating layer. Not a generic chatbot.
          </h2>
          <p className="text-base text-[#5F6065] mt-2">
            AI Copilot connects directly to your verified career data, executing commands across your
            resume, market intelligence, job pipeline, and interview rehearsal.
          </p>
        </div>

        {/* Command Center Simulator Box */}
        <div className="bg-[#FFFFFF] rounded-[16px] border border-[#E7E4E1] p-6 sm:p-8 text-left shadow-xs">
          
          {/* Command Bar Header */}
          <div className="bg-[#FFFFFF] rounded-lg border border-[#E7E4E1] p-3.5 flex items-center justify-between shadow-xs mb-6">
            <div className="flex items-center gap-3 flex-1">
              <Command size={16} className="text-[#28252D]" />
              <div className="font-mono text-xs sm:text-sm text-[#171719] font-medium truncate">
                hirevix copilot &gt; {activeCommand.label}
              </div>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E7E4E1] text-[#5F6065] hidden sm:inline-block">
              Cmd + K
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Quick Action Commands (5 Cols) */}
            <div className="lg:col-span-5 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#5F6065] font-semibold mb-2">
                Operational Command Presets
              </div>

              {SUGGESTED_COMMANDS.map((cmd, idx) => {
                const Icon = cmd.icon;
                const isSelected = idx === activeCommandIdx;

                return (
                  <div
                    key={cmd.label}
                    onClick={() => setActiveCommandIdx(idx)}
                    className={`p-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? "bg-[#FFFFFF] border-[#5F4A8B] shadow-xs"
                        : "bg-[#FFFFFF] border-[#E7E4E1] hover:bg-[#FFFFFF]/80"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${
                          isSelected ? "bg-[#5F4A8B] text-white" : "bg-[#F5F3F1] text-[#5F6065]"
                        }`}
                      >
                        <Icon size={14} />
                      </div>
                      <div className="truncate">
                        <div className="text-xs font-semibold text-[#171719] truncate">{cmd.label}</div>
                        <div className="text-[10px] font-mono text-[#909196]">{cmd.category}</div>
                      </div>
                    </div>

                    <ArrowRight
                      size={13}
                      className={isSelected ? "text-[#28252D]" : "text-[#909196]"}
                    />
                  </div>
                );
              })}
            </div>

            {/* RIGHT: Live Execution Output Terminal (7 Cols) */}
            <div className="lg:col-span-7 bg-[#171719] text-white rounded-[12px] p-5 border border-[#3B0A1A] font-mono text-xs shadow-md">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[11px] text-white/60">
                <div className="flex items-center gap-1.5">
                  <Terminal size={13} className="text-[#B13A5B]" />
                  <span>Agent Execution Context</span>
                </div>
                <span className="text-[#217A52] font-bold flex items-center gap-1">
                  <CheckCircle2 size={12} />
                  <span>Verified Deterministic Output</span>
                </span>
              </div>

              <div className="space-y-3">
                <div className="text-white/40">
                  {"// Executing command: \""}{activeCommand.label}{"\""}
                </div>

                <div className="p-3 rounded bg-[#252528] border border-white/10 text-[#FAF9F7] leading-relaxed">
                  {activeCommand.responsePreview}
                </div>

                <div className="pt-2 text-[11px] text-white/60 flex items-center justify-between">
                  <span>Linked Workspace: {activeCommand.category}</span>
                  <Link
                    href="/resume-ai"
                    className="text-[#B13A5B] hover:text-[#F3DDE4] font-bold inline-flex items-center gap-1 transition-colors no-underline"
                  >
                    <span>Execute in Workspace</span>
                    <ArrowRight size={11} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

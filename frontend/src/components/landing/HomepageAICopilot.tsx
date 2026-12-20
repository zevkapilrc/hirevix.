"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Bot, User, ArrowRight, CheckCircle2, ChevronRight, ShieldCheck, Layers } from "lucide-react";

export default function HomepageAICopilot() {
  const [selectedPrompt, setSelectedPrompt] = useState(0);

  const prompts = [
    {
      q: "How can I improve my backend bullet point for a Senior Systems Engineer role?",
      intent: "Resume Bullet Calibration",
      reasoning: "Your original draft lacks quantifiable concurrency metrics and SLA outcomes. We can structure your Go and Kafka experience using the Google XYZ formula without inventing facts.",
      before: "Worked on backend microservices and database updates for website.",
      after: "Engineered Go microservice handling 42K req/sec via Kafka change-data-capture, reducing P99 tail latency by 34%.",
      evidence: "Verified: Uses candidate stated Go, Kafka, and database experience.",
      actions: ["Apply calibrated bullet to Studio", "Run 28-point re-scan", "Practice architectural defense in Interview Arena"],
    },
    {
      q: "What critical competencies am I missing for a Staff Frontend Engineer role in Bengaluru?",
      intent: "Skill Gap Reasoning",
      reasoning: "Compared to enterprise tier-1 requisitions, your profile demonstrates strong React and TypeScript mastery, but lacks explicit evidence of Web Vitals monitoring and CI/CD automated pipeline ownership.",
      before: "Maintained frontend application and fixed reported UI defects.",
      after: "Optimized Core Web Vitals across 8 customer-facing portals, elevating LCP by 48% and eliminating layout shifts.",
      evidence: "Verified: Grounded in your existing frontend codebase contributions.",
      actions: ["Add Web Vitals optimization to bullets", "Explore 14-day CI/CD roadmap in Learning Hub"],
    },
    {
      q: "How should I structure my answer to 'Tell me about a high-concurrency production failure'?",
      intent: "Interview Strategy",
      reasoning: "Structure your response with high accountability using the STAR format: 20% on the root cause analysis, 40% on immediate containment protocol, and 40% on the permanent architectural preventative system instituted afterwards.",
      before: "The server crashed due to a memory leak so we restarted it and added monitoring.",
      after: "Identified unindexed Redis key expiration cascade during 5x traffic surge; deployed Lua script atomicity fix and circuit-breaker telemetry.",
      evidence: "STAR Framework calibrated to Google & Amazon L5/L6 hiring rubrics.",
      actions: ["Simulate response in Interview Arena", "Test voice pacing and filler word ratio"],
    },
  ];

  const current = prompts[selectedPrompt];

  return (
    <section className="py-20 lg:py-28 bg-[#F5F1E9] border-b border-[#E6E1EC] select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#7E778B] bg-[#FFFFFF] px-3 py-1 rounded-full border border-[#E6E1EC]/30 inline-block mb-3">
            Unified Career Intelligence &bull; Helix AI Copilot
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#28252D] tracking-tight leading-[1.12] mb-4">
            Meet Helix. Your context-aware career copilot.
          </h2>
          <p className="font-ui text-base sm:text-lg text-[#7E778B] leading-relaxed">
            Helix reasons across your uploaded resume, target requisitions, and interview preparation, providing evidence-grounded recommendations without fabricating work history.
          </p>
        </div>

        {/* AI Interactive Chat Console */}
        <div className="max-w-4xl mx-auto bg-[#FFFFFF] rounded-[20px] border border-[#E6E1EC] shadow-sm p-5 sm:p-8 text-left">
          
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 mb-6 border-b border-[#E6E1EC] gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] border border-[#000000] text-white flex items-center justify-center font-bold text-xs shadow-xs">
                <Sparkles className="w-4 h-4 text-[#B39A72]" />
              </div>
              <div>
                <div className="text-sm font-ui font-semibold text-[#28252D] flex items-center gap-2">
                  <span>Helix AI Career Intelligence Engine</span>
                  <span className="w-2 h-2 rounded-full bg-[#16A34A] inline-block" />
                </div>
                <div className="text-xs font-ui text-[#7E778B]">
                  Context-aware &bull; Evidence-grounded &bull; Multi-turn reasoning
                </div>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#FFFFFF] text-[#7E778B] border border-[#E6E1EC]/30">
              Interactive Simulation
            </span>
          </div>

          {/* Quick Prompt Selector Buttons */}
          <div className="flex flex-wrap gap-2 mb-6">
            {prompts.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedPrompt(i)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-ui font-semibold tracking-tight transition-all cursor-pointer border ${
                  selectedPrompt === i
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                    : "bg-[#F7F5F2] border-[#E6E1EC] text-[#7E778B] hover:text-[#28252D] hover:bg-[#FFFFFF]"
                }`}
              >
                <span>{p.intent}</span>
              </button>
            ))}
          </div>

          {/* Conversation Flow */}
          <div className="space-y-4 mb-6">
            
            {/* User Bubble */}
            <div className="flex items-start justify-end gap-2.5">
              <div className="bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] p-3.5 sm:p-4 rounded-2xl rounded-tr-sm max-w-[85%] text-xs sm:text-sm font-ui font-medium shadow-2xs">
                {current.q}
              </div>
              <div className="w-7 h-7 rounded-lg bg-[#E5DED3] border border-[#E6E1EC] text-[#7E778B] flex items-center justify-center shrink-0 mt-1 text-[11px] font-bold">
                <User size={14} />
              </div>
            </div>

            {/* Helix Copilot Bubble */}
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#5F4A8B] text-white flex items-center justify-center shrink-0 mt-1 font-bold">
                <Sparkles size={13} className="text-[#B39A72]" />
              </div>
              <div className="bg-[#FFFFFF] border border-[#E6E1EC] p-4 sm:p-5 rounded-2xl rounded-tl-sm max-w-[92%] text-xs sm:text-sm text-[#28252D] shadow-xs space-y-3.5">
                <p className="leading-relaxed font-ui text-[#7E778B]">
                  {current.reasoning}
                </p>

                {/* Proposed Diff Card */}
                <div className="rounded-xl border border-[#E6E1EC] bg-[#F7F5F2] p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[11px] pb-2 border-b border-[#E6E1EC]">
                    <span className="font-semibold text-[#28252D]">Proposed Calibration Diff</span>
                    <span className="text-[#16A34A] font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{current.evidence}</span>
                    </span>
                  </div>

                  <div className="space-y-1.5 font-mono text-xs">
                    <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#DC2626]/20 text-[#DC2626] line-through">
                      - {current.before}
                    </div>
                    <div className="p-2 rounded-lg bg-[#FFFFFF] border border-[#16A34A]/20 text-[#16A34A] font-semibold">
                      + {current.after}
                    </div>
                  </div>
                </div>

                {/* Suggested Next Actions */}
                <div className="pt-2 border-t border-[#E6E1EC]">
                  <div className="text-[11px] font-mono font-semibold uppercase text-[#7E778B] mb-2">
                    Actionable Workflow Next Steps
                  </div>
                  <div className="space-y-1.5">
                    {current.actions.map((act) => (
                      <div
                        key={act}
                        className="flex items-center gap-2 p-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-ui font-semibold text-[#28252D] hover:text-[#5F4A8B] hover:border-[#5F4A8B]/40 transition-all cursor-pointer"
                      >
                        <ChevronRight size={13} className="text-[#28252D] shrink-0" />
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom CTA Strip */}
          <div className="pt-4 border-t border-[#E6E1EC] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="text-[#7E778B] font-ui text-center sm:text-left">
              Helix operates with strict factual guardrails and never modifies content without user authorization.
            </span>
            <Link
              href="/resume-ai"
              className="no-underline px-4.5 py-2 rounded-full bg-[#5F4A8B] hover:bg-[#49376F] text-white font-ui font-semibold transition-colors shrink-0 inline-flex items-center gap-1.5 shadow-xs"
            >
              <span>Explore Helix AI</span>
              <ArrowRight size={13} />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}

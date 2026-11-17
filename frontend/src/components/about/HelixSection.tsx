"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Brain,
  ArrowRight,
  Sparkles,
  Layers,
  Cpu,
  Workflow,
  CheckCircle2,
  FileText,
  Target,
  Globe,
  GraduationCap,
} from "lucide-react";

const HELIX_CONTEXT_SIGNALS = [
  { label: "Resume Knowledge Graph", icon: FileText },
  { label: "5-Year Career Trajectory", icon: Target },
  { label: "Verified Skill DNA", icon: Sparkles },
  { label: "Live Job Matches", icon: Globe },
  { label: "Curated Learning Progress", icon: GraduationCap },
  { label: "Interview Arena Performance", icon: Cpu },
];

export default function HelixSection() {
  return (
    <section className="py-24 sm:py-32 bg-slate-50 text-slate-900 relative overflow-hidden border-b border-slate-200">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-rose-100/30 rounded-full blur-[160px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#120D2B] text-xs font-mono font-bold uppercase tracking-wider">
            <Brain size={13} />
            <span>CORE MODULE 06 • HELIX AI</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 font-display leading-[1.12]">
            The intelligence layer{" "}
            <span className="bg-gradient-to-r from-[#6941F5] via-[#1B1535] to-[#F59E0B] bg-clip-text text-transparent">
              connecting your career context.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Helix is not a stateless chat window. It is a continuous intelligence agent with full awareness of your resume evidence, active applications, target salary bands, and interview readiness.
          </p>
        </div>

        {/* CONTEXT AGGREGATION GRAPH VISUALIZATION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT: 6 CONTEXT SIGNALS FEEDING INTO HELIX */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">
              Continuous Career Memory
            </div>

            {HELIX_CONTEXT_SIGNALS.map((sig) => {
              const Icon = sig.icon;
              return (
                <div
                  key={sig.label}
                  className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center justify-between text-xs font-mono text-slate-700"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-rose-50 text-[#120D2B] flex items-center justify-center border border-rose-100">
                      <Icon size={14} />
                    </div>
                    <span>{sig.label}</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-bold">SYNCED</span>
                </div>
              );
            })}
          </div>

          {/* RIGHT: HELIX INTELLIGENCE PANEL */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xl space-y-6 relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#6941F5] text-white flex items-center justify-center border border-[#6941F5] shadow-xs">
                    <Brain size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      Helix Context Agent
                    </h3>
                    <div className="text-xs text-[#120D2B] font-mono font-bold">
                      Persistent Career Reasoning
                    </div>
                  </div>
                </div>

                <Link
                  href="/ai-coach"
                  className="no-underline text-xs font-mono font-bold text-slate-800 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all flex items-center gap-1.5 shadow-2xs"
                >
                  <span>Open Coach</span>
                  <ArrowRight size={13} className="text-[#120D2B]" />
                </Link>
              </div>

              {/* Sample Context Query */}
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700">
                  <span className="text-[#120D2B] font-bold">You: </span>
                  &ldquo;I have an upcoming technical screen for a Staff Backend role at Stripe next Tuesday. How should I prepare based on my current profile?&rdquo;
                </div>

                <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 text-xs text-slate-700 space-y-2 leading-relaxed">
                  <div className="text-[#120D2B] font-mono font-bold flex items-center gap-1.5">
                    <Sparkles size={13} />
                    <span>Helix Grounded Strategy:</span>
                  </div>
                  <p>
                    1. <strong>Strengths Grounding:</strong> Your Kafka telemetry pipeline demonstrates high concurrency. Be ready to deep-dive on partitioning keys and exactly-once delivery semantics.
                  </p>
                  <p>
                    2. <strong>Priority Gap:</strong> Stripe heavily tests idempotency in distributed payment APIs. Spend 45 minutes on the Idempotent State Machine module in your Growth Path.
                  </p>
                  <p>
                    3. <strong>Mock Practice:</strong> I have pre-configured a 30-minute Stripe System Design simulation in Interview Arena targeting distributed ledger architectures.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate-500">
                <span>Memory: Zero Hallucination Isolated Session</span>
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 size={13} />
                  <span>Fully Context Aware</span>
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

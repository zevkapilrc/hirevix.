"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileText,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Layers,
  Code2,
  Cpu,
  BarChart3,
} from "lucide-react";

export default function ResumeIntelligenceSection() {
  return (
    <section className="py-24 sm:py-32 bg-white text-slate-900 relative overflow-hidden border-b border-slate-200">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-rose-100/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#120D2B] text-xs font-mono font-bold uppercase tracking-wider">
            <FileText size={13} className="text-[#120D2B]" />
            <span>CORE MODULE 01 • RESUME INTELLIGENCE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 font-display leading-[1.12]">
            Your resume is data.{" "}
            <span className="bg-gradient-to-r from-[#6941F5] via-[#1B1535] to-[#F59E0B] bg-clip-text text-transparent">
              We make it useful.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Most tools treat a resume as a passive PDF export. Hirevix breaks your resume down into an immutable knowledge graph of verified achievements, technical skills, and quantifiable impact.
          </p>
        </div>

        {/* SPLIT VISUAL: UNSTRUCTURED RESUME DOCUMENT VS STRUCTURED INTELLIGENCE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT: RAW RESUME EXTRACT */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-mono text-slate-500">
                <span className="flex items-center gap-2">
                  <FileText size={14} className="text-[#120D2B]" />
                  <span>resume_input.pdf</span>
                </span>
                <span className="text-slate-400">Unstructured Text</span>
              </div>

              <div className="space-y-3 text-xs font-mono text-slate-700 leading-relaxed bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <div className="text-slate-900 font-bold">ALEX CHEN • Full Stack Engineer</div>
                <div className="text-slate-500">San Francisco, CA • alex.chen@example.com</div>
                <div className="pt-2 text-slate-400">{"// Experience"}</div>
                <div className="text-slate-700">
                  Built real-time telemetry streaming service using Go and Kafka handling 50k events/sec with sub-10ms p99 latency.
                </div>
                <div className="text-slate-700">
                  Refactored legacy monolith into GraphQL microservices, improving deployment frequency by 3x.
                </div>
                <div className="pt-2 text-slate-400">{"// Technical Stack"}</div>
                <div className="text-slate-600">Go, Python, TypeScript, React, Docker, Kubernetes, AWS, PostgreSQL, Redis, GraphQL</div>
              </div>

              <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#6941F5] animate-pulse" />
                <span>Extracted 14 technical skills & 2 quantified metrics</span>
              </div>
            </div>
          </div>

          {/* MIDDLE: TRANSFORMATION PIPELINE ARROW */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center py-4 lg:py-0">
            <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center text-[#120D2B] shadow-xs">
              <ArrowRight size={20} className="rotate-90 lg:rotate-0" />
            </div>
            <span className="text-[10px] font-mono text-slate-500 mt-2 tracking-widest uppercase">
              STRUCTURED
            </span>
          </div>

          {/* RIGHT: STRUCTURED CAREER INTELLIGENCE GRAPH */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl bg-white border border-[#6941F5]/30 shadow-xl space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Cpu size={16} className="text-emerald-700" />
                  <span className="text-xs font-mono font-bold text-slate-900 uppercase">
                    Validated Candidate Graph
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-700 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200">
                  ATS 94 / 100
                </span>
              </div>

              {/* Skills DNA Grid */}
              <div className="space-y-2">
                <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                  Verified Skill DNA
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["Go (Distributed)", "Kafka (Streaming)", "Kubernetes (DevOps)", "GraphQL", "PostgreSQL", "Redis", "TypeScript"].map((sk) => (
                    <span
                      key={sk}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold bg-slate-50 border border-slate-200 text-slate-800"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              {/* STAR Rewrite Evidence */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <div className="text-[10px] font-mono font-bold text-emerald-700 uppercase flex items-center gap-1.5">
                  <CheckCircle2 size={12} />
                  <span>STAR Quantified Metric Detected</span>
                </div>
                <p className="text-slate-700 text-xs font-mono">
                  Scale: 50,000 events/sec | Latency: sub-10ms p99 | Velocity: +300%
                </p>
              </div>

              {/* Bottom CTA */}
              <div className="pt-2 flex items-center justify-between">
                <Link
                  href="/resume-ai"
                  className="no-underline text-xs font-mono font-bold text-[#120D2B] hover:text-[#1B1535] flex items-center gap-1.5"
                >
                  <span>Explore Resume Intelligence</span>
                  <ArrowRight size={14} />
                </Link>
                <span className="text-[10px] font-mono text-slate-400">
                  10 Audit Categories
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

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
    <section className="py-24 sm:py-32 bg-[#FFFFFF] text-[#28252D] relative overflow-hidden border-b border-[#E6E1EC]">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-rose-100/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#28252D] text-xs font-mono font-bold uppercase tracking-wider">
            <FileText size={13} className="text-[#28252D]" />
            <span>CORE MODULE 01 • RESUME INTELLIGENCE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#28252D] font-display leading-[1.12]">
            Your resume is data.{" "}
            <span className="bg-gradient-to-r from-[#5F4A8B] via-[#000000] to-[#F59E0B] bg-clip-text text-transparent">
              We make it useful.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#7E778B] font-normal leading-relaxed">
            Most tools treat a resume as a passive PDF export. Hirevix. breaks your resume down into an immutable knowledge graph of verified achievements, technical skills, and quantifiable impact.
          </p>
        </div>

        {/* SPLIT VISUAL: UNSTRUCTURED RESUME DOCUMENT VS STRUCTURED INTELLIGENCE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT: RAW RESUME EXTRACT */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC] text-xs font-mono text-[#7E778B]">
                <span className="flex items-center gap-2">
                  <FileText size={14} className="text-[#28252D]" />
                  <span>resume_input.pdf</span>
                </span>
                <span className="text-[#7E778B]">Unstructured Text</span>
              </div>

              <div className="space-y-3 text-xs font-mono text-[#575163] leading-relaxed bg-[#FFFFFF] p-4 rounded-xl border border-[#E6E1EC] shadow-2xs">
                <div className="text-[#28252D] font-bold">ALEX CHEN • Full Stack Engineer</div>
                <div className="text-[#7E778B]">San Francisco, CA • alex.chen@example.com</div>
                <div className="pt-2 text-[#7E778B]">{"// Experience"}</div>
                <div className="text-[#575163]">
                  Built real-time telemetry streaming service using Go and Kafka handling 50k events/sec with sub-10ms p99 latency.
                </div>
                <div className="text-[#575163]">
                  Refactored legacy monolith into GraphQL microservices, improving deployment frequency by 3x.
                </div>
                <div className="pt-2 text-[#7E778B]">{"// Technical Stack"}</div>
                <div className="text-[#7E778B]">Go, Python, TypeScript, React, Docker, Kubernetes, AWS, PostgreSQL, Redis, GraphQL</div>
              </div>

              <div className="text-[11px] font-mono text-[#7E778B] flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#5F4A8B] animate-pulse" />
                <span>Extracted 14 technical skills & 2 quantified metrics</span>
              </div>
            </div>
          </div>

          {/* MIDDLE: TRANSFORMATION PIPELINE ARROW */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center py-4 lg:py-0">
            <div className="w-12 h-12 rounded-full bg-[#FDF0F0] border border-[#F2D2D2]/50 flex items-center justify-center text-[#28252D] shadow-xs">
              <ArrowRight size={20} className="rotate-90 lg:rotate-0" />
            </div>
            <span className="text-[10px] font-mono text-[#7E778B] mt-2 tracking-widest uppercase">
              STRUCTURED
            </span>
          </div>

          {/* RIGHT: STRUCTURED CAREER INTELLIGENCE GRAPH */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#5F4A8B]/30 shadow-xl space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
                <div className="flex items-center gap-2">
                  <Cpu size={16} className="text-[#287A55]" />
                  <span className="text-xs font-mono font-bold text-[#28252D] uppercase">
                    Validated Candidate Graph
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-[#287A55] px-2 py-0.5 rounded bg-[#ECF5F0] border border-[#CBE3D6]">
                  ATS 94 / 100
                </span>
              </div>

              {/* Skills DNA Grid */}
              <div className="space-y-2">
                <div className="text-[10px] font-mono font-bold text-[#7E778B] uppercase">
                  Verified Skill DNA
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["Go (Distributed)", "Kafka (Streaming)", "Kubernetes (DevOps)", "GraphQL", "PostgreSQL", "Redis", "TypeScript"].map((sk) => (
                    <span
                      key={sk}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              {/* STAR Rewrite Evidence */}
              <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5 text-xs">
                <div className="text-[10px] font-mono font-bold text-[#287A55] uppercase flex items-center gap-1.5">
                  <CheckCircle2 size={12} />
                  <span>STAR Quantified Metric Detected</span>
                </div>
                <p className="text-[#575163] text-xs font-mono">
                  Scale: 50,000 events/sec | Latency: sub-10ms p99 | Velocity: +300%
                </p>
              </div>

              {/* Bottom CTA */}
              <div className="pt-2 flex items-center justify-between">
                <Link
                  href="/resume-ai"
                  className="no-underline text-xs font-mono font-bold text-[#28252D] hover:text-[#28252D] flex items-center gap-1.5"
                >
                  <span>Explore Resume Intelligence</span>
                  <ArrowRight size={14} />
                </Link>
                <span className="text-[10px] font-mono text-[#7E778B]">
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

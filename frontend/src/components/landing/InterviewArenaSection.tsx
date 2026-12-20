"use client";

import React from "react";
import Link from "next/link";
import { Cpu, ArrowRight, Mic, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { AudioWave3DCard } from "@/src/components/visuals/3d/ThreeVisualCards";

export default function InterviewArenaSection() {
  return (
    <section className="py-28 sm:py-36 bg-[#050505] text-[#F7F4F4] font-sans border-t border-white/[0.08] relative">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono font-bold uppercase tracking-[0.12em] text-rose-300">
            <Cpu size={13} className="text-rose-400" />
            <span>Interview Workspace</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Prepare for the conversation after the resume.
          </h2>

          <p className="text-sm sm:text-base text-[#B9B2B4] font-normal leading-relaxed">
            Practise common, behavioural, technical, and role-specific interview questions with structured feedback.
          </p>
        </div>

        {/* Interview Workspace Visual Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Visual Mock Interview Composition Card (7 Cols) */}
          <div className="lg:col-span-7 bg-[#101010] border border-white/[0.12] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            
            {/* Question Card */}
            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-rose-400 font-bold uppercase">System Design & Data Pipeline Track</span>
                <span className="text-[#7E778B] flex items-center gap-1">
                  <Clock size={12} /> 02:45 / 05:00
                </span>
              </div>
              <h3 className="font-extrabold text-white text-base font-sans">
                &quot;Describe how you handled data pipeline failures in your Retail Sales Insight project.&quot;
              </h3>
            </div>

            {/* 3D Waveform Visualizer & Recording Status */}
            <div className="p-4 rounded-2xl bg-[#161313] border border-white/[0.08] space-y-3 font-mono text-xs overflow-hidden">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-rose-400">
                  <div className="p-2 rounded-full bg-[#5F4A8B] text-white animate-pulse">
                    <Mic size={16} />
                  </div>
                  <span className="font-bold text-white">Audio Recording Active (3D Realtime Signal)</span>
                </div>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  WebGL 3D Active
                </span>
              </div>

              {/* Three.js 3D Waveform Canvas */}
              <div className="w-full rounded-xl overflow-hidden border border-white/[0.06]">
                <AudioWave3DCard className="w-full h-[120px]" />
              </div>
            </div>

            {/* Structured Feedback & STAR Framework Indicator */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-1">
                <div className="text-[10px] text-emerald-400 font-bold uppercase">STAR Framework Coverage</div>
                <div className="text-[#28252D] font-sans">Situation (S) · Task (T) · Action (A) · Result (R) Verified</div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-1">
                <div className="text-[10px] text-rose-300 font-bold uppercase">Speech Velocity & Clarity</div>
                <div className="text-[#28252D] font-sans">Pacing: 142 WPM (Optimal) · High Structural Confidence</div>
              </div>
            </div>

          </div>

          {/* Right Column: Key Feature Points (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              {[
                { title: "HR & Behavioral Practice", desc: "Practise STAR-formatted responses for leadership, conflict resolution, and teamwork questions." },
                { title: "Role-Specific Technical Sets", desc: "Question sets tailored for Data Analysts, Software Engineers, DevOps, and Product Leads." },
                { title: "Answer Structure Feedback", desc: "Receive immediate breakdown on whether your response covered context, technical action, and result." },
                { title: "Practice History & Review", desc: "Track progress over multiple mock sessions and refine weak answer areas before real recruiter rounds." }
              ].map((f) => (
                <div key={f.title} className="p-4 rounded-2xl bg-[#101010] border border-white/[0.08] space-y-1.5 hover:border-rose-500/30 transition-colors">
                  <div className="font-bold text-white text-sm flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-rose-400 shrink-0" />
                    <span>{f.title}</span>
                  </div>
                  <p className="text-xs text-[#B9B2B4] leading-relaxed pl-6 font-normal">{f.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/features/interview-arena"
                className="py-3.5 px-7 rounded-full text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#961D3B] no-underline inline-flex items-center gap-2 shadow-lg shadow-[#5F4A8B]/10/30 border border-rose-400/20"
              >
                <span>Try interview practice</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

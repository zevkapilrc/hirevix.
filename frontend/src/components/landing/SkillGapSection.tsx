"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap, ArrowRight, CheckCircle2, AlertCircle, Play } from "lucide-react";

const SKILL_ITEMS = [
  { skill: "Python", status: "Strong", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  { skill: "SQL & Relational DBs", status: "Developing", color: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { skill: "Machine Learning (Pandas/Scikit)", status: "Developing", color: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  { skill: "Docker & Containerization", status: "Missing", color: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
  { skill: "Cloud Basics (AWS / GCP)", status: "Missing", color: "text-rose-400 bg-rose-500/10 border-rose-500/30" },
];

const LEARNING_SEQUENCE = [
  { step: 1, title: "SQL Foundations & Indexing", source: "freeCodeCamp Module", duration: "3 Hours" },
  { step: 2, title: "Data Analysis with Pandas", source: "YouTube Masterclass", duration: "4 Hours" },
  { step: 3, title: "Machine Learning Projects", source: "Project Guided Lab", duration: "6 Hours" },
  { step: 4, title: "Docker & Deployment Basics", source: "freeCodeCamp Module", duration: "2.5 Hours" },
];

export default function SkillGapSection() {
  return (
    <section className="py-28 sm:py-36 bg-[#090909] text-[#F7F4F4] font-sans border-t border-white/[0.08] relative">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono font-bold uppercase tracking-[0.12em] text-rose-300">
            <GraduationCap size={13} className="text-rose-400" />
            <span>Growth Path</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Know what to learn next.
          </h2>

          <p className="text-sm sm:text-base text-[#B9B2B4] font-normal leading-relaxed">
            Compare your current profile with the skills commonly expected for your target role and turn gaps into a practical learning sequence.
          </p>
        </div>

        {/* 2 Column Composition: Skill Profile vs Connected Learning Sequence */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Skill DNA Status Visual (6 Cols) */}
          <div className="lg:col-span-6 bg-[#101010] border border-white/[0.12] rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 text-xs font-mono">
              <span className="text-white font-bold">Current Candidate Profile</span>
              <span className="text-slate-400">Junior Data Analyst</span>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              {SKILL_ITEMS.map((item) => (
                <div key={item.skill} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span className="text-slate-200 font-sans font-semibold">{item.skill}</span>
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold border ${item.color}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Connected Learning Sequence (6 Cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3 font-mono text-xs">
              <div className="text-xs font-bold text-rose-400 uppercase tracking-wider">Recommended Learning Sequence</div>
              
              <div className="space-y-3 font-sans">
                {LEARNING_SEQUENCE.map((seq) => (
                  <div key={seq.step} className="p-4 rounded-2xl bg-[#101010] border border-white/[0.08] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-xl bg-[#6941F5] text-white text-xs font-bold font-mono flex items-center justify-center">
                        {seq.step}
                      </span>
                      <div>
                        <div className="font-bold text-white text-sm">{seq.title}</div>
                        <div className="text-xs text-[#B9B2B4] font-mono">{seq.source}</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 font-bold bg-white/[0.04] px-2.5 py-1 rounded border border-white/[0.08] shrink-0">
                      {seq.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/career-path"
                className="py-3.5 px-7 rounded-full text-xs font-bold text-white bg-[#6941F5] hover:bg-[#961D3B] no-underline inline-flex items-center gap-2 shadow-lg shadow-[#6941F5]/10/30 border border-rose-400/20"
              >
                <span>Build my growth path</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

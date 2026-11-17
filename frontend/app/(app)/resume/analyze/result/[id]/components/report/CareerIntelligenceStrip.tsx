"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  TrendingUp,
  BrainCircuit,
  Briefcase,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface CareerIntelligenceStripProps {
  targetRole?: string;
}

export function CareerIntelligenceStrip({ targetRole = "Full Stack Engineer" }: CareerIntelligenceStripProps) {
  const CARDS = [
    {
      id: "career-radar",
      title: "Career Radar",
      badge: "Market Fit: 84%",
      desc: "Simulate role progression, target salary benchmarks, and compensation trajectory.",
      cta: "Open Career Radar",
      href: "/career-radar",
      icon: Compass,
    },
    {
      id: "skill-gap",
      title: "Skill Gap Bridge",
      badge: "4 Critical Gaps",
      desc: "View prioritized competency roadmap to bridge missing skills for senior requisitions.",
      cta: "View Skill Gap Matrix",
      href: "/skill-gap",
      icon: TrendingUp,
    },
    {
      id: "interview-prep",
      title: "Interview Readiness",
      badge: "8 Mock Questions",
      desc: "Practice behavioral and technical questions derived directly from your resume bullets.",
      cta: "Enter Interview Arena",
      href: "/interview/resume",
      icon: BrainCircuit,
    },
    {
      id: "job-matches",
      title: "Recommended Jobs",
      badge: "12 Live Matches",
      desc: "Verified job postings with ≥80% compatibility based on your audited skills.",
      cta: "Explore Matched Jobs",
      href: "/job-matches",
      icon: Briefcase,
    },
  ];

  return (
    <section className="mt-16 pt-10 border-t border-[var(--border)] max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--wine-600)] block mb-1">
            Platform Intelligence
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-[var(--text)] tracking-tight m-0">
            Next steps for your {targetRole} trajectory
          </h3>
        </div>
        <p className="text-xs text-[var(--text-2)] m-0 max-w-md">
          Your resume audit connects directly to our talent engines to prepare you for interviews and hiring pipelines.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.id}
              href={card.href}
              className="p-5 rounded-[22px] bg-[var(--surface)] border border-[var(--border)] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)] hover:border-[var(--wine-400)] transition-all flex flex-col justify-between group no-underline text-[var(--text)]"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--wine-50)] text-[var(--wine-600)] border border-[var(--wine-200)] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon size={18} />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold bg-[var(--surface-2)] text-[var(--wine-700)] border border-[var(--border)]">
                    {card.badge}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-[var(--text)] group-hover:text-[var(--wine-600)] transition-colors mb-1">
                  {card.title}
                </h4>
                <p className="text-xs text-[var(--text-2)] leading-relaxed m-0">
                  {card.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--hairline)] flex items-center justify-between text-xs font-semibold text-[var(--wine-600)] group-hover:translate-x-0.5 transition-transform">
                <span>{card.cta}</span>
                <ArrowRight size={13} />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

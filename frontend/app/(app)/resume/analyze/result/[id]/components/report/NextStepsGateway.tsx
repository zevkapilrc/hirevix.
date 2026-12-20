"use client";

import React from "react";
import Link from "next/link";
import { Target, FileEdit, Briefcase, MessageSquare, ArrowRight, Sparkles } from "lucide-react";

interface NextStepsGatewayProps {
  currentScore: number;
}

export function NextStepsGateway({ currentScore }: NextStepsGatewayProps) {
  const actions = [
    {
      title: "Tailor for Target Job",
      desc: "Optimize this resume against a specific target job posting to maximize semantic ATS keyword density.",
      cta: "Tailor against JD",
      href: "#tailoring",
      icon: <Target className="w-5 h-5 text-[#DC2626]" />,
      badge: "Highest Impact",
      iconBg: "bg-[#FFFFFF] border-[#DC2626]/30",
    },
    {
      title: "Open Live Editor",
      desc: "Fine-tune formatting, typography, and section order directly within the Hirevix. professional document studio.",
      cta: "Launch Builder",
      href: "/resume/builder",
      icon: <FileEdit className="w-5 h-5 text-[#5F4A8B]" />,
      badge: "Real-Time",
      iconBg: "bg-[#FFFFFF] border-[#5F4A8B]/30",
    },
    {
      title: "Match Verified Roles",
      desc: "Discover high-match engineering and leadership positions currently hiring in Bengaluru and Remote.",
      cta: "Explore matches",
      href: "/jobs",
      icon: <Briefcase className="w-5 h-5 text-[#10B981]" />,
      badge: "500K+ Data",
      iconBg: "bg-[#FFFFFF] border-[#10B981]/30",
    },
    {
      title: "Mock Interview Screen",
      desc: "Practice technical screening questions derived directly from your resume's ML pipelines and metrics.",
      cta: "Start AI Screen",
      href: "/interview",
      icon: <MessageSquare className="w-5 h-5 text-[#F59E0B]" />,
      badge: "AI Powered",
      iconBg: "bg-[#FFFFFF] border-[#F59E0B]/30",
    },
  ];

  return (
    <section className="py-12 border-t border-[#E6E1EC] space-y-6 select-none">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#5F4A8B]">
            Acceleration Gateway
          </span>
          <h2 className="text-xl font-serif font-bold tracking-tight text-navy-900">
            Ready to Take Your Optimized Resume to Market?
          </h2>
          <p className="text-xs text-[#7E778B] font-medium">
            Connect your analyzed credentials directly to the Hirevix. career intelligence platform
          </p>
        </div>
        <div className="text-xs font-semibold text-[#7E778B] bg-[#FFFFFF] px-3 py-1.5 rounded-xl border border-[#E6E1EC]">
          Current Score: <strong className="text-navy-900 font-mono">{currentScore}</strong> • Potential:{" "}
          <strong className="text-[#16A34A] font-mono">98 / 100</strong>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((act) => (
          <div
            key={act.title}
            className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 flex flex-col justify-between hover:border-[#5F4A8B]/40 hover:shadow-md transition-all shadow-sm group relative overflow-hidden"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center group-hover:scale-105 transition-transform ${act.iconBg}`}>
                  {act.icon}
                </div>
                <span className="text-[9.5px] font-bold text-[#7E778B] bg-[#FFFFFF] px-2 py-0.5 rounded-md border border-[#E6E1EC]">
                  {act.badge}
                </span>
              </div>
              <h3 className="text-xs font-bold text-navy-900 group-hover:text-[#5F4A8B] transition-colors">{act.title}</h3>
              <p className="text-xs text-[#7E778B] leading-relaxed font-medium">{act.desc}</p>
            </div>

            <div className="pt-4 mt-3 border-t border-[#E6E1EC]">
              <Link
                href={act.href}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 group-hover:text-[#5F4A8B] transition-colors"
              >
                <span>{act.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

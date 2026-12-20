"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  Target,
  Play,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
  Clock,
  Mic,
  BrainCircuit,
  TrendingUp,
  Edit3,
} from "lucide-react";
import { InterviewTarget } from "../types";

interface InterviewHeaderProps {
  target: InterviewTarget;
  onEditTarget: () => void;
  onContinuePrep: () => void;
  onStartMock: () => void;
  onSelectTab?: (tab: string) => void;
}

export const InterviewHeader: React.FC<InterviewHeaderProps> = ({
  target,
  onEditTarget,
  onContinuePrep,
  onStartMock,
  onSelectTab,
}) => {
  return (
    <div className="space-y-6">
      {/* ── PANEL 6 HERO BANNER: ACE YOUR INTERVIEW ── */}
      <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#FAF8FF] via-[#F7F5F2] to-[#FFFFFF] border border-[#E8DFF0] p-6 sm:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8DFF0] text-[#5F4A8B] text-xs font-semibold uppercase tracking-wider shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interview Arena & Simulation</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#17143F] tracking-tight m-0">
              Ace Your Interview
            </h1>

            <p className="text-base text-[#51607A] leading-relaxed max-w-xl m-0">
              Prepare, practice and perform with confidence. Real-time rubric evaluation, STAR response formulation, and tailored technical defense drills.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartMock}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5F4A8B] hover:bg-[#49376F] active:bg-[#4D28C4] text-white font-semibold text-xs transition-all shadow-md shadow-[#5F4A8B]/25 hover:shadow-lg cursor-pointer border-none"
              >
                <span>Start Preparing</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onContinuePrep}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#17143F] hover:text-[#5F4A8B] border border-[#E8DFF0] hover:border-[#5F4A8B]/40 font-semibold text-xs transition-all shadow-2xs cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-[#5F4A8B] fill-[#5F4A8B]" />
                <span>Resume 21-Day Plan</span>
              </button>
            </div>
          </div>

          {/* Right Visual Image: Thumbs Up Professional */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[340px] aspect-[4/3] rounded-[20px] overflow-hidden border border-[#E8DFF0] bg-[#FFFFFF] shadow-md">
              <Image
                src="/marketing/interview_professional.png"
                alt="Ace Your Interview Professional"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>

        {/* Interview Features Row (5 Cards) */}
        <div className="mt-8 pt-8 border-t border-[#E8DFF0] text-left">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#51607A]">Interview Features</span>
            <span className="text-xs text-[#5F4A8B] font-semibold">Objective Evaluation Rubrics</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { label: "Question Bank", tab: "questions", icon: HelpCircle },
              { label: "Interview Preparation", tab: "overview", icon: Clock },
              { label: "Mock Interview", tab: "mock", icon: Mic },
              { label: "Answer Assistant", tab: "defense", icon: BrainCircuit },
              { label: "Progress Tracker", tab: "history", icon: TrendingUp },
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelectTab && onSelectTab(feat.tab)}
                  className="flex flex-col items-center justify-center p-4 rounded-[18px] bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E8DFF0] hover:border-[#5F4A8B]/40 shadow-2xs hover:shadow-sm transition-all text-center group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-[#17143F] group-hover:text-[#5F4A8B] transition-colors">
                    {feat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Goal Summary Strip */}
      <section className="bg-[#FFFFFF] rounded-[20px] border border-[#E8DFF0] p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-4 text-left">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center font-bold">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-[#51607A] uppercase font-semibold block">Active Goal</span>
            <span className="text-sm font-bold text-[#17143F]">{target.role} ({target.experienceLevel})</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8DFF0] text-[#51607A]">
            <span>Timeline:</span> <strong className="text-[#17143F]">{target.prepTimelineDays} Days</strong>
          </div>
          {target.targetCompanies.slice(0, 3).map((comp) => (
            <span key={comp} className="px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E8DFF0] text-[11px] font-medium text-[#17143F]">
              {comp}
            </span>
          ))}
          <button
            type="button"
            onClick={onEditTarget}
            className="text-xs text-[#5F4A8B] hover:underline font-semibold ml-2 cursor-pointer flex items-center gap-1"
          >
            <Edit3 className="w-3 h-3" />
            <span>Edit Target</span>
          </button>
        </div>
      </section>
    </div>
  );
};

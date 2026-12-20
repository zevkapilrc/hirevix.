"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Mic,
  Trophy,
  HelpCircle,
  BookOpen,
  FileText,
  Building2,
  Code2,
  Cpu,
  MessageSquare,
  UserCheck,
  Zap,
  Server,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Clock,
  BarChart3,
  Flame,
  ChevronRight,
  RotateCcw
} from "lucide-react";
import { InterviewViewId } from "./InterviewNavHeader";

interface Props {
  onSelectView: (view: InterviewViewId) => void;
  targetRole: string;
  candidateName?: string;
  readinessScore?: number;
}

export function InterviewCommandCenter({
  onSelectView,
  targetRole = "Software Engineer",
  candidateName = "Candidate",
  readinessScore = 78,
}: Props) {
  // Categorized Experience Decks
  const SIMULATION_EXPERIENCES = [
    {
      id: "live" as InterviewViewId,
      title: "Live AI Interview",
      desc: "Realistic AI-led adaptive interview that listens, evaluates, and challenges your reasoning.",
      icon: Mic,
      tag: "Flagship",
    },
    {
      id: "mock" as InterviewViewId,
      title: "Mock Interview",
      desc: "Complete 5-round simulation loop from Intro to Closing with timing controls.",
      icon: Trophy,
      tag: "5 Rounds",
    },
    {
      id: "resume" as InterviewViewId,
      title: "Resume Interview",
      desc: "Interrogated strictly from verified claims, projects, and metrics on your resume.",
      icon: FileText,
      tag: "Provenanced",
    },
    {
      id: "job" as InterviewViewId,
      title: "Job Interview",
      desc: "Tailored to your target job description, required skills, and identified gaps.",
      icon: Building2,
      tag: "Job Match",
    }
  ];

  const PRACTICE_EXPERIENCES = [
    {
      id: "quiz" as InterviewViewId,
      title: "Interview Quiz",
      desc: "Rapid-fire conceptual and situational judgment questions with instant explanations.",
      icon: HelpCircle,
      tag: "Rapid",
    },
    {
      id: "questions" as InterviewViewId,
      title: "Question Bank",
      desc: "Search hundreds of role-specific questions with answer structure guidance.",
      icon: BookOpen,
      tag: "Searchable",
    },
    {
      id: "technical" as InterviewViewId,
      title: "Technical Drills",
      desc: "Deep technical preparation across Python, SQL, ML, DSA, Cloud, and Systems.",
      icon: Code2,
      tag: "14 Domains",
    }
  ];

  const SPECIALIZED_EXPERIENCES = [
    {
      id: "behavioral" as InterviewViewId,
      title: "Behavioral (STAR)",
      desc: "Practice real behavioral scenarios using the STAR framework with rubric scoring.",
      icon: MessageSquare,
      tag: "Leadership",
    },
    {
      id: "hr" as InterviewViewId,
      title: "HR & Culture",
      desc: "Prepare for HR, salary negotiation, career trajectory, and cultural fit.",
      icon: UserCheck,
      tag: "Culture",
    },
    {
      id: "coding" as InterviewViewId,
      title: "Coding Arena",
      desc: "Write and execute code in Python, Java, C++, or JS with deterministic test cases.",
      icon: Zap,
      tag: "Test Cases",
    },
    {
      id: "system_design" as InterviewViewId,
      title: "System Design",
      desc: "Interactive architecture component canvas with 7-metric weighted rubric scoring.",
      icon: Server,
      tag: "Canvas",
    }
  ];

  return (
    <div className="w-full flex flex-col gap-8 text-[#28252D]">
      {/* ── 1. TOP HERO & READINESS COMMAND CENTER ────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Hero Card */}
        <div className="lg:col-span-7 bg-[#FFFFFF] rounded-[12px] border border-[#E6E1EC] p-6 sm:p-8 flex flex-col justify-between shadow-[0_1px_3px_rgba(34,26,28,0.04)] relative overflow-hidden">
          <div className="flex flex-col gap-3 z-10">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[#F4F7FC] text-[#28252D] text-[11px] font-medium w-fit border border-[#E6E1EC]">
              <Sparkles size={13} className="text-[#28252D]" />
              <span>Interview readiness</span>
            </div>

            <h1 className="text-[28px] sm:text-[34px] font-bold text-[#28252D] tracking-tight leading-tight m-0">
              Prepare for your next interview.
            </h1>

            <p className="text-[14px] text-[#7E778B] leading-relaxed max-w-xl m-0">
              Practice with focused feedback on the areas that matter most.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-6 z-10">
            <button
              onClick={() => onSelectView("live")}
              className="px-5 py-2.5 rounded-[6px] bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-[13px] font-medium flex items-center gap-2 shadow-xs transition-colors cursor-pointer border-none"
            >
              <span>Start mock interview</span>
            </button>
            <button
              onClick={() => onSelectView("questions")}
              className="px-5 py-2.5 rounded-[6px] bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#28252D] text-[13px] font-medium border border-[#E6E1EC] flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Practice now</span>
            </button>
          </div>
        </div>

        {/* Right Readiness Card */}
        <div className="lg:col-span-5 bg-[#FFFFFF] rounded-[12px] border border-[#E6E1EC] p-6 sm:p-7 flex flex-col justify-between shadow-[0_1px_3px_rgba(34,26,28,0.04)]">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <span className="text-[11px] font-medium text-[#7E778B]">Interview readiness</span>
              <span className="text-[11px] font-medium text-[#3F6B4A] bg-[#3F6B4A]/10 px-2 py-0.5 rounded-[4px] border border-[#3F6B4A]/20">
                {readinessScore >= 75 ? "Strong" : "In progress"}
              </span>
            </div>

            <div className="mt-4">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-normal text-[#28252D] tracking-tight">{readinessScore}</span>
                <span className="text-sm text-[#7E778B]">/ 100</span>
              </div>
              <div className="h-[2px] w-14 bg-[#5F4A8B] mt-2 mb-4" />
            </div>

            {/* 4 Pillars */}
            <div className="grid grid-cols-2 gap-3 mt-2">
              <div className="bg-[#F7F5F2] p-2.5 rounded-[6px] border border-[#E6E1EC]">
                <div className="text-[10px] font-medium text-[#7E778B]">Technical</div>
                <div className="text-[16px] font-medium text-[#28252D]">84%</div>
              </div>
              <div className="bg-[#F7F5F2] p-2.5 rounded-[6px] border border-[#E6E1EC]">
                <div className="text-[10px] font-medium text-[#7E778B]">Behavioral</div>
                <div className="text-[16px] font-medium text-[#28252D]">72%</div>
              </div>
              <div className="bg-[#F7F5F2] p-2.5 rounded-[6px] border border-[#E6E1EC]">
                <div className="text-[10px] font-medium text-[#7E778B]">System design</div>
                <div className="text-[16px] font-medium text-[#28252D]">68%</div>
              </div>
              <div className="bg-[#F7F5F2] p-2.5 rounded-[6px] border border-[#E6E1EC]">
                <div className="text-[10px] font-medium text-[#7E778B]">Communication</div>
                <div className="text-[16px] font-medium text-[#28252D]">81%</div>
              </div>
            </div>
          </div>

          <p className="text-[10px] text-[#7E778B] mt-3 m-0">
            Based on recent mock interviews and practice sessions.
          </p>
        </div>
      </div>

      {/* ── 2. CONTINUE PRACTICE ADAPTIVE CARD ─────────────────────── */}
      <div className="w-full bg-[#FFFFFF] rounded-[12px] border border-[#E6E1EC] p-5 sm:p-6 shadow-[0_1px_3px_rgba(34,26,28,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-10 h-10 rounded-[6px] bg-[#A9812F]/10 text-[#A9812F] flex items-center justify-center shrink-0 border border-[#A9812F]/20">
            <RotateCcw size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium text-[#A9812F]">Recommended practice</span>
              <span className="text-[11px] font-medium text-[#28252D]">· System design</span>
            </div>
            <p className="text-[13px] text-[#28252D] font-medium mt-0.5 m-0">
              Your biggest opportunity is system design.
            </p>
            <p className="text-[12px] text-[#7E778B] mt-0.5 m-0">
              Focus on distributed systems, caching patterns, and database scaling.
            </p>
          </div>
        </div>

        <button
          onClick={() => onSelectView("system_design")}
          className="px-5 py-2.5 rounded-[6px] bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-[12px] font-medium flex items-center gap-1.5 shrink-0 shadow-xs transition-colors cursor-pointer border-none"
        >
          <span>Practice now</span>
        </button>
      </div>

      {/* ── 3. CHOOSE YOUR EXPERIENCE (CATEGORIZED HIERARCHY) ─────── */}
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-xl font-bold text-[#28252D] m-0">
            Choose your practice area
          </h2>
          <p className="text-[13px] text-[#7E778B] mt-0.5 m-0">
            Practice with full mock rounds, focused drills, and specialized topics.
          </p>
        </div>

        {/* Group 1: Simulation */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-[12px] font-medium text-[#28252D]">
            <Trophy size={14} />
            <span>Mock interviews</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SIMULATION_EXPERIENCES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => onSelectView(item.id)}
                  className="p-5 bg-[#FFFFFF] rounded-[12px] border border-[#E6E1EC] hover:border-[#5F4A8B]/50 hover:shadow-[0_4px_16px_rgba(34,26,28,0.06)] transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-[6px] bg-[#F7F5F2] text-white border border-[#E6E1EC] flex items-center justify-center group-hover:bg-[#392A59] group-hover:text-white transition-colors">
                        <Icon size={18} />
                      </div>
                      <span className="text-[10px] font-medium text-[#7E778B] bg-[#F7F5F2] px-2 py-0.5 rounded-[4px] border border-[#E6E1EC]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="text-[14px] font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors m-0">
                      {item.title}
                    </h3>
                    <p className="text-[12px] text-[#7E778B] mt-1.5 leading-relaxed m-0">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#E6E1EC] text-[12px] font-medium text-[#28252D]">
                    <span>Start interview</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Group 2: Practice Center */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-[12px] font-medium text-[#28252D]">
            <BookOpen size={14} />
            <span>Focused practice</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {PRACTICE_EXPERIENCES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => onSelectView(item.id)}
                  className="p-5 bg-[#FFFFFF] rounded-[12px] border border-[#E6E1EC] hover:border-[#5F4A8B]/50 hover:shadow-[0_4px_16px_rgba(34,26,28,0.06)] transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-[6px] bg-[#F7F5F2] text-white border border-[#E6E1EC] flex items-center justify-center group-hover:bg-[#392A59] group-hover:text-white transition-colors">
                        <Icon size={17} />
                      </div>
                      <span className="text-[10px] font-medium text-[#7E778B] bg-[#F7F5F2] px-2 py-0.5 rounded-[4px] border border-[#E6E1EC]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="text-[14px] font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors m-0">
                      {item.title}
                    </h3>
                    <p className="text-[12px] text-[#7E778B] mt-1.5 leading-relaxed m-0">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#E6E1EC] text-[12px] font-medium text-[#28252D]">
                    <span>Start practice</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Group 3: Specialized Hubs */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-[12px] font-medium text-[#28252D]">
            <Sparkles size={14} />
            <span>Specialized topics</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SPECIALIZED_EXPERIENCES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => onSelectView(item.id)}
                  className="p-5 bg-[#FFFFFF] rounded-[12px] border border-[#E6E1EC] hover:border-[#5F4A8B]/50 hover:shadow-[0_4px_16px_rgba(34,26,28,0.06)] transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-[6px] bg-[#F7F5F2] text-white border border-[#E6E1EC] flex items-center justify-center group-hover:bg-[#392A59] group-hover:text-white transition-colors">
                        <Icon size={17} />
                      </div>
                      <span className="text-[10px] font-medium text-[#7E778B] bg-[#F7F5F2] px-2 py-0.5 rounded-[4px] border border-[#E6E1EC]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="text-[14px] font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors m-0">
                      {item.title}
                    </h3>
                    <p className="text-[12px] text-[#7E778B] mt-1.5 leading-relaxed m-0">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#E6E1EC] text-[12px] font-medium text-[#28252D]">
                    <span>Practice now</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

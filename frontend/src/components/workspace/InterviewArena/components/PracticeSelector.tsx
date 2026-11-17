"use client";

import React, { useState } from "react";
import {
  Code2,
  MessageSquare,
  Server,
  UserCheck,
  FileText,
  Building2,
  Trophy,
  HelpCircle,
  Mic,
  ArrowRight,
  Sparkles
} from "lucide-react";

export type PracticeType =
  | "technical"
  | "behavioral"
  | "system_design"
  | "hr"
  | "resume"
  | "job";

export type PracticeMode = "mock" | "questions" | "live" | "quiz";

interface Props {
  targetRole?: string;
  hasResume?: boolean;
  hasJobTarget?: boolean;
  onStartPractice: (type: PracticeType, mode: PracticeMode) => void;
  onBrowseQuestions: (type: PracticeType) => void;
}

export function PracticeSelector({
  targetRole = "Software Engineer",
  hasResume = true,
  hasJobTarget = true,
  onStartPractice,
  onBrowseQuestions,
}: Props) {
  const [selectedType, setSelectedType] = useState<PracticeType>("technical");
  const [selectedMode, setSelectedMode] = useState<PracticeMode>("mock");

  const TYPES: Array<{
    id: PracticeType;
    label: string;
    icon: React.ComponentType<any>;
    desc: string;
  }> = [
    {
      id: "technical",
      label: "Technical",
      icon: Code2,
      desc: `Core engineering concepts, algorithms, architecture, and languages for ${targetRole}.`,
    },
    {
      id: "behavioral",
      label: "Behavioral",
      icon: MessageSquare,
      desc: "STAR-framework structured answers covering leadership, collaboration, and conflict resolution.",
    },
    {
      id: "system_design",
      label: "System Design",
      icon: Server,
      desc: "Distributed systems architecture, scalability trade-offs, caching, and data pipelines.",
    },
    {
      id: "hr",
      label: "HR & Culture",
      icon: UserCheck,
      desc: "Values alignment, team fit, career ambitions, and compensation discussions.",
    },
    ...(hasResume
      ? [
          {
            id: "resume" as PracticeType,
            label: "From my resume",
            icon: FileText,
            desc: "Questions generated specifically from verified projects, tools, and metrics on your resume.",
          },
        ]
      : []),
    ...(hasJobTarget
      ? [
          {
            id: "job" as PracticeType,
            label: "For target job",
            icon: Building2,
            desc: "Custom simulation tailored directly to requirements from your saved target job description.",
          },
        ]
      : []),
  ];

  const MODES: Array<{
    id: PracticeMode;
    label: string;
    icon: React.ComponentType<any>;
    hint: string;
  }> = [
    {
      id: "mock",
      label: "Mock interview",
      icon: Trophy,
      hint: "Structured multi-round session with timer and comprehensive score report.",
    },
    {
      id: "questions",
      label: "Focused questions",
      icon: HelpCircle,
      hint: "Practice questions one by one with instant AI feedback on each answer.",
    },
    {
      id: "live",
      label: "AI interview",
      icon: Mic,
      hint: "Realistic conversational interviewer that adapts and challenges your points in real time.",
    },
  ];

  const activeTypeMeta = TYPES.find((t) => t.id === selectedType) || TYPES[0];

  return (
    <div className="w-full bg-white dark:bg-[#141416] rounded-xl border border-[#E5E7EB] dark:border-neutral-800 p-6 sm:p-7 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
        <div>
          <h3 className="text-lg sm:text-xl font-semibold text-[#111827] dark:text-white m-0">
            Practice
          </h3>
          <p className="text-[13px] text-[#6B7280] dark:text-neutral-400 mt-0.5 m-0">
            Select a discipline and format to begin focused preparation.
          </p>
        </div>
      </div>

      {/* Step 1: Practice Type Selector Pills */}
      <div className="flex flex-col gap-2 mb-6">
        <span className="text-[12px] font-medium text-[#6B7280] dark:text-neutral-400">
          Practice for
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {TYPES.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedType === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedType(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-[13px] font-medium transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-[#F4F7FC] dark:bg-[#6941F5]/20 text-[#17143F] dark:text-[#F39EB0] border-[#6941F5]/30 dark:border-[#6941F5]/50 shadow-2xs"
                    : "bg-[#F9FAFB] dark:bg-neutral-800 text-[#4B5563] dark:text-neutral-300 border-[#E5E7EB] dark:border-neutral-700 hover:text-[#111827] dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-750"
                }`}
              >
                <Icon size={15} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic single-sentence description */}
        <p className="text-[12px] text-[#6B7280] dark:text-neutral-400 mt-1 italic m-0">
          {activeTypeMeta.desc}
        </p>
      </div>

      {/* Step 2: Practice Mode Selector */}
      <div className="flex flex-col gap-2 mb-6 pt-5 border-t border-[#E5E7EB] dark:border-neutral-800">
        <span className="text-[12px] font-medium text-[#6B7280] dark:text-neutral-400">
          Practice mode
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {MODES.map((m) => {
            const Icon = m.icon;
            const isSelected = selectedMode === m.id;
            return (
              <div
                key={m.id}
                onClick={() => setSelectedMode(m.id)}
                className={`p-3.5 rounded-lg border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#F4F7FC]/60 dark:bg-[#6941F5]/15 border-[#6941F5]/40 dark:border-[#6941F5]/60 shadow-2xs"
                    : "bg-white dark:bg-neutral-850 border-[#E5E7EB] dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-7 h-7 rounded-md flex items-center justify-center ${
                      isSelected
                        ? "bg-[#6941F5] text-white"
                        : "bg-[#F3F4F6] dark:bg-neutral-800 text-[#6B7280] dark:text-neutral-400"
                    }`}
                  >
                    <Icon size={14} />
                  </div>
                  <span
                    className={`text-[13px] font-medium ${
                      isSelected
                        ? "text-[#17143F] dark:text-[#F39EB0]"
                        : "text-[#111827] dark:text-white"
                    }`}
                  >
                    {m.label}
                  </span>
                </div>
                <p className="text-[11px] text-[#6B7280] dark:text-neutral-400 mt-2 line-clamp-2 leading-relaxed m-0">
                  {m.hint}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 3: Primary Practice CTA & Secondary Action */}
      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E5E7EB] dark:border-neutral-800">
        <button
          onClick={() => onStartPractice(selectedType, selectedMode)}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#6941F5] hover:bg-[#56101B] active:bg-[#430C15] text-white text-[13px] font-medium transition-all shadow-xs cursor-pointer border-none"
        >
          <span>
            Start {selectedMode === "mock" ? "mock interview" : selectedMode === "live" ? "AI interview" : "practice"}
          </span>
          <ArrowRight size={15} />
        </button>

        <button
          onClick={() => onBrowseQuestions(selectedType)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-transparent hover:bg-neutral-50 dark:hover:bg-neutral-800 text-[#4B5563] dark:text-neutral-300 text-[13px] font-medium transition-colors cursor-pointer border border-[#E5E7EB] dark:border-neutral-700"
        >
          <span>Browse {activeTypeMeta.label.toLowerCase()} questions</span>
        </button>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  BookOpen,
  ArrowRight,
  Sparkles,
  Lock,
  Play,
  Check,
  RotateCcw,
} from "lucide-react";
import { PreparationPlanDay } from "../types";

interface PreparationPlanSectionProps {
  planDays: PreparationPlanDay[];
  targetRole: string;
  onStartDay: (day: PreparationPlanDay) => void;
  onToggleCompleteDay: (dayId: string) => void;
}

export const PreparationPlanSection: React.FC<PreparationPlanSectionProps> = ({
  planDays,
  targetRole,
  onStartDay,
  onToggleCompleteDay,
}) => {
  const [selectedWeek, setSelectedWeek] = useState<1 | 2 | 3>(1);

  const filteredDays = planDays.filter((d) => d.weekNumber === selectedWeek);

  const completedCount = planDays.filter((d) => d.status === "completed").length;
  const progressPercent = Math.round((completedCount / planDays.length) * 100);

  return (
    <section className="bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] p-6 sm:p-8 shadow-xs space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E3F5] pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#28252D] bg-[#5F4A8B]/8 px-2 py-0.5 rounded-full border border-[#28252D]/20">
              Personalized Plan
            </span>
            <span className="text-xs text-[#7E778B]">•</span>
            <span className="text-xs text-[#7E778B] font-semibold">{targetRole}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#575163] tracking-tight">
            21-Day Interview Mastery Roadmap
          </h2>
          <p className="text-xs text-[#7E778B] mt-0.5">
            A structured day-by-day progression balancing algorithmic fluency, technical domain depth, and behavioral execution.
          </p>
        </div>

        {/* Overall Completion Metric */}
        <div className="bg-[#F7F5F2]/40 p-3 rounded-2xl border border-[#E7E3F5] flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#E7E3F5] flex items-center justify-center font-black text-sm text-[#575163] font-mono">
            {progressPercent}%
          </div>
          <div className="text-xs">
            <span className="font-extrabold text-[#575163] block">
              {completedCount} of {planDays.length} Days Done
            </span>
            <span className="text-[11px] text-[#7E778B]">
              Paced for steady retention
            </span>
          </div>
        </div>
      </div>

      {/* Week Selector Segmented Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { week: 1 as const, title: "Week 1: Fundamentals", desc: "Arrays, Strings, Hash Maps, Stacks & Complexity" },
          { week: 2 as const, title: "Week 2: Advanced Problem Solving", desc: "Trees, BSTs, Graphs, Heaps & DP" },
          { week: 3 as const, title: "Week 3: Simulation & Systems", desc: "System Design, Behavioral STAR & Mocks" },
        ].map((w) => (
          <button
            key={w.week}
            onClick={() => setSelectedWeek(w.week)}
            className={`flex-1 min-w-[220px] p-3 rounded-2xl text-left border transition cursor-pointer ${
              selectedWeek === w.week
                ? "bg-[#F7F5F2]/50 border-[#28252D] shadow-2xs ring-1 ring-[#28252D]/20"
                : "bg-[#FFFFFF] border-[#E7E3F5] hover:bg-[#F7F5F2]/30"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                selectedWeek === w.week ? "text-[#28252D]" : "text-[#7E778B]"
              }`}>
                WEEK 0{w.week}
              </span>
              <span className="text-[10px] text-[#7E778B] font-bold">7 Days</span>
            </div>
            <h4 className="text-xs font-extrabold text-[#575163] truncate">{w.title}</h4>
            <p className="text-[11px] text-[#7E778B] truncate mt-0.5">{w.desc}</p>
          </button>
        ))}
      </div>

      {/* List of Days for Selected Week */}
      <div className="space-y-3">
        {filteredDays.map((day) => {
          const isCompleted = day.status === "completed";
          const isInProgress = day.status === "in_progress";
          const isLocked = day.status === "locked";

          return (
            <div
              key={day.id}
              className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                isCompleted
                  ? "bg-[#FAF8FF]/40 border-[#16A34A]/30"
                  : isInProgress
                  ? "bg-[#FFFFFF] border-[#28252D]/40 shadow-xs ring-1 ring-[#28252D]/10"
                  : "bg-[#FFFFFF] border-[#E7E3F5] hover:border-[#E7E3F5]"
              }`}
            >
              {/* Day Details */}
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-[#F7F5F2] text-[#575163]">
                    DAY {day.dayNumber < 10 ? `0${day.dayNumber}` : day.dayNumber}
                  </span>

                  <span className="text-[10px] font-bold text-[#7E778B] bg-[#FFFFFF] border border-[#E7E3F5] px-2 py-0.5 rounded">
                    {day.focusArea}
                  </span>

                  <span className="text-[10px] font-bold text-[#7E778B] flex items-center gap-1">
                    <Clock size={11} />
                    <span>~{day.estimatedMinutes} mins</span>
                  </span>

                  {isCompleted && (
                    <span className="text-[10px] font-bold text-[#16A34A] bg-[#FFFFFF] px-2 py-0.5 rounded-full flex items-center gap-1 border border-[#16A34A]/30">
                      <Check size={11} />
                      <span>Completed</span>
                    </span>
                  )}
                  {isInProgress && (
                    <span className="text-[10px] font-bold text-[#28252D] bg-[#5F4A8B]/8 px-2 py-0.5 rounded-full border border-[#28252D]/20 animate-pulse">
                      ● Active Day
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-[#575163]">
                    {day.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {day.topics.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] text-[#7E778B] bg-[#F7F5F2]/40 border border-[#E7E3F5] px-2 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recommended Resource Reference */}
                <div className="text-[11px] text-[#7E778B] flex items-center gap-1.5 pt-0.5">
                  <BookOpen size={12} className="text-[#28252D] shrink-0" />
                  <span>Resource: </span>
                  {day.recommendedResourceUrl ? (
                    <a
                      href={day.recommendedResourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#28252D] hover:underline"
                    >
                      {day.recommendedResourceTitle} ↗
                    </a>
                  ) : (
                    <span className="font-semibold text-[#575163]">
                      {day.recommendedResourceTitle}
                    </span>
                  )}
                  {day.isFreeResource && (
                    <span className="text-[9px] font-mono font-bold bg-[#FFFFFF] text-[#16A34A] px-1 py-0.2 rounded border border-[#16A34A]/30">
                      FREE
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#E7E3F5]">
                <button
                  onClick={() => onToggleCompleteDay(day.id)}
                  title={isCompleted ? "Mark incomplete" : "Mark completed"}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-center ${
                    isCompleted
                      ? "bg-[#FFFFFF] text-[#16A34A] border-[#16A34A]/30 hover:bg-[#d8e8dc]"
                      : "bg-[#FFFFFF] text-[#7E778B] border-[#E7E3F5] hover:text-[#575163] hover:bg-[#F7F5F2]"
                  }`}
                >
                  <Check size={14} />
                </button>

                <button
                  onClick={() => onStartDay(day)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                    isCompleted
                      ? "bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#575163] border border-[#E7E3F5]"
                      : "bg-[#5F4A8B] hover:bg-[#49376F] text-white"
                  }`}
                >
                  <span>{isCompleted ? "Review Day" : isInProgress ? "Resume Day" : "Start Day"}</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

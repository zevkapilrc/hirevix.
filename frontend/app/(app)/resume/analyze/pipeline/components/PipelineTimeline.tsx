"use client";

import React from "react";
import {
  FileText,
  Search,
  ShieldCheck,
  Target,
  BarChart3,
  ListChecks,
  CheckCircle2,
  Loader2,
  Clock,
  Sparkles,
  Cpu,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";
import type { PipelineStageInfo, PipelineStageId } from "../types";

interface PipelineTimelineProps {
  stages: PipelineStageInfo[];
  currentStageIndex: number;
  onRetry?: () => void;
}

export function PipelineTimeline({
  stages,
  currentStageIndex,
  onRetry,
}: PipelineTimelineProps) {
  const getStageIcon = (id: PipelineStageId) => {
    switch (id) {
      case "extract":
        return <FileText className="w-4 h-4" />;
      case "validate":
        return <ShieldCheck className="w-4 h-4" />;
      case "engine":
        return <Cpu className="w-4 h-4" />;
      case "recruiter":
        return <Target className="w-4 h-4" />;
      case "insights":
        return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="h-full flex flex-col justify-between p-4 sm:p-6 lg:p-8 select-none relative bg-[#FFFFFF]">
      
      {/* Top Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#28252D] font-mono">
              Deterministic Pipeline Stages
            </h2>
            <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B] animate-pulse" />
          </div>
          <p className="text-xs text-[#536174] mt-0.5 m-0">
            Workday, Greenhouse &amp; Taleo enterprise parsing compliance
          </p>
        </div>

        <div className="px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-[11px] font-mono text-[#536174] shadow-xs tabular-nums">
          Stage <strong className="text-[#28252D]">{Math.min(currentStageIndex + 1, stages.length)}</strong> of {stages.length}
        </div>
      </div>

      {/* Vertical Stepper Nodes */}
      <div className="flex-1 flex flex-col justify-center space-y-3.5 my-auto">
        {stages.map((stage, idx) => {
          const isRunning = stage.status === "running";
          const isDone = stage.status === "done";
          const isFailed = stage.status === "failed";
          const isPending = stage.status === "pending";

          return (
            <div key={stage.id} className="relative">
              
              {/* Connector line between nodes */}
              {idx < stages.length - 1 && (
                <div className="absolute left-[20px] top-[40px] w-[2px] h-[calc(100%+6px)] -z-0">
                  <div
                    className={`w-full h-full transition-all duration-300 ${
                      isDone
                        ? "bg-[#5F4A8B]"
                        : isRunning
                        ? "bg-gradient-to-b from-[#5F4A8B] to-[#E6E1EC]"
                        : "bg-[#E8DFF0]"
                    }`}
                  />
                </div>
              )}

              {/* Node Card */}
              <div
                className={`relative z-10 rounded-2xl border transition-all duration-300 p-4 ${
                  isRunning
                    ? "bg-[#F7F5F2] border-2 border-[#5F4A8B] shadow-sm"
                    : isDone
                    ? "bg-[#FFFFFF] border-[#E6E1EC] shadow-xs hover:border-[#E6E1EC]"
                    : isFailed
                    ? "bg-[#FDF2F2] border-[#FEF2F2]"
                    : "bg-[#F4F6F9]/50 border-[#E6E1EC]/60 opacity-60"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  
                  {/* Left: Icon & Stage Metadata */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                        isRunning
                          ? "bg-[#5F4A8B] text-white shadow-xs animate-pulse"
                          : isDone
                          ? "bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]"
                          : isFailed
                          ? "bg-[#B42318] text-white"
                          : "bg-[#F7F5F2] text-[#758196] border border-[#E6E1EC]"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-[#28252D]" />
                      ) : isRunning ? (
                        <Loader2 className="w-5 h-5 animate-spin text-white" />
                      ) : (
                        getStageIcon(stage.id)
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#28252D] tracking-tight truncate">
                          {stage.number}. {stage.title}
                        </span>
                      </div>
                      <p className="text-xs text-[#536174] mt-0.5 m-0 leading-relaxed truncate">
                        {stage.shortDesc}
                      </p>
                    </div>
                  </div>

                  {/* Right: Status Pill or Metric */}
                  <div className="shrink-0 text-right">
                    {isDone && (
                      <div className="flex flex-col items-end">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]">
                          Completed
                        </span>
                        {stage.metric && (
                          <span className="text-[10px] text-[#758196] mt-1 font-mono">
                            {stage.metric}
                          </span>
                        )}
                      </div>
                    )}

                    {isRunning && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#5F4A8B] text-white shadow-xs flex items-center gap-1.5 animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]" />
                        <span>Running</span>
                      </span>
                    )}

                    {isPending && (
                      <span className="text-[11px] font-mono text-[#758196]">
                        Queued
                      </span>
                    )}

                    {isFailed && (
                      <button
                        type="button"
                        onClick={onRetry}
                        className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#B42318] hover:bg-[#B42318] text-white flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw size={11} />
                        <span>Retry</span>
                      </button>
                    )}
                  </div>

                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Bottom Guarantee Note */}
      <div className="mt-4 pt-3 border-t border-[#E6E1EC] flex items-center justify-between text-xs text-[#758196]">
        <div className="flex items-center gap-1.5">
          <ShieldCheck size={14} className="text-[#18794E]" />
          <span>Zero hallucinations: outputs checked against exact glyphs</span>
        </div>
        <span className="font-mono text-[11px] text-[#758196]">
          TLS 1.3 Verified
        </span>
      </div>

    </div>
  );
}

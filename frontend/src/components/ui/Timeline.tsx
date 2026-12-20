"use client";

import React from "react";
import { Check, Clock, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TimelineMilestone {
  id: string;
  month: string;
  title: string;
  description: string;
  status: "completed" | "in_progress" | "upcoming";
  skills?: string[];
  deliverable?: string;
}

export interface TimelineProps {
  milestones: TimelineMilestone[];
  onSelectMilestone?: (id: string) => void;
  className?: string;
}

export function Timeline({
  milestones,
  onSelectMilestone,
  className,
}: TimelineProps) {
  return (
    <div className={cn("relative pl-6 sm:pl-8 space-y-8 text-left", className)}>
      {/* Continuous Vertical Timeline Line */}
      <div className="absolute top-3 bottom-3 left-2.5 sm:left-3.5 w-0.5 bg-[#E6E1F6] -z-0" />

      {milestones.map((item, idx) => {
        const isCompleted = item.status === "completed";
        const isInProgress = item.status === "in_progress";

        return (
          <div
            key={item.id}
            onClick={() => onSelectMilestone && onSelectMilestone(item.id)}
            className={cn(
              "relative group transition-all",
              onSelectMilestone && "cursor-pointer"
            )}
          >
            {/* Timeline Node Icon */}
            <div
              className={cn(
                "absolute -left-[27px] sm:-left-[31px] top-1 w-6 h-6 rounded-full flex items-center justify-center font-bold text-[11px] border-2 z-10 transition-transform group-hover:scale-110",
                isCompleted
                  ? "bg-[#12A36B] text-white border-[#12A36B]"
                  : isInProgress
                  ? "bg-[#5B3DF5] text-white border-[#5B3DF5] ring-4 ring-[#E8DFF0]"
                  : "bg-[#FFFFFF] text-[#625D7E] border-[#E6E1F6]"
              )}
            >
              {isCompleted ? (
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              ) : isInProgress ? (
                <Clock className="w-3 h-3" />
              ) : (
                idx + 1
              )}
            </div>

            {/* Milestone Card */}
            <div className="p-5 rounded-[18px] bg-[#FFFFFF] border border-[#E6E1F6] shadow-xs group-hover:border-[#5B3DF5]/40 group-hover:shadow-sm transition-all space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5B3DF5]">
                  {item.month}
                </span>
                <span
                  className={cn(
                    "text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase",
                    isCompleted
                      ? "bg-[#E6F7F0] text-[#12A36B]"
                      : isInProgress
                      ? "bg-[#E8DFF0] text-[#5B3DF5]"
                      : "bg-[#FFFFFF] text-[#625D7E]"
                  )}
                >
                  {item.status.replace("_", " ")}
                </span>
              </div>

              <h4 className="text-base font-bold text-[#1A1535] m-0">
                {item.title}
              </h4>

              <p className="text-xs text-[#625D7E] leading-relaxed m-0">
                {item.description}
              </p>

              {item.skills && item.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.skills.map((s, i) => (
                    <span
                      key={i}
                      className="text-[10.5px] px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#5B3DF5] font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}

              {item.deliverable && (
                <div className="text-[11px] font-mono text-[#12A36B] pt-1">
                  Deliverable: {item.deliverable}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Timeline;


"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

export interface ThreadStep {
  id: string;
  label: string;
  description?: string;
  href?: string;
  status: "complete" | "active" | "upcoming";
  accentColor?: string;
}

export interface CareerThreadProps {
  steps?: ThreadStep[];
  currentStepId?: string;
  orientation?: "horizontal" | "vertical";
  variant?: "stepper" | "connector" | "compact";
  className?: string;
  onStepClick?: (step: ThreadStep) => void;
}

const DEFAULT_CAREER_STAGES: ThreadStep[] = [
  { id: "resume", label: "Resume", description: "ATS Diagnostic", href: "/resume", status: "complete", accentColor: "#5F4A8B" },
  { id: "career", label: "Career", description: "Role Radar", href: "/career", status: "active", accentColor: "#5F4A8B" },
  { id: "jobs", label: "Jobs", description: "Matched Openings", href: "/jobs", status: "upcoming", accentColor: "#10B981" },
  { id: "interview", label: "Interview", description: "Practice Arena", href: "/interview", status: "upcoming", accentColor: "#C98A1B" },
  { id: "learning", label: "Learning", description: "Growth Plan", href: "/learning", status: "upcoming", accentColor: "#7A4FC2" },
];

/**
 * Hirevix. Signature Career Thread
 * Visually connects sections/steps with wine stroke thread and stage nodes.
 */
export function CareerThread({
  steps = DEFAULT_CAREER_STAGES,
  currentStepId,
  orientation = "horizontal",
  variant = "stepper",
  className = "",
  onStepClick,
}: CareerThreadProps) {
  const shouldReduceMotion = useReducedMotion();

  if (variant === "connector") {
    // Pure landing page section connector line
    return (
      <div className={`relative flex items-center justify-center my-8 ${className}`}>
        <div className="w-full max-w-xl h-[2px] bg-[#E8DFF0] relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#5F4A8B] via-[#5F4A8B] to-[#E6E1EC]"
            initial={shouldReduceMotion ? { width: "100%" } : { width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
          />
        </div>
        <div className="absolute w-3 h-3 rounded-full bg-[#5F4A8B] border-2 border-[#FFFFFF] shadow-sm" />
      </div>
    );
  }

  if (orientation === "vertical") {
    return (
      <div className={`relative pl-6 space-y-6 ${className}`}>
        {/* Continuous Vertical Wine Thread Line */}
        <div className="absolute left-2.5 top-3 bottom-3 w-[2px] bg-[#E8DFF0]">
          <motion.div
            className="w-full bg-[#5F4A8B] origin-top"
            initial={shouldReduceMotion ? { height: "100%" } : { height: "0%" }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
          />
        </div>

        {steps.map((step, idx) => {
          const isComplete = step.status === "complete";
          const isActive = step.status === "active" || step.id === currentStepId;
          const nodeColor = step.accentColor || "#5F4A8B";

          const content = (
            <div className="flex items-start gap-3 group text-left">
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0 transition-all z-10 ${
                  isComplete
                    ? "bg-[#5F4A8B] text-white ring-4 ring-[#F7F5F2]"
                    : isActive
                    ? "bg-[#FFFFFF] border-2 text-[#28252D] ring-4 ring-[#F7F5F2]"
                    : "bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]"
                }`}
                style={isActive ? { borderColor: nodeColor } : {}}
              >
                {isComplete ? <Check className="w-3 h-3 stroke-[2.5]" /> : idx + 1}
              </div>

              <div className="flex-1 -mt-0.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`font-sans text-sm font-semibold transition-colors ${
                      isActive ? "text-[#28252D]" : isComplete ? "text-[#7E778B]" : "text-[#575163]"
                    }`}
                  >
                    {step.label}
                  </span>
                  {isActive && (
                    <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#28252D]">
                      Active
                    </span>
                  )}
                </div>
                {step.description && (
                  <p className="text-xs text-[#575163] mt-0.5 font-sans">
                    {step.description}
                  </p>
                )}
              </div>
            </div>
          );

          if (step.href) {
            return (
              <Link
                key={step.id}
                href={step.href}
                className="block no-underline"
                onClick={() => onStepClick?.(step)}
              >
                {content}
              </Link>
            );
          }

          return (
            <div key={step.id} onClick={() => onStepClick?.(step)}>
              {content}
            </div>
          );
        })}
      </div>
    );
  }

  // Horizontal Stepper
  return (
    <div className={`relative w-full ${className}`}>
      {/* Background Thread */}
      <div className="absolute top-4 left-6 right-6 h-[2px] bg-[#E8DFF0] hidden sm:block">
        <motion.div
          className="h-full bg-gradient-to-r from-[#000000] via-[#5F4A8B] to-[#E6E1EC]"
          initial={shouldReduceMotion ? { width: "100%" } : { width: "0%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 relative z-10">
        {steps.map((step, idx) => {
          const isComplete = step.status === "complete";
          const isActive = step.status === "active" || step.id === currentStepId;
          const nodeColor = step.accentColor || "#5F4A8B";

          const element = (
            <div
              className={`flex flex-col items-center text-center p-2 rounded-xl transition-all cursor-pointer ${
                isActive ? "bg-[#FFFFFF] shadow-navy-sm border border-[#E6E1EC]" : "hover:bg-[#FFFFFF]"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-transform ${
                  isComplete
                    ? "bg-[#5F4A8B] text-white"
                    : isActive
                    ? "bg-[#FFFFFF] text-[#28252D] ring-4 ring-[#F7F5F2]"
                    : "bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC]"
                }`}
                style={isActive ? { borderColor: nodeColor, borderWidth: 2 } : {}}
              >
                {isComplete ? <Check className="w-4 h-4 stroke-[2.5]" /> : idx + 1}
              </div>

              <span
                className={`font-sans text-xs font-semibold mt-2 ${
                  isActive ? "text-[#28252D]" : isComplete ? "text-[#7E778B]" : "text-[#575163]"
                }`}
              >
                {step.label}
              </span>

              {step.description && (
                <span className="text-[11px] text-[#575163] font-sans mt-0.5 line-clamp-1">
                  {step.description}
                </span>
              )}
            </div>
          );

          if (step.href) {
            return (
              <Link key={step.id} href={step.href} className="no-underline">
                {element}
              </Link>
            );
          }

          return (
            <div key={step.id} onClick={() => onStepClick?.(step)}>
              {element}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CareerThread;

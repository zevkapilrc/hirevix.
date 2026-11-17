"use client";

import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StepItem {
  id: string | number;
  label: string;
  description?: string;
}

export interface StepIndicatorProps {
  steps: StepItem[];
  currentStep: number;
  className?: string;
  onStepClick?: (stepIndex: number) => void;
}

export function StepIndicator({
  steps,
  currentStep,
  className,
  onStepClick,
}: StepIndicatorProps) {
  return (
    <div className={cn("w-full py-4 select-none", className)}>
      <div className="flex items-center justify-between relative">
        {/* Continuous Connecting Line Behind Steps */}
        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-0.5 bg-[#E6E1F6] dark:bg-[#2A2254] -z-0" />

        {steps.map((step, idx) => {
          const isCompleted = idx < currentStep;
          const isCurrent = idx === currentStep;
          const isUpcoming = idx > currentStep;

          return (
            <div
              key={step.id}
              onClick={() => isCompleted && onStepClick && onStepClick(idx)}
              className={cn(
                "relative z-10 flex flex-col items-center text-center group",
                isCompleted && onStepClick && "cursor-pointer"
              )}
            >
              <div
                className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all border-2",
                  isCompleted &&
                    "bg-[#12A36B] text-white border-[#12A36B] shadow-xs",
                  isCurrent &&
                    "bg-[#5B3DF5] text-white border-[#5B3DF5] ring-4 ring-[#EFEAFF] dark:ring-[#211B44] shadow-sm",
                  isUpcoming &&
                    "bg-white dark:bg-[#15112B] text-[#625D7E] border-[#E6E1F6] dark:border-[#2A2254]"
                )}
              >
                {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : idx + 1}
              </div>

              <span
                className={cn(
                  "text-xs font-semibold mt-2 max-w-[100px] leading-tight transition-colors",
                  isCurrent
                    ? "text-[#5B3DF5] dark:text-[#A78BFA]"
                    : isCompleted
                    ? "text-[#1A1535] dark:text-[#F6F4FF]"
                    : "text-[#625D7E] dark:text-[#9E98C2]"
                )}
              >
                {step.label}
              </span>

              {step.description && (
                <span className="text-[10px] text-[#625D7E] mt-0.5 hidden sm:inline">
                  {step.description}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StepIndicator;


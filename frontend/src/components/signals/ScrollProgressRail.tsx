"use client";

import React from "react";

export interface ScrollStep {
  id: string;
  number: number;
  label: string;
}

export interface ScrollProgressRailProps {
  steps: ScrollStep[];
  activeStepIndex: number;
  onStepClick?: (index: number) => void;
  className?: string;
}

export function ScrollProgressRail({
  steps,
  activeStepIndex,
  onStepClick,
  className = "",
}: ScrollProgressRailProps) {
  const progressPercent = steps.length > 1
    ? (activeStepIndex / (steps.length - 1)) * 100
    : 0;

  return (
    <div className={`relative flex flex-col items-center py-4 ${className}`} aria-label="Step progress rail">
      {/* Background vertical rail */}
      <div className="absolute top-4 bottom-4 w-0.5 bg-[#DDE4EE] left-1/2 -translate-x-1/2" />

      {/* Active Azure fill line following scroll/step */}
      <div
        className="absolute top-4 w-0.5 bg-[#5F4A8B] left-1/2 -translate-x-1/2 transition-all duration-500 ease-out"
        style={{ height: `${progressPercent}%` }}
      />

      {/* Nodes per step */}
      <div className="relative flex flex-col justify-between h-full gap-12 z-10">
        {steps.map((step, idx) => {
          const isActive = idx === activeStepIndex;
          const isCompleted = idx < activeStepIndex;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onStepClick?.(idx)}
              className="flex items-center gap-3 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B] rounded-full p-0.5"
              aria-current={isActive ? "step" : undefined}
            >
              {/* Node Circle */}
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 border-2 ${
                  isActive
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-subtle scale-110"
                    : isCompleted
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                    : "bg-[#FFFFFF] text-[#575163] border-[#DDE4EE] group-hover:border-[#AFC0D9]"
                }`}
              >
                <span>{step.number}</span>
              </div>

              {/* Step Label */}
              <span
                className={`hidden md:block text-xs font-sans font-semibold tracking-wide transition-colors ${
                  isActive
                    ? "text-[#28252D]"
                    : isCompleted
                    ? "text-[#0E1B2C]"
                    : "text-[#575163]"
                }`}
              >
                {step.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}


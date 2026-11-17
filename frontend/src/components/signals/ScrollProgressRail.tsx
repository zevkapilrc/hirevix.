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
        className="absolute top-4 w-0.5 bg-[#1F6FEB] left-1/2 -translate-x-1/2 transition-all duration-500 ease-out"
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
              className="flex items-center gap-3 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6FEB] rounded-full p-0.5"
              aria-current={isActive ? "step" : undefined}
            >
              {/* Node Circle */}
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 border-2 ${
                  isActive
                    ? "bg-[#6941F5] text-white border-[#1F6FEB] shadow-subtle scale-110"
                    : isCompleted
                    ? "bg-[#1F6FEB] text-white border-[#1F6FEB]"
                    : "bg-white text-[#51607A] border-[#DDE4EE] group-hover:border-[#AFC0D9]"
                }`}
              >
                <span>{step.number}</span>
              </div>

              {/* Step Label */}
              <span
                className={`hidden md:block text-xs font-sans font-semibold tracking-wide transition-colors ${
                  isActive
                    ? "text-[#17143F]"
                    : isCompleted
                    ? "text-[#0E1B2C]"
                    : "text-[#51607A]"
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


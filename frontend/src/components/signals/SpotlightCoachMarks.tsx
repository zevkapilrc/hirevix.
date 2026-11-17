"use client";

import React, { useState, useEffect } from "react";
import { X, ArrowRight, ArrowLeft } from "lucide-react";

export interface CoachMarkStep {
  targetSelector?: string;
  title: string;
  description: string;
  position?: "bottom" | "top" | "center";
}

export interface SpotlightCoachMarksProps {
  tourId: string;
  steps: CoachMarkStep[];
  onComplete?: () => void;
  forceOpen?: boolean;
}

export function SpotlightCoachMarks({
  tourId,
  steps,
  onComplete,
  forceOpen = false,
}: SpotlightCoachMarksProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
      return;
    }
    const hasSeen = localStorage.getItem(`hirevix_tour_seen_${tourId}`);
    if (!hasSeen) {
      setIsOpen(true);
    }
  }, [tourId, forceOpen]);

  const handleFinish = () => {
    localStorage.setItem(`hirevix_tour_seen_${tourId}`, "true");
    setIsOpen(false);
    onComplete?.();
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinish();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!isOpen) return;
      if (e.key === "Escape") handleFinish();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handleBack();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, currentStep]);

  if (!isOpen || steps.length === 0) return null;

  const step = steps[currentStep];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="coach-mark-title"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-[#6941F5]/60 backdrop-blur-xs animate-fade-in"
    >
      <div className="relative w-full max-w-md bg-white rounded-[20px] border border-[#DDE4EE] p-6 shadow-modal text-left animate-scale-in">
        {/* Header with counter and close */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1F6FEB]">
            Step {currentStep + 1} of {steps.length}
          </span>
          <button
            type="button"
            onClick={handleFinish}
            className="text-[#51607A] hover:text-[#0E1B2C] p-1 rounded focus-visible:ring-2 focus-visible:ring-[#1F6FEB]"
            aria-label="Skip tour"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content */}
        <h3 id="coach-mark-title" className="font-heading font-semibold text-base sm:text-lg text-[#0E1B2C] mb-2 leading-snug">
          {step.title}
        </h3>
        <p className="text-xs sm:text-sm font-sans text-[#51607A] leading-relaxed mb-6">
          {step.description}
        </p>

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-[#DDE4EE]">
          <button
            type="button"
            onClick={handleFinish}
            className="text-xs font-sans font-medium text-[#51607A] hover:text-[#0E1B2C] focus-visible:outline-none"
          >
            Skip Tour
          </button>

          <div className="flex items-center gap-2">
            {currentStep > 0 && (
              <button
                type="button"
                onClick={handleBack}
                className="px-3 py-1.5 rounded-btn border border-[#DDE4EE] text-xs font-semibold text-[#0E1B2C] hover:bg-[#F4F7FB] focus-visible:ring-2 focus-visible:ring-[#1F6FEB] inline-flex items-center gap-1"
              >
                <ArrowLeft size={13} />
                <span>Back</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-1.5 rounded-btn bg-[#1F6FEB] hover:bg-[#1558C0] text-xs font-semibold text-white focus-visible:ring-2 focus-visible:ring-[#1F6FEB] focus-visible:ring-offset-1 inline-flex items-center gap-1 shadow-subtle"
            >
              <span>{currentStep === steps.length - 1 ? "Finish" : "Next"}</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


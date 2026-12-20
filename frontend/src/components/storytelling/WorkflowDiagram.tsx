"use client";

import React from "react";
import Link from "next/link";
import { DirectionalConnector } from "./DirectionalConnector";
import { LucideIcon, ArrowRight, CheckCircle2 } from "lucide-react";

export interface WorkflowStep {
  id: string;
  stepNumber: number | string;
  title: string;
  subtitle?: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
  active?: boolean;
  completed?: boolean;
  href?: string;
}

export interface WorkflowDiagramProps {
  title?: string;
  subtitle?: string;
  steps: WorkflowStep[];
  currentStepId?: string;
  layout?: "horizontal" | "vertical";
  className?: string;
}

/**
 * WorkflowDiagram
 * Reusable, responsive process diagram showing multi-step workflows with intentional directional connectors.
 * Connects desktop horizontally and stacks vertically on mobile with full accessibility.
 */
export function WorkflowDiagram({
  title,
  subtitle,
  steps,
  currentStepId,
  layout = "horizontal",
  className = "",
}: WorkflowDiagramProps) {
  return (
    <div className={`w-full ${className}`}>
      {(title || subtitle) && (
        <div className="mb-8 text-center max-w-2xl mx-auto space-y-1.5">
          {title && (
            <h3 className="font-display font-black text-2xl sm:text-3xl text-[#17143F] tracking-tight m-0">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-sm sm:text-base text-[#51607A] leading-relaxed m-0">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* Steps Flow Container */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 relative">
        {steps.map((step, idx) => {
          const isCurrent = currentStepId ? step.id === currentStepId : step.active;
          const isLast = idx === steps.length - 1;
          const Icon = step.icon;

          return (
            <React.Fragment key={step.id}>
              {/* Step Card */}
              <div
                className={`flex-1 p-5 rounded-2xl border transition-all text-left relative flex flex-col justify-between ${
                  isCurrent
                    ? "bg-[#FFFFFF] border-[#5F4A8B] shadow-soft-sm ring-1 ring-[#5F4A8B]"
                    : step.completed
                    ? "bg-[#FFFFFF] border-[#10B981]/30"
                    : "bg-[#FFFFFF] border-[#E8DFF0] hover:border-[#5F4A8B]/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold ${
                        isCurrent
                          ? "bg-[#5F4A8B] text-white"
                          : step.completed
                          ? "bg-[#EBF7F0] text-[#10B981]"
                          : "bg-[#FFFFFF] text-[#51607A]"
                      }`}
                    >
                      {step.completed ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10.5px] font-semibold text-[#51607A]">
                        0{step.stepNumber}
                      </span>
                      {step.badge && (
                        <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B]">
                          {step.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  <h4 className="font-bold text-sm text-[#17143F] tracking-tight leading-snug m-0">
                    {step.title}
                  </h4>
                  {step.subtitle && (
                    <div className="font-medium text-xs text-[#5F4A8B] mt-0.5">
                      {step.subtitle}
                    </div>
                  )}
                  <p className="text-xs text-[#51607A] leading-relaxed mt-2 m-0">
                    {step.description}
                  </p>
                </div>

                {step.href && (
                  <div className="mt-4 pt-3 border-t border-[#E8DFF0]">
                    <Link
                      href={step.href}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#5F4A8B] hover:text-[#49376F] no-underline group"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Connecting Connector (Horizontal on desktop, vertical on mobile) */}
              {!isLast && (
                <>
                  {/* Desktop horizontal arrow */}
                  <div className="hidden lg:flex items-center justify-center shrink-0">
                    <DirectionalConnector direction="horizontal" variant="subtle" />
                  </div>
                  {/* Mobile vertical arrow */}
                  <div className="flex lg:hidden justify-center py-1">
                    <DirectionalConnector direction="vertical" variant="subtle" />
                  </div>
                </>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

export default WorkflowDiagram;

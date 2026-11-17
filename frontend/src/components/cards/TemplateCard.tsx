"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, ArrowRight, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { TiltedCard } from "@/src/components/rb";

export interface ResumeTemplate {
  id: string;
  name: string;
  category: string;
  atsScore: number;
  popularFor: string[];
  colors: string[];
  isAtsSafe: boolean;
  isPopular?: boolean;
}

export interface TemplateCardProps {
  template: ResumeTemplate;
  onSelect?: (templateId: string, color: string) => void;
  className?: string;
}

export function TemplateCard({ template, onSelect, className }: TemplateCardProps) {
  const [selectedColor, setSelectedColor] = useState(template.colors[0] || "#B42318");
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={cn(
        "group relative flex flex-col rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] overflow-hidden",
        "transition-all duration-300 shadow-soft hover:shadow-hover hover:border-[var(--wine-200)]",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Visual A4 Stage with 3D Tilt */}
      <div className="relative p-5 sm:p-6 bg-[var(--surface-alt)] flex items-center justify-center overflow-hidden border-b border-[var(--hairline)]">
        {/* Subtle dot pattern background */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(var(--text-3) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />

        {/* ATS-Safe Badge */}
        {template.isAtsSafe && (
          <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--status-success-bg)] border border-[var(--status-success)]/20 shadow-soft">
            <ShieldCheck size={14} strokeWidth={1.5} className="text-[var(--status-success)]" />
            <span className="font-mono text-[11px] font-medium text-[var(--status-success)]">
              {template.atsScore}% ATS safe
            </span>
          </div>
        )}

        {/* Popular Tag */}
        {template.isPopular && (
          <div className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-[var(--wine-600)] text-white font-mono text-[10px] font-medium tracking-wider uppercase shadow-soft">
            Popular
          </div>
        )}

        {/* Miniature A4 Document Simulation inside TiltedCard */}
        <TiltedCard
          maxTilt={6}
          scale={1.02}
          className="w-full max-w-[210px] cursor-pointer"
        >
          <div 
            className="w-full aspect-[210/297] bg-[var(--surface)] rounded-lg shadow-soft border border-[var(--hairline)] p-3.5 flex flex-col justify-between transition-transform duration-300 group-hover:scale-[1.02]"
          >
            {/* Miniature Resume Header */}
            <div>
              <div 
                className="h-1.5 w-1/3 rounded-full mb-1.5 transition-colors duration-200"
                style={{ backgroundColor: selectedColor }}
              />
              <div className="h-1 w-2/3 bg-[var(--hairline)] rounded-full mb-3" />

              {/* Miniature Body Lines */}
              <div className="space-y-1.5 mb-3">
                <div className="h-1 w-1/4 bg-[var(--text-3)]/40 rounded-full" />
                <div className="h-0.5 w-full bg-[var(--hairline)] rounded-full" />
                <div className="h-0.5 w-5/6 bg-[var(--hairline)] rounded-full" />
                <div className="h-0.5 w-4/5 bg-[var(--hairline)] rounded-full" />
              </div>

              {/* Clean Single-Column ATS Body */}
              <div className="space-y-1.5 pt-1">
                <div className="h-1 w-1/3 bg-[var(--text-3)]/40 rounded-full" />
                <div className="h-0.5 w-full bg-[var(--hairline)] rounded-full" />
                <div className="h-0.5 w-full bg-[var(--hairline)] rounded-full" />
                <div className="h-0.5 w-3/4 bg-[var(--hairline)] rounded-full" />
                <div className="h-0.5 w-5/6 bg-[var(--hairline)] rounded-full" />
              </div>
            </div>

            {/* Bottom Footer Accent */}
            <div className="pt-2 border-t border-[var(--hairline)] flex justify-between items-center">
              <div className="h-0.5 w-1/4 bg-[var(--hairline)] rounded-full" />
              <div 
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: selectedColor }}
              />
            </div>
          </div>
        </TiltedCard>

        {/* Hover Action Overlay */}
        <div
          className={cn(
            "absolute inset-0 bg-black/40 backdrop-blur-[6px] flex items-center justify-center gap-2 transition-opacity duration-200 z-20",
            isHovered ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          )}
        >
          <Link
            href={`/resume/builder?template=${template.id}&color=${encodeURIComponent(selectedColor)}`}
            className="px-4 py-2 rounded-full bg-[var(--wine-600)] text-white text-xs font-medium shadow-soft hover:bg-[var(--wine-700)] transition-colors flex items-center gap-1.5 no-underline cursor-pointer min-h-[36px]"
          >
            <span>Use template</span>
            <ArrowRight size={13} strokeWidth={1.5} />
          </Link>
          <Link
            href={`/resume/preview?template=${template.id}`}
            className="p-2 rounded-full bg-white/90 text-[var(--text-1)] hover:bg-white transition-colors shadow-soft"
            title="Preview template"
          >
            <Eye size={15} strokeWidth={1.5} className="text-[var(--text-1)]" />
          </Link>
        </div>
      </div>

      {/* Card Info and Customizer */}
      <div className="p-5 flex flex-col justify-between flex-1 space-y-3">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-semibold text-base text-[var(--text-1)] tracking-tight">
              {template.name}
            </h4>
            <span className="font-mono text-[11px] font-medium text-[var(--text-3)] uppercase">
              {template.category}
            </span>
          </div>

          {/* Role tags */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {template.popularFor.map((role) => (
              <span
                key={role}
                className="text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--surface-alt)] text-[var(--text-2)] border border-[var(--hairline)]"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        {/* Color Palette Selector Dots */}
        <div className="pt-2.5 border-t border-[var(--hairline)] flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-[var(--text-3)] mr-1">Palette:</span>
            {template.colors.map((color) => {
              const isSelected = selectedColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => {
                    setSelectedColor(color);
                    onSelect?.(template.id, color);
                  }}
                  className={cn(
                    "w-4 h-4 rounded-full transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wine-500)]",
                    isSelected ? "scale-125 ring-2 ring-offset-1 ring-[var(--wine-600)]" : "hover:scale-110"
                  )}
                  style={{ backgroundColor: color }}
                  aria-label={`Select color ${color}`}
                />
              );
            })}
          </div>

          <Link
            href={`/resume/builder?template=${template.id}&color=${encodeURIComponent(selectedColor)}`}
            className="text-xs font-medium text-[var(--wine-600)] hover:text-[var(--wine-700)] inline-flex items-center gap-1 no-underline"
          >
            <span>Edit</span>
            <ArrowRight size={13} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TemplateCard;

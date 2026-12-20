"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  accentBg: string; // e.g. "bg-[#FFFFFF]"
  accentBorder: string; // e.g. "border-[#5F4A8B]/20"
  accentInk: string; // e.g. "text-[#5F4A8B]"
  icon: React.ReactNode;
  tag: string;
  title: string;
  description: string;
  preview?: React.ReactNode;
  className?: string;
}

export function FeatureCard({
  accentBg,
  accentBorder,
  accentInk,
  icon,
  tag,
  title,
  description,
  preview,
  className,
}: FeatureCardProps) {
  return (
    <div
      className={cn(
        "rounded-[14px] p-6 border transition-all duration-200 ease-out flex flex-col justify-between text-left hover:-translate-y-1 hover:shadow-md",
        accentBg,
        accentBorder,
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] shadow-xs flex items-center justify-center shrink-0">
            {icon}
          </div>
          <span
            className={cn(
              "font-mono text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#FFFFFF]/70 border border-white/90",
              accentInk
            )}
          >
            {tag}
          </span>
        </div>

        <h3 className="font-ui text-lg font-bold text-[#28252D] mb-1.5 leading-snug">
          {title}
        </h3>
        <p className="font-ui text-xs text-[#7E778B] leading-relaxed mb-4">
          {description}
        </p>
      </div>

      {preview && <div className="mt-2 pt-3 border-t border-black/5">{preview}</div>}
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { FeaturedAction, FeaturedTemplatePreview } from "../types";

interface FeaturedMenuCardProps {
  action: FeaturedAction;
  onActionClick?: () => void;
  className?: string;
}

export function FeaturedMenuCard({
  action,
  onActionClick,
  className = "",
}: FeaturedMenuCardProps) {
  const templates = action.templates || [];
  const [selectedIdx, setSelectedIdx] = useState(0);

  const activeTemplate: FeaturedTemplatePreview | null =
    templates.length > 0 ? templates[selectedIdx] : null;

  const currentImage = activeTemplate ? activeTemplate.image : action.image;
  const currentTitle = activeTemplate ? activeTemplate.name : action.title;
  const currentSubtitle = activeTemplate
    ? activeTemplate.tagline || action.subtitle
    : action.subtitle;
  const currentBadge = activeTemplate ? activeTemplate.badge : action.badge;
  const currentHref = activeTemplate ? activeTemplate.href : action.ctaHref;

  return (
    <div
      className={`relative overflow-hidden rounded-[14px] bg-[#FFFCF7] border border-[#E7E3F5] p-3.5 sm:p-4 transition-all duration-200 hover:border-[#E7E3F5] hover:shadow-xs group ${className}`}
    >
      {/* ── Left Deep Plum Accent Bar ── */}
      <div className="absolute left-0 top-0 bottom-0 w-[3.5px] bg-[#6941F5] rounded-l" />

      {/* Top Template Selector Tabs (interactive preview of Hirevix resume templates) */}
      {templates.length > 1 && (
        <div className="flex items-center gap-1.5 mb-3 pl-1 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B6585] mr-1 shrink-0">
            Hirevix Templates:
          </span>
          {templates.map((tpl, idx) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              onMouseEnter={() => setSelectedIdx(idx)}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all shrink-0 cursor-pointer ${
                selectedIdx === idx
                  ? "bg-[#6941F5] text-[#FFFCF7] shadow-2xs"
                  : "bg-[#FFFCF7] text-[#6B6585] hover:text-[#1B1535] hover:bg-[#EEE9E0] border border-[#E7E3F5]"
              }`}
            >
              {tpl.name}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 pl-1">
        <div className="flex items-center gap-3.5 min-w-0">
          {currentImage && (
            <div className="shrink-0 w-16 h-22 sm:w-20 sm:h-28 rounded-xl border border-[#E7E3F5] bg-[#FFFCF7] overflow-hidden shadow-sm group-hover:scale-[1.04] transition-transform duration-200 relative">
              <img
                src={currentImage}
                alt={currentTitle}
                className="w-full h-full object-cover object-top bg-[#FFFCF7]"
                loading="eager"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none rounded-xl" />
            </div>
          )}
          <div className="space-y-0.5 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="w-5 h-5 rounded-full bg-[#E7E3F5] text-[#17143F] flex items-center justify-center shrink-0">
                <Sparkles size={11} strokeWidth={2.4} />
              </span>
              <span className="text-[13.5px] font-bold text-[#1B1535] tracking-tight">
                {currentTitle}
              </span>
              {currentBadge && (
                <span className="text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-[#FFFCF7] text-[#17143F] border border-[#E7E3F5] shadow-2xs">
                  {currentBadge}
                </span>
              )}
            </div>
            <p className="text-[12px] text-[#6B6585] font-normal leading-relaxed pl-7">
              {currentSubtitle}
            </p>
          </div>
        </div>

        <Link
          href={currentHref}
          onClick={onActionClick}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto px-4 py-2 rounded-[9px] bg-[#6941F5] hover:bg-[#1B1535] active:bg-[#0B1D33] text-[#FFFCF7] text-[12px] font-semibold tracking-tight transition-all duration-150 shadow-2xs no-underline shrink-0 group/btn"
        >
          <span>{action.ctaLabel}</span>
          <ArrowRight
            size={12}
            className="transition-transform duration-150 group-hover/btn:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  );
}

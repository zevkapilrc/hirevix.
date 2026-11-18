"use client";

import React, { useState } from "react";
import { Star, ChevronDown, ChevronUp } from "lucide-react";

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  avatarUrl?: string;
  rating: number;
  content: string;
  verifiedTargetRole?: string;
}

interface TestimonialsSectionProps {
  testimonials?: TestimonialItem[];
}

export function TestimonialsSection({ testimonials = [] }: TestimonialsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Hard Rule: Data-driven. Hide section if no real testimonials exist.
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="py-20 lg:py-28 bg-[var(--bg)] border-b border-[var(--hairline)] relative overflow-hidden select-none">
      
      {/* Blurred multi-tone wine/rose/sand blob backdrop */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-20 w-[420px] h-[420px] rounded-full bg-[var(--wine-400)]/20 blur-[100px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-0 w-[450px] h-[450px] rounded-full bg-[var(--accent-rose)]/25 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-20 left-1/3 w-[380px] h-[380px] rounded-full bg-[var(--accent-sand)]/30 blur-[90px] pointer-events-none"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--wine-50)] border border-[var(--hairline)] text-xs font-mono font-medium text-[var(--wine-800)] mb-3.5">
            <Star size={13} strokeWidth={1.5} className="text-[var(--wine-600)] fill-[var(--wine-600)]" />
            <span>Verified Candidate Experiences</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[var(--text-1)] tracking-tight leading-[1.12] mb-4">
            Proven outcomes across engineering &amp; leadership.
          </h2>

          {/* Overall Rating Chip */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface)] border border-[var(--hairline)] shadow-soft text-xs text-[var(--text-1)]">
            <div className="flex gap-0.5 text-[var(--status-warning)]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={13} fill="currentColor" />
              ))}
            </div>
            <span className="font-semibold font-mono">4.9 / 5.0</span>
            <span className="text-[var(--text-3)]">&bull; Verified placement outcomes</span>
          </div>
        </div>

        {/* Staggered Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          {testimonials.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            const isLong = item.content.length > 180;
            const displayContent = isExpanded || !isLong
              ? item.content
              : `${item.content.slice(0, 180)}...`;

            return (
              <div
                key={item.id}
                className={`p-6 sm:p-7 rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] shadow-soft hover:shadow-hover transition-all duration-300 flex flex-col justify-between text-left ${
                  idx % 2 === 1 ? "md:translate-y-4" : ""
                }`}
              >
                <div>
                  <div className="flex items-center gap-1 text-[var(--status-warning)] mb-3">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed m-0">
                    &ldquo;{displayContent}&rdquo;
                  </p>

                  {isLong && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      className="mt-2 text-xs font-semibold text-[var(--wine-600)] hover:text-[var(--wine-700)] inline-flex items-center gap-1 cursor-pointer border-none bg-transparent p-0"
                    >
                      <span>{isExpanded ? "Show less" : "Read more"}</span>
                      {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    </button>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--hairline)] flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[var(--text-1)]">
                      {item.author}
                    </div>
                    <div className="text-[11px] text-[var(--text-3)]">
                      {item.role} &bull; {item.company}
                    </div>
                  </div>
                  {item.verifiedTargetRole && (
                    <span className="text-[10px] font-mono font-medium text-[var(--status-success)] bg-[var(--status-success-bg)] px-2.5 py-0.5 rounded-full">
                      {item.verifiedTargetRole}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default TestimonialsSection;

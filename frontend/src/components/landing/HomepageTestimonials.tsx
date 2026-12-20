"use client";

import React from "react";
import { SoftBlobLight } from "@/src/components/ui/SoftBlobLight";
import { ReviewCard } from "@/src/components/ui/ReviewCard";
import { RatingSummaryCard } from "@/src/components/ui/RatingSummaryCard";
import { ReviewCtaCard } from "@/src/components/ui/ReviewCtaCard";
import { REVIEWS_DATA } from "@/src/data/reviews";

export default function HomepageTestimonials() {
  if (!REVIEWS_DATA || REVIEWS_DATA.length === 0) {
    return null;
  }

  // Staggered column distribution
  const col1Reviews = [REVIEWS_DATA[0], REVIEWS_DATA[3]].filter(Boolean);
  const col2Review = REVIEWS_DATA[1];
  const col3Reviews = [REVIEWS_DATA[2], REVIEWS_DATA[4]].filter(Boolean);

  return (
    <SoftBlobLight variant="center" className="py-24 sm:py-28 border-b border-[#E6E1EC]">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-xs font-mono font-semibold uppercase tracking-wider text-[#28252D] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
            <span>Verified Candidate Intelligence</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#28252D] tracking-tight leading-[1.12] mb-4">
            Trusted by{" "}
            <span className="text-[#28252D] italic font-serif">students</span>{" "}
            &amp; early-career professionals
          </h2>

          <p className="font-ui text-base sm:text-lg text-[#7E778B] leading-relaxed max-w-xl mx-auto">
            From filtered-out resumes on Workday and Greenhouse to confirmed onsite interviews at tier-1 technology teams.
          </p>
        </div>

        {/* ── Desktop: 3-Column Staggered Grid (Offsets: 0 / +48px / +16px) ── */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 items-start">
          {/* Column 1 (Offset: 0px) */}
          <div className="flex flex-col gap-6">
            {col1Reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          {/* Column 2 (Offset: +48px, Center Column with Rating Summary & CTA Card) */}
          <div className="flex flex-col gap-6 pt-12">
            <RatingSummaryCard />
            {col2Review && <ReviewCard review={col2Review} />}
            <ReviewCtaCard />
          </div>

          {/* Column 3 (Offset: +16px) */}
          <div className="flex flex-col gap-6 pt-4">
            {col3Reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>

        {/* ── Mobile: Scroll-Snap Carousel (Single Column Horizontal Snap) ── */}
        <div className="md:hidden -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-6 no-scrollbar">
          <div className="snap-center shrink-0 w-[85vw] max-w-[320px]">
            <RatingSummaryCard />
          </div>
          {REVIEWS_DATA.map((review) => (
            <div key={review.id} className="snap-center shrink-0 w-[85vw] max-w-[320px]">
              <ReviewCard review={review} className="h-full" />
            </div>
          ))}
          <div className="snap-center shrink-0 w-[85vw] max-w-[320px]">
            <ReviewCtaCard className="h-full" />
          </div>
        </div>
      </div>
    </SoftBlobLight>
  );
}

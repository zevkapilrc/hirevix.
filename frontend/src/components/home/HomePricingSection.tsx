"use client";

import React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Shield01Icon } from "@hugeicons/core-free-icons";
import { Pricing6 } from "@/src/components/blocks/pricing-6";
import { AnimatedContent } from "@/src/components/ui/AnimatedContent";

/**
 * HomePricingSection - Transparent SaaS Pricing in Forest Green (#6D44B8), Mist (#F7F5F2), and Brushed Brass.
 */
export function HomePricingSection() {
  return (
    <section
      id="pricing"
      data-testid="pricing6-section"
      className="relative overflow-hidden border-b border-[#E6E1EC] bg-[#FFFFFF] py-10 sm:py-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent distance={32} duration={0.65} ease="power3.out" threshold={0.12} className="mb-6 sm:mb-10 max-w-xl space-y-2.5 text-left">
          <div className="type-tech-label font-mono inline-flex items-center gap-2 rounded-full border border-[#EDE3AE] bg-[#FEF8D4] px-3 py-1 text-[11px] font-normal uppercase tracking-[0.12em] text-[#4A3D18]">
            <HugeiconsIcon icon={Shield01Icon} size={14} strokeWidth={1.8} className="text-[#6D44B8]" />
            <span>Transparent Pricing</span>
          </div>
          <h2 className="m-0 type-section-heading font-heading text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#28252D] sm:text-[40px]">
            Simple pricing for every stage
          </h2>
          <p className="m-0 text-base leading-[1.55] text-[#575163]">
            Start free with core A4 authoring and baseline ATS checks. Upgrade cleanly when you need unlimited tailoring and mock loops.
          </p>
        </AnimatedContent>

        <Pricing6 showBillingToggle showTrustBadges />
      </div>
    </section>
  );
}

export default HomePricingSection;

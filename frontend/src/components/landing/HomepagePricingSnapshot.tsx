"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

export default function HomepagePricingSnapshot() {
  const [isAnnual, setIsAnnual] = useState(false);

  const proPrice = isAnnual ? "₹199" : "₹99";
  const proBilled = isAnnual ? "billed ₹199 annually (save 83%)" : "billed ₹99 monthly (30 days access)";

  return (
    <section className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E7E3F5] select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#5B3FD9] bg-[#F3EFFF] px-3.5 py-1 rounded-full border border-[#E9E2FF] inline-block mb-3 shadow-xs">
            Simple, Transparent Pricing
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1B1535] leading-tight mb-3">
            Fair pricing for every career move.
          </h2>
          <p className="font-ui text-base sm:text-lg text-[#6B6585] leading-relaxed">
            Free forever to build and audit. Upgrade to Pro for unlimited AI tailoring and interview arena simulations.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="mt-7 inline-flex items-center gap-2 p-1.5 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] shadow-xs">
            <button
              type="button"
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-1.5 rounded-full text-xs font-ui font-semibold transition-all cursor-pointer ${
                !isAnnual
                  ? "bg-[#FFFFFF] text-[#1B1535] shadow-xs border border-[#E7E3F5]"
                  : "text-[#6B6585] hover:text-[#1B1535] border-transparent"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-1.5 rounded-full text-xs font-ui font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                isAnnual
                  ? "bg-[#5B3FD9] text-white shadow-xs"
                  : "text-[#6B6585] hover:text-[#1B1535]"
              }`}
            >
              <span>Annual</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${isAnnual ? "bg-[#3A2692] text-white" : "bg-[#F0FDF4] text-[#16A34A]"}`}>
                Best Value
              </span>
            </button>
          </div>
        </div>

        {/* 2 Plan Cards: Free vs Pro */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto items-stretch text-left">
          
          {/* ── CARD 1: Free Candidate ── */}
          <div className="group p-8 sm:p-9 bg-[#FFFFFF] border border-slate-200 rounded-[22px] flex flex-col justify-between hover:border-[#CCB8C0] shadow-xs hover:shadow-sm transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-ui font-bold text-navy-900 m-0">Free Candidate</h3>
                <span className="text-xs font-mono font-medium px-2.5 py-0.5 rounded-full bg-[#FAF8FF] text-[#6B6585] border border-slate-200">
                  Tier 0
                </span>
              </div>

              <div className="flex items-baseline gap-1 mb-2">
                <span className="font-display text-4xl sm:text-5xl font-bold text-navy-900">
                  ₹0
                </span>
                <span className="font-ui text-xs text-[#6B6585]">forever</span>
              </div>

              <p className="text-xs font-ui text-[#6B6585] leading-relaxed mb-6 m-0">
                Essential tools to build ATS-safe resumes and audit baseline compliance.
              </p>

              {/* Feature Checklist */}
              <div className="space-y-3 mb-8 pt-6 border-t border-slate-200">
                {[
                  "3 diagnostic ATS audits per month",
                  "1 active resume document in cloud",
                  "Access to all 15+ ATS templates",
                  "Standard vector PDF exports",
                  "Basic Google XYZ metric formulas",
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5 text-xs font-ui text-navy-900">
                    <Check className="w-4 h-4 text-[#3F6B50] shrink-0" strokeWidth={2} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/resume/analyze" className="no-underline mt-auto">
              <Button size="md" variant="secondary" className="w-full">
                Get started free
              </Button>
            </Link>
          </div>

          {/* ── CARD 2: Pro Career OS ── */}
          <div className="p-8 sm:p-9 bg-[#FFFFFF] border-2 border-[#5B3FD9] rounded-[22px] flex flex-col justify-between h-full relative select-none shadow-md hover:shadow-lg transition-all duration-300">
            {/* "Most Popular" Pill */}
            <div className="absolute -top-3.5 right-6 z-10">
              <span className="px-3 py-1 rounded-full bg-[#5B3FD9] text-white text-[11px] font-mono font-semibold tracking-wider uppercase shadow-xs">
                Most Popular
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-ui font-bold text-[#1B1535] m-0">Pro Career OS</h3>
                <span className="text-xs font-mono font-medium px-2.5 py-0.5 rounded-full bg-[#FAF8FF] text-[#5B3FD9] border border-[#E7E3F5]">
                  Full Access
                </span>
              </div>

              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-display text-4xl sm:text-5xl font-bold text-[#1B1535]">
                  {proPrice}
                </span>
                <span className="font-ui text-xs text-[#6B6585]">/ month</span>
              </div>
              <span className="text-[11px] font-mono text-[#6B6585] block mb-4">
                {proBilled}
              </span>

              <p className="text-xs font-ui text-[#6B6585] leading-relaxed mb-6 m-0">
                Unlimited AI optimization, interview arena simulations, and job match telemetry.
              </p>

              {/* Feature Checklist */}
              <div className="space-y-3 mb-8 pt-6 border-t border-[#E7E3F5]">
                {[
                  "Unlimited 28-point ATS scans and fixes",
                  "Unlimited custom resume versions",
                  "Full Interview Arena with voice STAR feedback",
                  "Requisition-level job matching and tailoring",
                  "Priority candidate support with UPI payments",
                ].map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5 text-xs font-ui text-[#1B1535]">
                    <Check className="w-4 h-4 text-[#16A34A] shrink-0" strokeWidth={2} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto">
              <Link href={isAnnual ? "/pricing?cycle=annual" : "/pricing?cycle=monthly"} className="no-underline">
                <Button size="md" variant="primary" className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Upgrade to Pro
                </Button>
              </Link>
              <span className="text-[11px] font-mono text-[#6B6585] text-center block mt-2.5">
                Instant UPI (GPay, PhonePe, Paytm) &bull; Cancel anytime
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

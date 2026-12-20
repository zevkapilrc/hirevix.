"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  DollarSign,
  TrendingUp,
  Award,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

interface TrackData {
  name: string;
  baseSalaries: number[]; // [0-2 yrs, 3-5 yrs, 6-9 yrs, 10+ yrs]
  optimizedBonus: number[]; // salary increase when using Hirevix.
}

const ROLES: TrackData[] = [
  {
    name: "Software & Cloud Engineer",
    baseSalaries: [900000, 1500000, 2400000, 3600000],
    optimizedBonus: [350000, 600000, 950000, 1400000]
  },
  {
    name: "AI/ML Systems Engineer",
    baseSalaries: [1200000, 1800000, 2800000, 4200000],
    optimizedBonus: [450000, 750000, 1200000, 1800000]
  },
  {
    name: "Product & Growth Manager",
    baseSalaries: [1000000, 1600000, 2500000, 3500000],
    optimizedBonus: [350000, 600000, 900000, 1300000]
  },
  {
    name: "Financial Analyst / Quant",
    baseSalaries: [900000, 1400000, 2200000, 3200000],
    optimizedBonus: [300000, 500000, 800000, 1200000]
  },
  {
    name: "Core & Robotics Engineer",
    baseSalaries: [850000, 1350000, 2100000, 3000000],
    optimizedBonus: [300000, 500000, 750000, 1100000]
  }
];

const EXP_LEVELS = [
  { label: "Entry (0-2 Yrs)", idx: 0 },
  { label: "Mid-Level (3-5 Yrs)", idx: 1 },
  { label: "Senior (6-9 Yrs)", idx: 2 },
  { label: "Staff (10+ Yrs)", idx: 3 },
];

export default function SalaryRoiCalculator() {
  const [selectedRoleIdx, setSelectedRoleIdx] = useState<number>(0);
  const [selectedExpIdx, setSelectedExpIdx] = useState<number>(1);

  const currentRole = ROLES[selectedRoleIdx];
  const currentBase = currentRole.baseSalaries[selectedExpIdx];
  const currentBonus = currentRole.optimizedBonus[selectedExpIdx];
  const targetTotalComp = currentBase + currentBonus;

  const formatLPA = (val: number) => `₹${(val / 100000).toFixed(1)} LPA`;

  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] text-[#28252D] relative border-t border-[#E6E1EC]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8DFF0] border border-sage-200 text-forest-700 text-[11px] font-bold uppercase tracking-wider mx-auto shadow-xs">
            <DollarSign size={13} className="text-forest-600" />
            <span>Interactive Compensation &amp; ROI Simulator</span>
          </div>

          <h2 className="font-heading text-[28px] sm:text-[40px] font-bold tracking-tight text-[#28252D] leading-tight">
            Calculate Your Projected <br className="hidden sm:inline" />
            <span className="text-[#28252D]">Career &amp; Compensation Lift.</span>
          </h2>

          <p className="text-sm text-[#575163] leading-relaxed">
            See how precision STAR quantification, 28-point ATS compliance, and rubric-backed interview simulations translate into measurable financial upside.
          </p>
        </div>

        {/* Main Calculator Card */}
        <div className="bg-[#FFFFFF] rounded-[14px] border border-[#E6E1EC] shadow-xs p-6 sm:p-10 w-full max-w-[1720px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Inputs Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Target Role Track */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#575163]">
                1. Select Target Track:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ROLES.map((role, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedRoleIdx(idx)}
                    className={`p-3 rounded-[10px] text-left text-xs font-bold transition-all cursor-pointer ${
                      selectedRoleIdx === idx
                        ? "bg-[#E6ECF7] text-[#28252D] border border-[#C5D3E8] shadow-xs"
                        : "bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#28252D] border border-[#E6E1EC]"
                    }`}
                  >
                    {role.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Experience Level */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#575163]">
                2. Select Experience Tier:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {EXP_LEVELS.map((exp) => (
                  <button
                    key={exp.idx}
                    onClick={() => setSelectedExpIdx(exp.idx)}
                    className={`p-2.5 rounded-[10px] text-center text-xs font-semibold transition-all cursor-pointer ${
                      selectedExpIdx === exp.idx
                        ? "bg-[#5F4A8B] text-white shadow-xs border border-[#5F4A8B]"
                        : "bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#575163] border border-[#E6E1EC]"
                    }`}
                  >
                    {exp.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Expected Multipliers Strip */}
            <div className="grid grid-cols-3 gap-3 pt-3">
              <div className="p-3 bg-[#FFFFFF] rounded-[10px] border border-[#E6E1EC] text-center">
                <span className="text-[10px] font-mono font-semibold text-[#575163] uppercase">Callback Boost</span>
                <div className="font-heading text-lg font-bold text-[#28252D] mt-0.5">3.4x</div>
              </div>
              <div className="p-3 bg-[#FFFFFF] rounded-[10px] border border-[#E6E1EC] text-center">
                <span className="text-[10px] font-mono font-semibold text-[#575163] uppercase">ATS Pass Rate</span>
                <div className="font-heading text-lg font-bold text-[#15803D] mt-0.5">99.4%</div>
              </div>
              <div className="p-3 bg-[#FFFFFF] rounded-[10px] border border-[#E6E1EC] text-center">
                <span className="text-[10px] font-mono font-semibold text-[#575163] uppercase">Offer Velocity</span>
                <div className="font-heading text-lg font-bold text-[#B7791F] mt-0.5">28 Days</div>
              </div>
            </div>

          </div>

          {/* Right Projected Output Column */}
          <div className="lg:col-span-5 bg-[#E6ECF7] p-6 sm:p-8 rounded-[12px] border border-[#C5D3E8] shadow-xs flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#28252D] bg-[#FFFFFF] border border-[#C5D3E8] px-2.5 py-1 rounded-full shadow-2xs">
                Estimated Compensation Delta
              </span>

              <div>
                <div className="text-xs text-[#575163] font-medium">Projected Annual Upside:</div>
                <div className="font-heading text-3xl sm:text-4xl font-bold text-[#B7791F] tracking-tight leading-none mt-1">
                  +{formatLPA(currentBonus)}
                </div>
                <div className="text-[11px] text-[#575163] mt-1">
                  per year in base salary &amp; bonus optimization
                </div>
              </div>

              <div className="p-3.5 bg-[#FFFFFF] rounded-[10px] border border-[#E6E1EC] space-y-2 text-xs shadow-2xs">
                <div className="flex justify-between text-[#575163]">
                  <span>Market Baseline:</span>
                  <span className="font-semibold text-[#28252D]">{formatLPA(currentBase)}</span>
                </div>
                <div className="flex justify-between text-[#15803D] font-semibold">
                  <span>Hirevix. Verified Lift:</span>
                  <span>+{formatLPA(currentBonus)}</span>
                </div>
                <div className="pt-2 border-t border-[#E6E1EC] flex justify-between font-bold text-xs text-[#28252D]">
                  <span>Target Compensation:</span>
                  <span className="text-[#B7791F]">{formatLPA(targetTotalComp)}</span>
                </div>
              </div>
            </div>

            <Link
              href="/resume-ai"
              className="hirevix-btn-primary w-full h-[44px] text-xs font-semibold text-center no-underline justify-center"
            >
              Unlock This Compensation Bracket
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}

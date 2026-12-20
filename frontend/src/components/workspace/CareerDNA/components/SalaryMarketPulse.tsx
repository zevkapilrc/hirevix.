"use client";

import React from "react";
import Link from "next/link";
import {
  DollarSign,
  TrendingUp,
  MapPin,
  Globe,
  Flame,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  Briefcase,
  Building2,
} from "lucide-react";

interface SalaryMarketPulseProps {
  targetRole: string;
  salaryMin?: string;
  salaryMedian?: string;
  salaryMax?: string;
  salaryDrivers: string[];
  salaryBoosters: string[];
  hiringDemandTier: "High" | "Surge" | "Moderate";
  openRolesCount: number;
  locationBreakdown: Array<{ city: string; count: number }>;
  remoteCount: number;
}

export function SalaryMarketPulse({
  targetRole,
  salaryMin = "₹6L",
  salaryMedian = "₹10L",
  salaryMax = "₹18L",
  salaryDrivers,
  salaryBoosters,
  hiringDemandTier = "High",
  openRolesCount = 240,
  locationBreakdown,
  remoteCount = 112,
}: SalaryMarketPulseProps) {
  const defaultLocations =
    locationBreakdown && locationBreakdown.length > 0
      ? locationBreakdown
      : [
          { city: "Bengaluru", count: 142 },
          { city: "Hyderabad", count: 86 },
          { city: "Pune", count: 64 },
          { city: "Delhi-NCR", count: 58 },
          { city: "Chennai", count: 42 },
        ];

  return (
    <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#28252D] mb-1">
            <DollarSign size={13} />
            <span>Market Value &amp; Geography</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#090D16] tracking-tight m-0">
            Salary Intelligence &amp; Market Pulse
          </h2>
          <p className="text-xs text-[#7E778B] mt-1 m-0">
            Real-time compensation benchmarks and geographic hiring liquidity for <strong>{targetRole}</strong>.
          </p>
        </div>

        <span className="text-[11px] font-bold text-[#7E778B] bg-[#F7F5F2] px-3 py-1.5 rounded-xl border border-[#E6E1EC] self-start sm:self-auto">
          Market Estimate Calibration
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Salary Radar */}
        <div className="lg:col-span-6 space-y-5 p-6 rounded-3xl bg-[#F7F5F2] border border-slate-200/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DollarSign size={16} className="text-[#287A55]" />
              <h3 className="text-base font-black text-[#28252D] m-0">
                Estimated Salary Range
              </h3>
            </div>
            <span className="text-[10px] font-bold text-[#7E778B] uppercase">
              Annual CTC (LPA)
            </span>
          </div>

          {/* Salary Slider Graphic */}
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-[10px] font-bold text-[#7E778B] uppercase">Entry Tier</div>
                <div className="text-base font-black text-[#575163]">{salaryMin} LPA</div>
              </div>

              <div className="text-center">
                <div className="text-[10px] font-bold text-forest-700 uppercase">Median Market</div>
                <div className="text-2xl font-black text-[#28252D]">{salaryMedian} LPA</div>
              </div>

              <div className="text-right">
                <div className="text-[10px] font-bold text-[#7E778B] uppercase">Senior Peak</div>
                <div className="text-base font-black text-[#287A55]">{salaryMax} LPA</div>
              </div>
            </div>

            {/* Slider bar */}
            <div className="relative w-full h-3 bg-[#FFFFFF] rounded-full overflow-hidden">
              <div className="absolute left-[15%] right-[20%] h-full bg-gradient-to-r from-[#B39A72] via-[#000000] to-[#16A34A] rounded-full" />
            </div>

            <div className="text-[11px] text-[#7E778B] text-center font-medium">
              Your estimated entry/mid market value: <strong>{salaryMin} - {salaryMedian} LPA</strong>
            </div>
          </div>

          {/* Drivers vs Boosters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5">
              <div className="font-bold text-[#575163] flex items-center gap-1">
                <CheckCircle2 size={13} className="text-emerald-600" />
                <span>Key Salary Drivers:</span>
              </div>
              <div className="text-[11px] text-[#7E778B] leading-relaxed">
                {salaryDrivers.length > 0
                  ? salaryDrivers.slice(0, 3).join(", ")
                  : "Verified technical core, degree foundation, and project delivery."}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5">
              <div className="font-bold text-[#5F4A8B] flex items-center gap-1">
                <Sparkles size={13} className="text-forest-600" />
                <span>Comp Booster Skills:</span>
              </div>
              <div className="text-[11px] text-[#7E778B] leading-relaxed">
                {salaryBoosters.length > 0
                  ? salaryBoosters.slice(0, 3).join(", ")
                  : "System architecture, production deployment, and cloud tooling."}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Market Demand & Geographic Hubs */}
        <div className="lg:col-span-6 space-y-5 p-6 rounded-3xl bg-[#F7F5F2] border border-slate-200/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame size={16} className="text-emerald-600" />
              <h3 className="text-base font-black text-[#28252D] m-0">
                Geographic Opportunity Distribution
              </h3>
            </div>

            <span className="px-2 py-0.5 rounded-md bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6] text-[11px] font-bold">
              {hiringDemandTier} Hiring Surge
            </span>
          </div>

          {/* Remote Opportunities Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-50 to-[#FFFFFF] border border-sage-200/80 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#E8DFF0] text-forest-700">
                <Globe size={18} />
              </div>
              <div>
                <div className="text-xs font-bold text-[#5F4A8B] uppercase tracking-wider">
                  Remote &amp; Hybrid Liquidity
                </div>
                <div className="text-sm font-black text-[#28252D]">
                  {remoteCount}+ Remote Openings Available
                </div>
              </div>
            </div>

            <Link
              href={`/jobs?q=${encodeURIComponent(targetRole)}&remote=true`}
              className="px-3 py-1.5 rounded-xl bg-sage-700 hover:bg-sage-800 text-white text-xs font-bold transition flex items-center gap-1 no-underline shadow-2xs shrink-0"
            >
              <span>View Remote</span>
              <ArrowUpRight size={12} />
            </Link>
          </div>

          {/* Top Location Hubs List */}
          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#7E778B]">
              Top Geographic Tech &amp; Corporate Hubs
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {defaultLocations.map((loc, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-[#FFFFFF] border border-slate-200/80 text-center space-y-1 shadow-2xs"
                >
                  <div className="text-xs font-bold text-[#575163] flex items-center justify-center gap-1">
                    <MapPin size={12} className="text-[#28252D]" />
                    <span>{loc.city}</span>
                  </div>
                  <div className="text-sm font-black text-[#28252D]">
                    {loc.count} jobs
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

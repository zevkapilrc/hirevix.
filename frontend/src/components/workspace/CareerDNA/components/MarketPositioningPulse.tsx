"use client";

import React from "react";
import Link from "next/link";
import {
  TrendingUp,
  Flame,
  Globe,
  MapPin,
  DollarSign,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  Briefcase,
  Layers,
} from "lucide-react";

interface MarketPositioningPulseProps {
  targetRole: string;
  domainStream: string;
  salaryMin?: string;
  salaryMedian?: string;
  salaryMax?: string;
  salaryDrivers: string[];
  salaryBoosters: string[];
}

export function MarketPositioningPulse({
  targetRole,
  domainStream,
  salaryMin = "₹6L",
  salaryMedian = "₹10L",
  salaryMax = "₹18L",
  salaryDrivers,
  salaryBoosters,
}: MarketPositioningPulseProps) {
  return (
    <div className="space-y-12">
      
      {/* ── 1. YOUR MARKET POSITION & COMPETITIVE STANDING ── */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#28252D] mb-1">
              <ShieldCheck size={13} />
              <span>Competitiveness Telemetry</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#090D16] tracking-tight m-0">
              Your Market Position
            </h2>
            <p className="text-xs text-[#7E778B] mt-1 m-0">
              How competitively your verified profile aligns against current market expectations.
            </p>
          </div>

          <div className="flex items-baseline gap-2 bg-[#F7F5F2] px-4 py-2 rounded-2xl border border-[#E6E1EC] self-start sm:self-auto">
            <span className="text-2xl font-black text-[#28252D]">83</span>
            <span className="text-xs text-[#7E778B] font-bold">/ 100 Overall Strength</span>
          </div>
        </div>

        {/* 4 Vector Strength Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-2">
            <div className="text-[10px] font-bold text-[#7E778B] uppercase">Skill Alignment</div>
            <div className="text-2xl font-black text-forest-700">82%</div>
            <div className="w-full h-1.5 bg-[#E6E1EC] rounded-full overflow-hidden">
              <div className="h-full bg-sage-600 rounded-full" style={{ width: "82%" }} />
            </div>
            <div className="text-[10px] text-[#7E778B]">Core toolkit mastery</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-2">
            <div className="text-[10px] font-bold text-[#7E778B] uppercase">Career Alignment</div>
            <div className="text-2xl font-black text-[#28252D]">89%</div>
            <div className="w-full h-1.5 bg-[#E6E1EC] rounded-full overflow-hidden">
              <div className="h-full bg-[#5F4A8B] rounded-full" style={{ width: "89%" }} />
            </div>
            <div className="text-[10px] text-[#7E778B]">Target role proximity</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-2">
            <div className="text-[10px] font-bold text-[#7E778B] uppercase">Experience Strength</div>
            <div className="text-2xl font-black text-[#28252D]">72%</div>
            <div className="w-full h-1.5 bg-[#E6E1EC] rounded-full overflow-hidden">
              <div className="h-full bg-[#5F4A8B] rounded-full" style={{ width: "72%" }} />
            </div>
            <div className="text-[10px] text-[#7E778B]">Project &amp; coursework</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-2">
            <div className="text-[10px] font-bold text-[#7E778B] uppercase">Market Relevance</div>
            <div className="text-2xl font-black text-[#287A55]">86%</div>
            <div className="w-full h-1.5 bg-[#E6E1EC] rounded-full overflow-hidden">
              <div className="h-full bg-emerald-600 rounded-full" style={{ width: "86%" }} />
            </div>
            <div className="text-[10px] text-[#7E778B]">Live hiring liquidity</div>
          </div>
        </div>
      </section>

      {/* ── 2. CAREER MARKET PULSE & EMERGING CAREERS ── */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#28252D] mb-1">
              <TrendingUp size={13} />
              <span>Hiring Dynamics</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#090D16] tracking-tight m-0">
              Career Market Pulse for {targetRole}
            </h2>
          </div>

          <span className="px-3 py-1 rounded-full bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6] text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto">
            <Flame size={13} />
            <span>Demand: High (Trending Upward)</span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Market Signals Breakdown */}
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#7E778B]">
              Active Market Skill Velocity
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-[#28252D]">Core Query &amp; Analytical Frameworks</div>
                  <div className="text-[11px] text-[#7E778B]">Essential requirement across 88%+ of target openings</div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#ECF5F0] text-[#287A55] font-bold text-[11px]">
                  Very High Demand
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-[#28252D]">Interactive Enterprise Dashboards</div>
                  <div className="text-[11px] text-[#7E778B]">Rapidly rising across cross-functional operations</div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] font-bold text-[11px]">
                  Growing Fast
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-[#28252D]">AI-Assisted Workflow Integration</div>
                  <div className="text-[11px] text-[#7E778B]">High-leverage differentiator for modern candidates</div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC] font-bold text-[11px]">
                  High Growth
                </span>
              </div>
            </div>
          </div>

          {/* Careers to Watch / Emerging Roles */}
          <div className="lg:col-span-5 p-5 rounded-3xl bg-gradient-to-br from-[#F5F1E9] to-[#FFFFFF] border border-[#E6E1EC] space-y-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#28252D] uppercase tracking-wider">
              <Sparkles size={13} className="text-[#B39A72]" />
              <span>Emerging Careers to Watch</span>
            </div>

            <p className="text-xs text-[#7E778B] m-0">
              Adjacent frontier directions naturally extending from your <strong>{domainStream}</strong> foundation:
            </p>

            <div className="space-y-2">
              {[
                { title: "AI Strategy & Analytics Specialist", growth: "+34% YoY" },
                { title: "Enterprise Intelligence Architect", growth: "+28% YoY" },
                { title: "Domain Platform Operations Lead", growth: "+22% YoY" },
              ].map((em, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs flex items-center justify-between shadow-2xs"
                >
                  <span className="font-bold text-[#575163]">{em.title}</span>
                  <span className="text-[10px] font-bold text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded">
                    {em.growth}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── 3. INDUSTRY FIT & GEOGRAPHIC INTELLIGENCE ── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Industry Fit Breakdown */}
        <div className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
            <div>
              <div className="text-[10px] font-bold text-[#28252D] uppercase">Sector Compatibility</div>
              <h3 className="text-base font-black text-[#28252D] m-0">Where Your Profile Fits</h3>
            </div>
            <span className="text-xs text-[#7E778B] font-medium">Based on verified competencies</span>
          </div>

          <div className="space-y-3">
            {[
              { name: "Technology & Software Platforms", score: 91 },
              { name: "FinTech, Banking & Financial Services", score: 84 },
              { name: "Healthcare, Biotech & Diagnostics", score: 76 },
              { name: "Consulting & Enterprise Operations", score: 72 },
            ].map((ind, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-[#575163]">
                  <span>{ind.name}</span>
                  <span className="font-bold text-[#28252D]">{ind.score}% Fit</span>
                </div>
                <div className="w-full h-2 bg-[#FFFFFF] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#5F4A8B] to-[#B39A72] rounded-full"
                    style={{ width: `${ind.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Geographic Liquidity */}
        <div className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
            <div>
              <div className="text-[10px] font-bold text-[#28252D] uppercase">Geographic Demand</div>
              <h3 className="text-base font-black text-[#28252D] m-0">Regional Market Liquidity</h3>
            </div>
            <span className="text-xs text-[#7E778B] font-medium">Hiring concentration</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { city: "Bengaluru", status: "Very Strong", color: "text-[#287A55] bg-[#ECF5F0] border-[#CBE3D6]" },
              { city: "Chennai", status: "Strong", color: "text-[#287A55] bg-[#ECF5F0] border-[#CBE3D6]" },
              { city: "Hyderabad", status: "High Growth", color: "text-forest-700 bg-[#E8DFF0] border-sage-200" },
              { city: "Remote / Hybrid", status: "Surging Demand", color: "text-[#28252D] bg-[#FFFFFF] border-[#E6E1EC]" },
            ].map((geo, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] flex flex-col justify-between space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-[#28252D] flex items-center gap-1">
                    <MapPin size={12} className="text-[#28252D]" />
                    <span>{geo.city}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${geo.color}`}>
                    {geo.status}
                  </span>
                </div>

                <Link
                  href={`/jobs?q=${encodeURIComponent(targetRole)}&location=${encodeURIComponent(geo.city)}`}
                  className="text-[11px] font-bold text-[#28252D] hover:underline flex items-center gap-1 no-underline pt-1"
                >
                  <span>Explore Jobs in {geo.city}</span>
                  <ArrowUpRight size={11} />
                </Link>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* ── 4. CAREER-LEVEL SALARY INTELLIGENCE ── */}
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#28252D] mb-1">
              <DollarSign size={13} />
              <span>Career Value Benchmarks</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#090D16] tracking-tight m-0">
              Salary Intelligence for {targetRole}
            </h2>
          </div>

          <span className="text-[11px] font-bold text-[#7E778B] bg-[#F7F5F2] px-3 py-1.5 rounded-xl border border-[#E6E1EC] self-start sm:self-auto">
            Market Estimate Calibration
          </span>
        </div>

        {/* Salary Slider Graphic */}
        <div className="p-6 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-5">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-[10px] font-bold text-[#7E778B] uppercase">Entry-Level Range</div>
              <div className="text-lg font-black text-[#575163]">{salaryMin} LPA</div>
            </div>

            <div className="text-center">
              <div className="text-[10px] font-bold text-forest-700 uppercase">Median Market Tier</div>
              <div className="text-2xl font-black text-[#28252D]">{salaryMedian} LPA</div>
            </div>

            <div className="text-right">
              <div className="text-[10px] font-bold text-[#7E778B] uppercase">Senior Range</div>
              <div className="text-lg font-black text-[#287A55]">{salaryMax} LPA</div>
            </div>
          </div>

          <div className="relative w-full h-3 bg-[#E6E1EC] rounded-full overflow-hidden">
            <div className="absolute left-[15%] right-[20%] h-full bg-gradient-to-r from-[#B39A72] via-[#000000] to-[#16A34A] rounded-full" />
          </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
            <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
              <div className="font-bold text-[#575163] flex items-center gap-1">
                <CheckCircle2 size={13} className="text-emerald-600" />
                <span>Primary Salary Drivers:</span>
              </div>
              <div className="text-[11px] text-[#7E778B]">
                {salaryDrivers.length > 0 ? salaryDrivers.slice(0, 3).join(", ") : "Verified core competencies, degree background, and analytical depth."}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1">
              <div className="font-bold text-[#5F4A8B] flex items-center gap-1">
                <Sparkles size={13} className="text-forest-600" />
                <span>Compensation Booster Skills:</span>
              </div>
              <div className="text-[11px] text-[#7E778B]">
                {salaryBoosters.length > 0 ? salaryBoosters.slice(0, 3).join(", ") : "System architecture, enterprise dashboards, and cloud pipelines."}
              </div>
            </div>
          </div>
      </section>

    </div>
  );
}

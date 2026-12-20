"use client";

import React, { useState } from "react";
import { DollarSign, TrendingUp } from "lucide-react";
import {
  VisualizationCard,
  ChartHeader,
  PremiumLineChart,
  HIREVIX_VIZ_PALETTE,
} from "@/src/components/visualizations";

type CountryKey = "india" | "us" | "uk" | "germany" | "singapore" | "uae";

interface CountryConfig {
  name: string;
  flag: string;
  currencySymbol: string;
  unit: string;
  data: Array<{
    stage: string;
    role: string;
    min: number;
    avg: number;
    max: number;
    displayMin: string;
    displayAvg: string;
    displayMax: string;
    equity: string;
  }>;
}

const COUNTRY_DATA: Record<CountryKey, CountryConfig> = {
  india: {
    name: "India",
    flag: "🇮🇳",
    currencySymbol: "₹",
    unit: "LPA",
    data: [
      { stage: "Current", role: "AI / DS Student", min: 4, avg: 6, max: 8, displayMin: "₹4L", displayAvg: "₹6L", displayMax: "₹8L", equity: "None" },
      { stage: "0-2 Yrs", role: "AI Engineer", min: 10, avg: 14, max: 20, displayMin: "₹10L", displayAvg: "₹14L", displayMax: "₹20L", equity: "₹1-3L ESOPs" },
      { stage: "2-4 Yrs", role: "ML Engineer", min: 16, avg: 22, max: 30, displayMin: "₹16L", displayAvg: "₹22L", displayMax: "₹30L", equity: "₹3-6L ESOPs" },
      { stage: "4-7 Yrs", role: "Senior AI Engineer", min: 26, avg: 34, max: 48, displayMin: "₹26L", displayAvg: "₹34L", displayMax: "₹48L", equity: "₹8-15L ESOPs" },
      { stage: "7-10 Yrs", role: "AI Systems Architect", min: 42, avg: 55, max: 75, displayMin: "₹42L", displayAvg: "₹55L", displayMax: "₹75L", equity: "₹15-30L ESOPs" },
      { stage: "10+ Yrs", role: "Head of AI / CAIO", min: 65, avg: 90, max: 130, displayMin: "₹65L", displayAvg: "₹90L", displayMax: "₹1.3Cr+", equity: "₹30-60L+ Equity" },
    ],
  },
  us: {
    name: "United States",
    flag: "🇺🇸",
    currencySymbol: "$",
    unit: "k/yr",
    data: [
      { stage: "Current", role: "Junior / Entry", min: 60, avg: 75, max: 90, displayMin: "$60k", displayAvg: "$75k", displayMax: "$90k", equity: "None" },
      { stage: "0-2 Yrs", role: "AI Engineer", min: 120, avg: 145, max: 180, displayMin: "$120k", displayAvg: "$145k", displayMax: "$180k", equity: "$20-40k RSU" },
      { stage: "2-4 Yrs", role: "ML Engineer", min: 145, avg: 175, max: 215, displayMin: "$145k", displayAvg: "$175k", displayMax: "$215k", equity: "$40-70k RSU" },
      { stage: "4-7 Yrs", role: "Senior AI Engineer", min: 180, avg: 225, max: 290, displayMin: "$180k", displayAvg: "$225k", displayMax: "$290k", equity: "$70-120k RSU" },
      { stage: "7-10 Yrs", role: "AI Systems Architect", min: 240, avg: 310, max: 420, displayMin: "$240k", displayAvg: "$310k", displayMax: "$420k", equity: "$120-200k RSU" },
      { stage: "10+ Yrs", role: "Head of AI / CAIO", min: 350, avg: 450, max: 650, displayMin: "$350k", displayAvg: "$450k", displayMax: "$650k+", equity: "$200-450k+ Equity" },
    ],
  },
  uk: {
    name: "United Kingdom",
    flag: "🇬🇧",
    currencySymbol: "£",
    unit: "k/yr",
    data: [
      { stage: "Current", role: "Graduate / Entry", min: 32, avg: 40, max: 48, displayMin: "£32k", displayAvg: "£40k", displayMax: "£48k", equity: "None" },
      { stage: "0-2 Yrs", role: "AI Engineer", min: 55, avg: 72, max: 95, displayMin: "£55k", displayAvg: "£72k", displayMax: "£95k", equity: "£10-20k Equity" },
      { stage: "2-4 Yrs", role: "ML Engineer", min: 70, avg: 90, max: 115, displayMin: "£70k", displayAvg: "£90k", displayMax: "£115k", equity: "£20-35k Equity" },
      { stage: "4-7 Yrs", role: "Senior AI Engineer", min: 95, avg: 125, max: 165, displayMin: "£95k", displayAvg: "£125k", displayMax: "£165k", equity: "£35-65k Equity" },
      { stage: "7-10 Yrs", role: "AI Systems Architect", min: 130, avg: 170, max: 230, displayMin: "£130k", displayAvg: "£170k", displayMax: "£230k", equity: "£65-110k Equity" },
      { stage: "10+ Yrs", role: "Head of AI / CAIO", min: 180, avg: 240, max: 350, displayMin: "£180k", displayAvg: "£240k", displayMax: "£350k+", equity: "£100-250k+ Equity" },
    ],
  },
  germany: {
    name: "Germany / EU",
    flag: "🇩🇪",
    currencySymbol: "€",
    unit: "k/yr",
    data: [
      { stage: "Current", role: "Junior Analyst", min: 45, avg: 52, max: 60, displayMin: "€45k", displayAvg: "€52k", displayMax: "€60k", equity: "None" },
      { stage: "0-2 Yrs", role: "AI Engineer", min: 65, avg: 80, max: 100, displayMin: "€65k", displayAvg: "€80k", displayMax: "€100k", equity: "€8-15k Bonus" },
      { stage: "2-4 Yrs", role: "ML Engineer", min: 80, avg: 98, max: 125, displayMin: "€80k", displayAvg: "€98k", displayMax: "€125k", equity: "€15-30k Bonus" },
      { stage: "4-7 Yrs", role: "Senior AI Engineer", min: 105, avg: 130, max: 170, displayMin: "€105k", displayAvg: "€130k", displayMax: "€170k", equity: "€30-55k Bonus" },
      { stage: "7-10 Yrs", role: "AI Systems Architect", min: 140, avg: 180, max: 240, displayMin: "€140k", displayAvg: "€180k", displayMax: "€240k", equity: "€50-90k Bonus" },
      { stage: "10+ Yrs", role: "Head of AI / CAIO", min: 190, avg: 260, max: 360, displayMin: "€190k", displayAvg: "€260k", displayMax: "€360k+", equity: "€80-180k+ Equity" },
    ],
  },
  singapore: {
    name: "Singapore",
    flag: "🇸🇬",
    currencySymbol: "S$",
    unit: "k/yr",
    data: [
      { stage: "Current", role: "Entry Level", min: 50, avg: 65, max: 80, displayMin: "S$50k", displayAvg: "S$65k", displayMax: "S$80k", equity: "None" },
      { stage: "0-2 Yrs", role: "AI Engineer", min: 90, avg: 120, max: 150, displayMin: "S$90k", displayAvg: "S$120k", displayMax: "S$150k", equity: "S$15-30k Bonus" },
      { stage: "2-4 Yrs", role: "ML Engineer", min: 120, avg: 155, max: 195, displayMin: "S$120k", displayAvg: "S$155k", displayMax: "S$195k", equity: "S$30-55k Bonus" },
      { stage: "4-7 Yrs", role: "Senior AI Engineer", min: 160, avg: 210, max: 275, displayMin: "S$160k", displayAvg: "S$210k", displayMax: "S$275k", equity: "S$55-95k Bonus" },
      { stage: "7-10 Yrs", role: "AI Systems Architect", min: 220, avg: 285, max: 380, displayMin: "S$220k", displayAvg: "S$285k", displayMax: "S$380k", equity: "S$90-160k Equity" },
      { stage: "10+ Yrs", role: "Head of AI / CAIO", min: 300, avg: 410, max: 550, displayMin: "S$300k", displayAvg: "S$410k", displayMax: "S$550k+", equity: "S$150-320k+ Equity" },
    ],
  },
  uae: {
    name: "UAE / Dubai",
    flag: "🇦🇪",
    currencySymbol: "AED",
    unit: "k/yr",
    data: [
      { stage: "Current", role: "Junior Technologist", min: 140, avg: 180, max: 220, displayMin: "AED 140k", displayAvg: "AED 180k", displayMax: "AED 220k", equity: "Tax Free" },
      { stage: "0-2 Yrs", role: "AI Engineer", min: 240, avg: 320, max: 420, displayMin: "AED 240k", displayAvg: "AED 320k", displayMax: "AED 420k", equity: "Tax Free + Housing" },
      { stage: "2-4 Yrs", role: "ML Engineer", min: 340, avg: 440, max: 560, displayMin: "AED 340k", displayAvg: "AED 440k", displayMax: "AED 560k", equity: "Tax Free + Bonus" },
      { stage: "4-7 Yrs", role: "Senior AI Engineer", min: 460, avg: 600, max: 780, displayMin: "AED 460k", displayAvg: "AED 600k", displayMax: "AED 780k", equity: "Tax Free + Relocation" },
      { stage: "7-10 Yrs", role: "AI Systems Architect", min: 620, avg: 820, max: 1100, displayMin: "AED 620k", displayAvg: "AED 820k", displayMax: "AED 1.1M", equity: "Executive Package" },
      { stage: "10+ Yrs", role: "Head of AI / CAIO", min: 900, avg: 1200, max: 1800, displayMin: "AED 900k", displayAvg: "AED 1.2M", displayMax: "AED 1.8M+", equity: "C-Suite Executive" },
    ],
  },
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#F2D2D2]/50 text-[#28252D] font-mono shadow-2xl space-y-1.5 text-xs">
        <div className="text-[#28252D] font-bold">{d.role} ({d.stage})</div>
        <div className="text-[#287A55] font-extrabold text-sm">
          Average: {d.displayAvg}
        </div>
        <div className="text-[#7E778B]">
          Range: {d.displayMin} - {d.displayMax}
        </div>
        <div className="text-[#5F4A8B] font-medium text-[11px] pt-0.5 border-t border-[#E6E1EC]">
          Equity / Bonus: {d.equity}
        </div>
      </div>
    );
  }
  return null;
};

export function CareerSalarySimulator() {
  const [selectedCountry, setSelectedCountry] = useState<CountryKey>("india");
  const currentConfig = COUNTRY_DATA[selectedCountry];

  return (
    <div className="relative rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-10 text-[#28252D] overflow-hidden shadow-md space-y-8">
      
      {/* Glow Effects */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-rose-100/40 rounded-full blur-3xl pointer-events-none" />

      {/* Header & Country Selector */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#E6E1EC] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECF5F0] border border-[#CBE3D6] text-[#287A55] text-xs font-mono font-bold uppercase tracking-wider mb-2">
            <DollarSign size={13} className="text-[#287A55]" />
            <span>GLOBAL COMPENSATION INTELLIGENCE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#28252D]">
            Salary Growth Simulator
          </h2>
          <p className="text-xs sm:text-sm text-[#7E778B] mt-1 max-w-xl">
            Real-world verified compensation growth trajectories across global tech markets. Reflects base pay + equity milestones rather than artificial point predictions.
          </p>
        </div>

        {/* Multi-Country Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-[#F7FAF9] border border-[#E6E1EC] shrink-0">
          {(Object.keys(COUNTRY_DATA) as CountryKey[]).map((key) => {
            const c = COUNTRY_DATA[key];
            const active = selectedCountry === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedCountry(key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 border ${
                  active
                    ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                    : "border-transparent text-[#7E778B] hover:text-[#28252D] hover:bg-[#FFFFFF]"
                }`}
              >
                <span>{c.flag}</span>
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Unified Compensation Trajectory Curve */}
      <VisualizationCard className="relative z-10" ariaLabel="Compensation Progression Curve">
        <ChartHeader
          eyebrow={`${currentConfig.name.toUpperCase()} MARKET CURVE`}
          title={`Median vs Upper-Quartile Pay (${currentConfig.unit})`}
          subtitle="Published benchmark progression by experience band."
        />
        <PremiumLineChart
          data={currentConfig.data.map((d) => ({
            label: d.stage,
            value: d.avg,
            secondary: d.max,
          }))}
          primaryLabel={`Median (${currentConfig.currencySymbol})`}
          secondaryLabel={`Upper Tier (${currentConfig.currencySymbol})`}
          valuePrefix={currentConfig.currencySymbol}
          valueSuffix={` ${currentConfig.unit}`}
          height={260}
          primaryColor={HIREVIX_VIZ_PALETTE.primary}
          secondaryColor={HIREVIX_VIZ_PALETTE.cobalt}
        />
      </VisualizationCard>

      {/* Milestone Breakdown Cards */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
        {currentConfig.data.map((item, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-2xl border transition-all text-center space-y-1.5 ${
              idx === 0
                ? "bg-[#F7FAF9] border-[#E6E1EC]"
                : idx === 1
                ? "bg-[#ECF4F1] border-[#C5DBD2]"
                : "bg-[#FFFFFF] border-[#E6E1EC]"
            }`}
          >
            <span className="type-tech-label text-[10px] font-mono text-[#7E778B] uppercase tracking-wider block">
              {item.stage}
            </span>
            <div className="font-heading text-xs font-semibold text-[#28252D] truncate">
              {item.role}
            </div>
            <div
              data-numeric="true"
              className="type-dashboard-number text-lg font-semibold text-[#5F4A8B] tabular-nums"
            >
              {item.displayAvg}
            </div>
            <div className="type-tech-label text-[10px] font-mono text-[#7E778B]">
              Range: {item.displayMin}–{item.displayMax}
            </div>
            <div className="type-tech-label text-[10px] font-mono text-[#575163] pt-1 border-t border-[#E5EEEC] truncate">
              {item.equity}
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#7E778B] font-mono pt-2">
        <span>* Reference ranges published for role trajectory modeling; actual offers vary by employer.</span>
        <span className="text-[#28252D] font-medium">Reference Dataset</span>
      </div>

    </div>
  );
}

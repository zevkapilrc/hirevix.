"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Zap, CheckCircle2, Target, Eye, Sparkles } from "lucide-react";
import { getScoreTier } from "./ScoreRing";

interface SubScoreItem {
  key: string;
  label: string;
  score: number;
  icon?: React.ElementType;
  weight?: string;
  description?: string;
}

interface AtsScoreMeterProps {
  score: number; // Overall ATS Score 0 - 100
  subScores?: {
    ats?: number;
    impact?: number;
    clarity?: number;
    structure?: number;
    keywords?: number;
    repetition?: number;
    spellingGrammar?: number;
    hrRedFlags?: number;
    discrimination?: number;
    seniority?: number;
  };
  detectedRole?: string;
  atsSoftwarePass?: {
    taleo: number;
    workday: number;
    greenhouse: number;
    lever: number;
  };
}

export function AtsScoreMeter({
  score = 88,
  subScores = {
    ats: 92,
    impact: 85,
    clarity: 90,
    structure: 88,
    keywords: 82,
    repetition: 95,
    spellingGrammar: 98,
    hrRedFlags: 94,
    discrimination: 99,
    seniority: 86,
  },
  detectedRole = "Senior Software Engineer",
  atsSoftwarePass = {
    taleo: 96,
    workday: 94,
    greenhouse: 91,
    lever: 95,
  },
}: AtsScoreMeterProps) {
  const tierInfo = getScoreTier(score);

  const getSubColor = (val: number) => {
    const tier = getScoreTier(val);
    return {
      stroke: tier.color,
      bg: tier.bgTint,
      text: val >= 90 ? "text-[#15803D]" : val >= 80 ? "text-[#17143F]" : "text-[#111827]",
      border: tier.borderTint,
    };
  };

  const subItems: SubScoreItem[] = [
    { key: "ats", label: "ATS Keyword Index", score: subScores.ats ?? 90, icon: Target, weight: "25%", description: "Match density against target JD keywords" },
    { key: "impact", label: "Quantified Impact", score: subScores.impact ?? 85, icon: Zap, weight: "20%", description: "STAR metrics and quantified business values" },
    { key: "clarity", label: "Clarity & Readability", score: subScores.clarity ?? 88, icon: Eye, weight: "15%", description: "Concise phrasing and bullet length" },
    { key: "structure", label: "Section Tree Hierarchy", score: subScores.structure ?? 92, icon: ShieldCheck, weight: "10%", description: "Standard ATS headings & section order" },
    { key: "keywords", label: "Skill DNA Coverage", score: subScores.keywords ?? 84, icon: Sparkles, weight: "10%", description: "Core frameworks and domain tools" },
    { key: "spellingGrammar", label: "Grammar & Phrasing", score: subScores.spellingGrammar ?? 97, icon: Award, weight: "10%", description: "Action verb tense and zero typos" },
    { key: "seniority", label: "Seniority & Tone", score: subScores.seniority ?? 86, icon: CheckCircle2, weight: "10%", description: "Leadership verbs and ownership scale" },
  ];

  return (
    <div className="rounded-[14px] border border-[#E7E3F5] bg-[#FFFFFF] p-6 sm:p-8 shadow-xs relative overflow-hidden text-[#111827]">
      {/* Background subtle radial glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#6941F5]/5 blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E3F5] pb-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8F7FF] border border-[#DDD6FE] text-[#6D4AFF] text-xs font-bold uppercase tracking-wider mb-2 shadow-xs">
            <span className="text-[#6D4AFF]">✦</span>
            <span>HYREVIX INTELLIGENCE ATS ENGINE</span>
          </div>
          <h2 className="font-heading text-2xl font-bold text-[#0B1220] tracking-tight">
            ATS Compatibility Score Matrix
          </h2>
          <p className="text-sm text-[#475569] mt-1">
            Calibrated against <span className="font-semibold text-[#111827]">{detectedRole}</span> screening indices.
          </p>
        </div>

        {/* Verdict Badge */}
        <div className="flex items-center gap-3">
          <div
            className="px-4 py-2 rounded-[10px] border flex items-center gap-2.5 shadow-xs"
            style={{ backgroundColor: tierInfo.bgTint, borderColor: tierInfo.borderTint }}
          >
            <Sparkles size={16} style={{ color: tierInfo.color }} />
            <div>
              <p className="text-[10px] uppercase font-mono tracking-widest text-[#51607A]">Verdict</p>
              <p className="text-sm font-bold" style={{ color: tierInfo.color }}>
                {score >= 90 ? "Elite Candidate (Top 5%)" : score >= 80 ? "Strong Competitive Match" : score >= 70 ? "Competitive Profile" : "Optimization Required"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Meter Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Animated Speedometer Gauge */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-[14px] bg-[#F8FAFC] border border-[#E7E3F5] relative">
          <div className="relative w-56 h-36 flex items-center justify-center">
            <svg className="w-56 h-56 transform -rotate-90" viewBox="0 0 160 160">
              {/* Background Arc */}
              <path
                d="M 20 80 A 60 60 0 0 1 140 80"
                fill="none"
                stroke="#E7E3F5"
                strokeWidth="14"
                strokeLinecap="round"
              />
              {/* Progress Arc */}
              <motion.path
                d="M 20 80 A 60 60 0 0 1 140 80"
                fill="none"
                stroke={tierInfo.color}
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${(score / 100) * 188.5} 188.5`}
                initial={{ strokeDasharray: "0 188.5" }}
                animate={{ strokeDasharray: `${(score / 100) * 188.5} 188.5` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </svg>

            {/* Centered Score Display */}
            <div className="absolute top-12 flex flex-col items-center text-center">
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="font-heading text-5xl font-bold tracking-tight text-[#0B1220]"
              >
                {score}
              </motion.span>
              <span
                className="text-[11px] font-bold uppercase tracking-wider mt-0.5"
                style={{ color: tierInfo.color }}
              >
                {tierInfo.tier}
              </span>
            </div>
          </div>

          {/* Score Hierarchy Scale Bar */}
          <div className="w-full mt-4 space-y-2">
            <div className="flex justify-between text-[10px] font-semibold text-[#51607A]">
              <span className="text-[#DC2626]">&lt;60 Low</span>
              <span className="text-[#B7791F]">60-69 Mod</span>
              <span className="text-[#17143F]">70-79 Good</span>
              <span className="text-[#17143F]">80-89 Strong</span>
              <span className="text-[#15803D]">90-100 Elite</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#E7E3F5] overflow-hidden flex">
              <div className="w-[60%] h-full bg-[#FECACA]" />
              <div className="w-[10%] h-full bg-[#FDE68A]" />
              <div className="w-[10%] h-full bg-[#C5D3E8]" />
              <div className="w-[10%] h-full bg-[#E6ECF7]" />
              <div className="w-[10%] h-full bg-[#BBF7D0]" />
            </div>
          </div>

          {/* ATS Software Parsers Simulation */}
          <div className="w-full mt-6 pt-5 border-t border-[#E7E3F5]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#51607A] mb-3 flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-[#17143F]" />
              Enterprise Parser Simulation
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              {[
                { name: "Taleo", val: atsSoftwarePass.taleo },
                { name: "Workday", val: atsSoftwarePass.workday },
                { name: "Greenhouse", val: atsSoftwarePass.greenhouse },
                { name: "Lever", val: atsSoftwarePass.lever },
              ].map((sw) => (
                <div key={sw.name} className="p-2.5 rounded-[10px] bg-[#FFFFFF] border border-[#E7E3F5] text-center shadow-xs">
                  <p className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wide">{sw.name}</p>
                  <p className={`text-sm font-bold mt-0.5 ${sw.val >= 90 ? "text-[#15803D]" : "text-[#111827]"}`}>{sw.val}%</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Sub-Score Breakdown */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#51607A] flex items-center gap-2">
            <Target size={14} className="text-[#17143F]" />
            Core Competency Breakdown
          </h3>

          <div className="space-y-2.5">
            {subItems.map((item, idx) => {
              const Icon = item.icon || CheckCircle2;
              const subColor = getSubColor(item.score);

              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="p-3.5 rounded-[10px] bg-[#F8FAFC] border border-[#E7E3F5] hover:border-[#E7E3F5] transition-colors duration-200 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="p-1.5 rounded-[8px] flex items-center justify-center"
                        style={{ backgroundColor: subColor.bg }}
                      >
                        <Icon size={14} style={{ color: subColor.stroke }} />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-[#111827]">{item.label}</span>
                        {item.weight && <span className="ml-2 text-[10px] text-[#94A3B8]">({item.weight})</span>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold ${subColor.text}`}>{item.score}/100</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="h-1.5 w-full bg-[#E7E3F5] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: subColor.stroke }}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.score}%` }}
                      transition={{ duration: 0.8, delay: 0.2 + idx * 0.05 }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AtsScoreMeter;

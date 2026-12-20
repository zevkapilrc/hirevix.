"use client";

import React, { useState } from "react";
import { Layers, Server, Database, Network, ShieldCheck, ArrowRight, Activity, Cpu, Sparkles } from "lucide-react";
import { SystemDesignScenario } from "../types";
import { SYSTEM_DESIGN_CATALOG } from "../data/systemDesignCatalog";

export const SystemDesignSection: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<SystemDesignScenario>(SYSTEM_DESIGN_CATALOG[0]);

  return (
    <section className="bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] p-6 sm:p-8 shadow-xs space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E3F5] pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#28252D] bg-[#5F4A8B]/8 px-2 py-0.5 rounded-full border border-[#28252D]/20">
              Distributed Systems
            </span>
            <span className="text-xs text-[#7E778B]">•</span>
            <span className="text-xs text-[#7E778B] font-semibold">Architectural Blueprints</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#575163] tracking-tight">
            System Design & Scalability Arena
          </h2>
          <p className="text-xs text-[#7E778B] mt-0.5">
            Break down real-world high-throughput architectures, capacity planning, distributed bottlenecks, and data layer tradeoffs.
          </p>
        </div>
      </div>

      {/* Scenario Switcher Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {SYSTEM_DESIGN_CATALOG.map((s) => {
          const isSelected = selectedScenario.id === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setSelectedScenario(s)}
              className={`p-4 rounded-2xl text-left border transition cursor-pointer flex flex-col justify-between space-y-2 ${
                isSelected
                  ? "bg-[#F7F5F2]/50 border-[#28252D] shadow-2xs ring-1 ring-[#28252D]/20"
                  : "bg-[#FFFFFF] border-[#E7E3F5] hover:bg-[#F7F5F2]/30"
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className={`text-[10px] font-bold uppercase tracking-wider ${
                  isSelected ? "text-[#28252D]" : "text-[#7E778B]"
                }`}>
                  {s.level}
                </span>
                <span className="text-[10px] text-[#7E778B] font-mono">~{s.estimatedMinutes}m</span>
              </div>
              <h4 className="text-xs font-extrabold text-[#575163] leading-snug">
                {s.title}
              </h4>
              <p className="text-[11px] text-[#7E778B] line-clamp-2 leading-relaxed">
                {s.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active System Design Blueprint Workspace */}
      <div className="bg-[#F7F5F2]/40 rounded-2xl border border-[#E7E3F5] p-6 space-y-6">
        
        {/* Scenario Intro */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-[#28252D] uppercase tracking-wider">
              Architecture Blueprint
            </span>
          </div>
          <h3 className="text-lg font-black text-[#575163]">
            {selectedScenario.title}
          </h3>
          <p className="text-xs text-[#7E778B] leading-relaxed max-w-3xl">
            {selectedScenario.description}
          </p>
        </div>

        {/* Capacity Estimation Numbers (QPS / Storage / Bandwidth) */}
        <div className="bg-[#FFFFFF] rounded-xl p-4 border border-[#E7E3F5] space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B] block">
            Capacity Estimations & Envelope Math
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="bg-[#F7F5F2]/40 p-2.5 rounded-lg border border-[#E7E3F5]">
              <span className="text-[10px] text-[#7E778B] font-sans block">Traffic Volume:</span>
              <span className="font-bold text-[#575163]">{selectedScenario.capacityEstimations.trafficQPS}</span>
            </div>
            <div className="bg-[#F7F5F2]/40 p-2.5 rounded-lg border border-[#E7E3F5]">
              <span className="text-[10px] text-[#7E778B] font-sans block">Daily Storage:</span>
              <span className="font-bold text-[#575163]">{selectedScenario.capacityEstimations.storagePerDay}</span>
            </div>
            <div className="bg-[#F7F5F2]/40 p-2.5 rounded-lg border border-[#E7E3F5]">
              <span className="text-[10px] text-[#7E778B] font-sans block">Throughput Bandwidth:</span>
              <span className="font-bold text-[#575163]">{selectedScenario.capacityEstimations.bandwidth}</span>
            </div>
          </div>
        </div>

        {/* Core Components Architecture Flow */}
        <div className="space-y-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B] block">
            Key Architectural Components & Responsibilities
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {selectedScenario.keyComponents.map((comp, idx) => (
              <div key={idx} className="bg-[#FFFFFF] p-3.5 rounded-xl border border-[#E7E3F5] space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <Server size={13} className="text-[#28252D]" />
                  <span className="font-bold text-[#575163]">{comp.name}</span>
                </div>
                <p className="text-[11px] text-[#7E778B] leading-snug">{comp.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tradeoffs & Bottlenecks */}
        <div className="bg-[#FAF8FF]/60 rounded-xl p-4 border border-[#D97706]/30 space-y-2 text-xs">
          <span className="font-bold text-[#5F4A8B] uppercase tracking-wider text-[10px] flex items-center gap-1">
            <Activity size={12} className="text-[#5F4A8B]" />
            <span>Key Architectural Tradeoffs & Bottlenecks</span>
          </span>
          <ul className="space-y-1.5 list-disc pl-4 text-[#5F4A8B] text-[11px] leading-relaxed">
            {selectedScenario.tradeoffsAndBottlenecks.map((t, idx) => (
              <li key={idx}>{t}</li>
            ))}
          </ul>
        </div>

        {/* Scaling Strategies */}
        <div className="space-y-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-[#7E778B] text-[10px] block">
            Horizontal Scaling Strategies
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {selectedScenario.scalingStrategies.map((s, idx) => (
              <div key={idx} className="bg-[#FFFFFF] p-3 rounded-lg border border-[#E7E3F5] text-[11px] text-[#7E778B] flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B] mt-1.5 shrink-0" />
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
};

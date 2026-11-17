"use client";

import React, { useState, useEffect } from "react";
import { Flame, TrendingUp, ShieldCheck, Award, Users, CheckCircle2 } from "lucide-react";

export default function LivePlatformPulseTicker() {
  const [activeAudits, setActiveAudits] = useState(1482);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAudits((prev) => prev + (Math.random() > 0.4 ? 1 : 0));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-[#111827] text-white py-2.5 px-4 overflow-hidden border-b border-white/10 text-xs font-mono">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex items-center justify-between gap-4">
        {/* Left: Live indicator */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold hidden sm:inline">
            Live Platform Pulse
          </span>
        </div>

        {/* Center: Dynamic ticker items */}
        <div className="flex items-center gap-6 overflow-x-auto scrollbar-none whitespace-nowrap text-[11.5px] text-slate-300">
          <div className="flex items-center gap-1.5">
            <Users size={13} className="text-emerald-400" />
            <span>
              <strong className="text-white font-semibold">{activeAudits.toLocaleString()}</strong> resumes audited today
            </span>
          </div>
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-1.5">
            <Award size={13} className="text-amber-400" />
            <span>
              <strong className="text-white font-semibold">18</strong> offers accepted this week at Stripe, Google, Amazon
            </span>
          </div>
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={13} className="text-emerald-400" />
            <span>
              Average ATS Parse Readability: <strong className="text-white font-semibold">99.4%</strong>
            </span>
          </div>
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-1.5">
            <Flame size={13} className="text-rose-400" />
            <span>
              <strong className="text-white font-semibold">4,380</strong> active daily interview prep streaks
            </span>
          </div>
        </div>

        {/* Right: Quick action */}
        <div className="hidden lg:flex items-center gap-2 shrink-0 text-[11px] text-slate-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>All Deterministic Parsers 100% Operational</span>
        </div>
      </div>
    </div>
  );
}

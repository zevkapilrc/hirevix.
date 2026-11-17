"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Zap, Trophy, ShieldCheck, Flame, Search, Sparkles } from "lucide-react";

interface Badge {
  id: string;
  name: string;
  desc: string;
  unlocked: boolean;
  icon: React.ElementType;
  color: string;
}

const BADGES: Badge[] = [
  { id: "b1", name: "Career Explorer", desc: "Completed onboarding profile analysis.", unlocked: true, icon: Search, color: "#818CF8" },
  { id: "b2", name: "Resume Expert", desc: "Achieved ATS score above 80%.", unlocked: true, icon: Trophy, color: "#FBBF24" },
  { id: "b3", name: "Interview Master", desc: "Scored 85%+ on mock technical loop.", unlocked: false, icon: Award, color: "#F472B6" },
  { id: "b4", name: "Skill Champion", desc: "Mastered 5 core skills on Roadmap.", unlocked: true, icon: Sparkles, color: "#10B981" },
  { id: "b5", name: "Learning Streak", desc: "Active learning 7 days in a row.", unlocked: false, icon: Flame, color: "#3D66A8" },
  { id: "b6", name: "Job Hunter", desc: "Applied to 5 target positions.", unlocked: true, icon: Zap, color: "#38BDF8" }
];

export function AchievementsPanel() {
  const unlockedCount = BADGES.filter(b => b.unlocked).length;

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-[#0A0A12] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[12px] font-bold text-white/70 uppercase tracking-wider">Achievements</h3>
          <p className="text-[10px] text-white/35 mt-0.5">{unlockedCount} of {BADGES.length} unlocked</p>
        </div>
        <span className="text-[9px] font-mono text-[#C9A96E] bg-[#C9A96E]/10 border border-[#C9A96E]/20 px-2 py-0.5 rounded">
          Grade: Professional
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {BADGES.map((b) => {
          const Icon = b.icon;

          return (
            <motion.div
              key={b.id}
              whileHover={{ y: -2 }}
              className={`rounded-xl border p-3 text-center flex flex-col items-center gap-2 ${
                b.unlocked
                  ? "bg-white/[0.02] border-white/[0.07] hover:border-white/[0.12] transition-colors"
                  : "bg-white/[0.01] border-white/[0.04] opacity-40"
              }`}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center border"
                style={
                  b.unlocked
                    ? { background: `${b.color}15`, borderColor: `${b.color}30` }
                    : { background: "rgba(255,255,255,0.01)", borderColor: "rgba(255,255,255,0.04)" }
                }
              >
                <Icon size={16} style={b.unlocked ? { color: b.color } : { color: "rgba(255,255,255,0.2)" }} />
              </div>
              <div>
                <h4 className="text-[11.5px] font-bold text-white leading-tight">{b.name}</h4>
                <p className="text-[9px] text-white/30 leading-snug mt-1 max-w-[120px] mx-auto">{b.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

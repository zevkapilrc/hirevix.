"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Target, DollarSign, Building, Sparkles, TrendingUp, Calendar } from "lucide-react";

interface Goal {
  id: string;
  type: "salary" | "company" | "role" | "skills" | "timeline";
  title: string;
  target: string;
  current: string;
  progress: number;
  icon: React.ElementType;
  color: string;
}

const INITIAL_GOALS: Goal[] = [
  {
    id: "g1",
    type: "salary",
    title: "Target Annual Salary",
    target: "₹24,00,000",
    current: "₹18,00,000",
    progress: 75,
    icon: DollarSign,
    color: "#10B981"
  },
  {
    id: "g2",
    type: "company",
    title: "Target Company",
    target: "Stripe",
    current: "86% Ready",
    progress: 86,
    icon: Building,
    color: "#635BFF"
  },
  {
    id: "g3",
    type: "role",
    title: "Target Role",
    target: "Senior Backend Developer",
    current: "84% Ready",
    progress: 84,
    icon: Target,
    color: "#8B5CF6"
  },
  {
    id: "g4",
    type: "skills",
    title: "Target Skills Core",
    target: "10 Mastered",
    current: "7 Mastered",
    progress: 70,
    icon: Sparkles,
    color: "#F59E0B"
  }
];

export function GoalsTracker() {
  const [goals, setGoals] = useState<Goal[]>(INITIAL_GOALS);

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-[#0A0A12] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[12px] font-bold text-white/70 uppercase tracking-wider">Career Goals</h3>
          <p className="text-[10px] text-white/35 mt-0.5">AI-tracked active milestones</p>
        </div>
        <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.07] text-[10px] font-bold text-white/40 hover:text-white transition-colors cursor-pointer">
          Update Goals
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((goal) => {
          const Icon = goal.icon;

          return (
            <div key={goal.id} className="rounded-xl bg-white/[0.02] border border-white/[0.05] p-4 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${goal.color}15`, border: `1px solid ${goal.color}30` }}>
                    <Icon size={14} style={{ color: goal.color }} />
                  </div>
                  <div>
                    <h4 className="text-[11.5px] text-white/40 font-medium leading-none">{goal.title}</h4>
                    <span className="text-[13px] font-bold text-white block mt-1.5">{goal.target}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold text-white/50">{goal.current}</span>
                </div>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex items-center justify-between text-[9px] mb-1.5">
                  <span className="text-white/20">Progress</span>
                  <span className="font-mono font-bold" style={{ color: goal.color }}>{goal.progress}%</span>
                </div>
                <div className="h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: goal.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${goal.progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

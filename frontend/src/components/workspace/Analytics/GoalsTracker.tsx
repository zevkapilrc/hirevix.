"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Target, DollarSign, Building, Sparkles, TrendingUp, Calendar, Check } from "lucide-react";
import { Dialog } from "@/src/components/ui/Dialog";
import { Button } from "@/src/components/ui/Button";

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
  const [isEditing, setIsEditing] = useState(false);
  const [targetSalary, setTargetSalary] = useState("₹24,00,000");
  const [targetCompany, setTargetCompany] = useState("Stripe");
  const [targetRole, setTargetRole] = useState("Senior Backend Developer");
  const [targetSkills, setTargetSkills] = useState("10 Mastered");

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("hirevix_career_goals");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setGoals(parsed);
          parsed.forEach(g => {
            if (g.type === "salary") setTargetSalary(g.target);
            if (g.type === "company") setTargetCompany(g.target);
            if (g.type === "role") setTargetRole(g.target);
            if (g.type === "skills") setTargetSkills(g.target);
          });
        }
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const handleSaveGoals = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = goals.map(g => {
      if (g.type === "salary") return { ...g, target: targetSalary };
      if (g.type === "company") return { ...g, target: targetCompany };
      if (g.type === "role") return { ...g, target: targetRole };
      if (g.type === "skills") return { ...g, target: targetSkills };
      return g;
    });

    setGoals(updated);
    try {
      localStorage.setItem("hirevix_career_goals", JSON.stringify(updated));
    } catch (e) {
      // ignore
    }
    setIsEditing(false);
  };

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-[#0A0A12] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[12px] font-bold text-white/70 uppercase tracking-wider">Career Goals</h3>
          <p className="text-[10px] text-white/35 mt-0.5">AI-tracked active milestones</p>
        </div>
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.07] text-[10px] font-bold text-white/40 hover:text-white transition-colors cursor-pointer"
        >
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

      {/* Edit Goals Dialog */}
      <Dialog
        isOpen={isEditing}
        onClose={() => setIsEditing(false)}
        title="Update Career Goals"
        description="Set your target compensation, target company, role, and skill milestone targets."
      >
        <form onSubmit={handleSaveGoals} className="space-y-4 pt-2">
          <div>
            <label className="text-xs font-semibold text-[#1B1535] block mb-1">Target Annual Compensation</label>
            <input
              type="text"
              value={targetSalary}
              onChange={(e) => setTargetSalary(e.target.value)}
              placeholder="e.g. ₹28,00,000 or $180k"
              className="w-full h-10 px-3.5 rounded-xl border border-[#E7E3F5] text-xs text-[#1B1535] focus:outline-none focus:ring-2 focus:ring-[#5B3FD9]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#1B1535] block mb-1">Target Dream Company</label>
            <input
              type="text"
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              placeholder="e.g. Google, Stripe, Microsoft"
              className="w-full h-10 px-3.5 rounded-xl border border-[#E7E3F5] text-xs text-[#1B1535] focus:outline-none focus:ring-2 focus:ring-[#5B3FD9]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#1B1535] block mb-1">Target Role Title</label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. Staff Software Engineer"
              className="w-full h-10 px-3.5 rounded-xl border border-[#E7E3F5] text-xs text-[#1B1535] focus:outline-none focus:ring-2 focus:ring-[#5B3FD9]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#1B1535] block mb-1">Core Skills Milestone Target</label>
            <input
              type="text"
              value={targetSkills}
              onChange={(e) => setTargetSkills(e.target.value)}
              placeholder="e.g. 12 Mastered"
              className="w-full h-10 px-3.5 rounded-xl border border-[#E7E3F5] text-xs text-[#1B1535] focus:outline-none focus:ring-2 focus:ring-[#5B3FD9]"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E7E3F5]">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
            >
              Save Milestones
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Brain, FileText, Target, Mic, Briefcase, Award, TrendingUp,
  Sparkles, CheckCircle2, ArrowRight, Zap, Trophy, Shield, Search,
  Flame, Clock, CheckSquare, Plus, Layers
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import Link from "next/link";

function useCountUp(target: number, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const t = setInterval(() => {
      start += step;
      if (start >= target) {
        setVal(target);
        clearInterval(t);
      } else {
        setVal(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(t);
  }, [target, duration]);
  return val;
}

export function CareerDashboard() {
  const { resumeData } = useResume();
  const { user } = useFirebaseAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const displayName = user?.displayName || user?.email?.split('@')[0] || resumeData?.personalInfo?.name || "Candidate";

  // Base values
  const scores = resumeData?.scores || {};
  const atsScoreVal = scores.ats || 91;
  const atsScore = useCountUp(atsScoreVal);

  const PRIMARY_STATS = [
    {
      title: "ATS Audit Score",
      value: `${atsScore}%`,
      badge: "+12 today",
      badgeColor: "bg-[#ECF5F0] text-[#287A55] border-emerald-200/60",
      icon: Target,
      iconColor: "text-[#16A34A] bg-[#ECF5F0]",
      link: "/resume-ai",
    },
    {
      title: "Job Matches",
      value: "24",
      badge: "6 new roles",
      badgeColor: "bg-navy-50 text-navy-950 border-navy-200/60",
      icon: Briefcase,
      iconColor: "text-[#28252D] bg-navy-50",
      link: "/job-matches",
    },
    {
      title: "Active Applications",
      value: "12",
      badge: "2 interviews",
      badgeColor: "bg-[#FEF8D4] text-[#5F4A8B] border-amber-200/60",
      icon: CheckSquare,
      iconColor: "text-[#5F4A8B] bg-[#FEF8D4]",
      link: "/job-center",
    },
    {
      title: "Practice Streak",
      value: "18d",
      badge: "Top 5%",
      badgeColor: "bg-orange-50 text-orange-700 border-orange-200/60",
      icon: Flame,
      iconColor: "text-orange-600 bg-orange-50",
      link: "/analytics",
    },
  ];

  const AI_TASKS = [
    {
      id: 1,
      title: "Quantify project bullets with Google XYZ metrics",
      reward: "+5 ATS Score",
      action: "Optimize Now",
      link: "/resume-ai",
    },
    {
      id: 2,
      title: "Add missing high-demand keywords: Kubernetes, GraphQL",
      reward: "+3 ATS Score",
      action: "Add Keywords",
      link: "/resume-ai",
    },
    {
      id: 3,
      title: "Generate tailored cover letter for Staff Engineer role",
      reward: "Recommended",
      action: "Generate Letter",
      link: "/cover-letter",
    },
  ];

  const WEEKLY_GOALS = [
    { label: "Target job applications sent", current: 7, total: 10, percent: 70 },
    { label: "AI Mock interview sessions completed", current: 3, total: 5, percent: 60 },
    { label: "System design learning modules", current: 2, total: 4, percent: 50 },
  ];

  return (
    <div className="p-6 md:p-8 max-w-[1720px] mx-auto flex flex-col gap-8 text-left font-sans bg-[#FFFFFF]">
      
      {/* Top Header & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E6E4E0]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-[#F4F7FC] text-[#28252D] border border-[#E6ECF7] text-[10px] font-bold tracking-wider uppercase font-mono">
              Hirevix. OS
            </span>
            <span className="text-xs text-[#16A34A] font-medium flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Career DNA Synced
            </span>
          </div>
          <h1 className="font-sans font-extrabold text-2xl md:text-3xl text-[#181818] leading-tight">
            Welcome back,{" "}
            <span className="text-[#28252D]">
              {displayName}
            </span>
          </h1>
          <p className="text-sm text-[#5F5F5F] mt-1 font-normal">
            Your real-time career intelligence overview & job-winning command center.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full lg:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#858585]" />
          <input
            type="text"
            placeholder="Search skills, jobs, recommendations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FFFFFF] border border-[#E6E4E0] rounded-xl pl-10 pr-4 py-2 text-xs text-[#181818] placeholder:text-[#858585] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/20/15 transition-all shadow-xs"
          />
        </div>
      </div>

      {/* 4 Core Primary Stat Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PRIMARY_STATS.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.35 }}
            >
              <Link href={stat.link} className="no-underline block h-full group">
                <div className="bg-[#FFFFFF] rounded-2xl p-5 border border-[#E6E4E0] hover:border-[#D5D2CC] hover:shadow-md transition-all duration-200 h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs font-semibold text-[#5F5F5F] group-hover:text-[#181818] transition-colors uppercase tracking-wider">
                      {stat.title}
                    </span>
                    <div className={`w-8 h-8 rounded-xl ${stat.iconColor} flex items-center justify-center transition-colors`}>
                      <Icon size={16} />
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between mt-2">
                    <span className="font-sans font-black text-3xl text-[#181818]">
                      {stat.value}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${stat.badgeColor}`}>
                      {stat.badge}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Main Grid: AI Tasks + Weekly Goal / Milestone */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        {/* Pending AI Tasks (7 Cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-7 bg-[#FFFFFF] rounded-2xl p-6 sm:p-7 border border-[#E6E4E0] shadow-xs"
        >
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center font-bold">
                <Sparkles size={18} />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#181818] m-0">Recommended Actions</h2>
                <p className="text-xs text-[#5F5F5F] m-0 mt-0.5">Automated high-impact optimizations for your career intelligence</p>
              </div>
            </div>

            <span className="text-xs font-bold font-mono text-[#5F4A8B] bg-[#E8DFF0] border border-[#5F4A8B]/20 px-2.5 py-1 rounded-full">
              3 Tasks
            </span>
          </div>

          <div className="space-y-3">
            {AI_TASKS.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E4E0] hover:border-[#D5D2CC] transition-all gap-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-xs sm:text-[13px] font-semibold text-[#181818] leading-snug">
                    {task.title}
                  </div>
                  <span className="inline-block mt-1 text-[10px] font-bold font-mono text-[#16A34A] bg-[#ECF5F0] px-2 py-0.5 rounded border border-emerald-200/50">
                    {task.reward}
                  </span>
                </div>

                <Link
                  href={task.link}
                  className="px-3.5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-all shrink-0 no-underline shadow-xs cursor-pointer"
                >
                  <span>{task.action}</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Weekly Goals & Target Milestones (5 Cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="lg:col-span-5 bg-[#FFFFFF] rounded-2xl p-6 sm:p-7 border border-[#E6E4E0] shadow-xs space-y-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#F4F7FC] text-[#28252D] flex items-center justify-center font-bold">
                <Trophy size={18} />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#181818] m-0">Weekly Milestones</h2>
                <p className="text-xs text-[#5F5F5F] m-0 mt-0.5">Stay consistent to maximize interview calls</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {WEEKLY_GOALS.map((goal, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-[#5F5F5F]">{goal.label}</span>
                  <span className="text-[#181818] font-mono font-bold">
                    {goal.current} / {goal.total}
                  </span>
                </div>
                <div className="w-full bg-[#F1F1EE] h-2 rounded-full overflow-hidden">
                  <motion.div
                    className="bg-gradient-to-r from-[#5F4A8B] to-[#5F4A8B] h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${goal.percent}%` }}
                    transition={{ duration: 0.8, delay: 0.1 * i }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#F4F7FC] border border-[#E6ECF7] flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-[#181818]">Career Readiness Badge</div>
              <p className="text-[11px] text-[#5F5F5F] mt-0.5">You are in the top 5% of candidate profiles.</p>
            </div>
            <Link
              href="/career-path"
              className="px-3.5 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold no-underline shrink-0 transition-colors shadow-xs"
            >
              View DNA
            </Link>
          </div>
        </motion.div>

      </div>

      {/* Quick Launchpad Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { title: "Audit Resume", href: "/resume-ai", icon: FileText, desc: "28-pt ATS analysis", iconStyle: "bg-[#F4F7FC] text-[#28252D]" },
          { title: "Match Jobs", href: "/job-matches", icon: Briefcase, desc: "Personalized openings", iconStyle: "bg-navy-50 text-[#28252D]" },
          { title: "Mock Interview", href: "/interview", icon: Mic, desc: "Live STAR practice", iconStyle: "bg-[#E8DFF0] text-[#5F4A8B]" },
          { title: "Cover Letter", href: "/cover-letter", icon: Sparkles, desc: "Instant AI drafting", iconStyle: "bg-[#FEF8D4] text-[#5F4A8B]" },
        ].map((act) => {
          const Icon = act.icon;
          return (
            <Link
              key={act.title}
              href={act.href}
              className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E4E0] hover:border-[#5F4A8B]/40 hover:shadow-xs transition-all no-underline group block cursor-pointer"
            >
              <div className={`w-8 h-8 rounded-xl ${act.iconStyle} flex items-center justify-center transition-colors mb-2`}>
                <Icon size={16} />
              </div>
              <div className="text-xs font-bold text-[#181818] group-hover:text-[#5F4A8B] transition-colors">
                {act.title}
              </div>
              <div className="text-[10px] text-[#858585] mt-0.5">
                {act.desc}
              </div>
            </Link>
          );
        })}
      </div>

    </div>
  );
}

export default CareerDashboard;

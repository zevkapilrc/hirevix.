"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, FileText, Brain, TrendingUp, Target,
  BookOpen, Briefcase, Mic, BarChart3, Edit3, Layers, Settings,
  ChevronLeft, ChevronRight, Sparkles, User, LogOut
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: "Home", href: "/dashboard", shortcut: "H" },
  { icon: FileText, label: "Resume Intelligence", href: "/resume-ai", shortcut: "R" },
  { icon: Brain, label: "Skill DNA", href: "/skill-dna", shortcut: "D" },
  { icon: Target, label: "Company Readiness", href: "/job-match", shortcut: "C" },
  { icon: TrendingUp, label: "Career Paths", href: "/career-path", shortcut: "P" },
  { icon: BookOpen, label: "Learning Roadmap", href: "/learning-roadmap", shortcut: "L" },
  { icon: Mic, label: "Interview Arena", href: "/interview", shortcut: "I" },
  { icon: BarChart3, label: "Analytics", href: "/analytics", shortcut: "A" },
  { icon: Settings, label: "Settings", href: "/settings", shortcut: "S" },
];

export function WorkspaceSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { resumeData } = useResume();
  const { user, logOut } = useFirebaseAuth();

  const careerScore = resumeData?.scores?.careerReadiness || 85;

  return (
    <motion.div
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="h-screen bg-[var(--color-black-elevated)] border-r border-[var(--glass-border)] flex flex-col relative shrink-0 z-40 select-none shadow-[4px_0_24px_rgba(0,0,0,0.4)]"
    >
      {/* Sidebar Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-6 -right-3 w-6 h-6 rounded-full border border-[var(--glass-border)] bg-[#0C0C12] hover:bg-[#14141E] flex items-center justify-center text-text-muted hover:text-white transition-colors z-50 shadow-[0_2px_8px_rgba(0,0,0,0.5)] cursor-pointer"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Brand logo header */}
      <div className="h-20 px-5 flex items-center gap-3 border-b border-white/[0.04] overflow-hidden">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-burgundy to-burgundy-light flex items-center justify-center shadow-[0_0_15px_rgba(122,27,62,0.4)] shrink-0">
          <Sparkles size={16} className="text-white" />
        </div>
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-display font-black text-[16px] text-white tracking-widest uppercase"
            >
              Hirevix
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Menu items */}
      <div className="flex-1 py-6 px-3 flex flex-col gap-1.5 overflow-y-auto scrollbar-none">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href);

          return (
            <Link key={item.label} href={item.href} className="no-underline group">
              <div
                className={`flex items-center gap-3.5 px-3 py-3 rounded-xl transition-all duration-200 relative cursor-pointer ${
                  isActive
                    ? "text-white font-medium bg-burgundy/15 border border-burgundy-light/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_0_12px_rgba(122,27,62,0.1)]"
                    : "text-text-secondary hover:text-white hover:bg-white/[0.03] border border-transparent"
                }`}
              >
                {/* Active Bar indicator */}
                {isActive && (
                  <motion.div
                    layoutId="sidebarActiveIndicator"
                    className="absolute left-0 top-3 bottom-3 w-1 rounded-r-md bg-burgundy-light"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}

                <div className={`shrink-0 transition-transform group-hover:scale-105 ${isActive ? "text-burgundy-light" : ""}`}>
                  <Icon size={18} />
                </div>

                <AnimatePresence mode="wait">
                  {!collapsed && (
                    <motion.div
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      className="flex-1 flex items-center justify-between min-w-0"
                    >
                      <span className="text-[13px] truncate">{item.label}</span>
                      
                      {/* Keyboard shortcut label */}
                      <span className="text-[9px] font-mono font-bold text-text-faint bg-white/[0.03] border border-white/[0.04] px-1.5 py-0.5 rounded uppercase tracking-wider group-hover:border-white/10 transition-colors">
                        ⌘{item.shortcut}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Link>
          );
        })}
      </div>

      {/* User profile section */}
      <div className="p-4 border-t border-white/[0.04] bg-[#07070B] flex flex-col gap-3">
        <div className="flex items-center gap-3 overflow-hidden">
          {/* Circular Career Score ring */}
          <div className="relative w-9 h-9 rounded-full bg-white/[0.02] border border-white/[0.05] flex items-center justify-center shrink-0">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="transparent"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="2"
              />
              <motion.circle
                cx="18"
                cy="18"
                r="15"
                fill="transparent"
                stroke="url(#sidebarScoreGrad)"
                strokeWidth="2.5"
                strokeDasharray={`${2 * Math.PI * 15}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 15 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 15 * (1 - careerScore / 100) }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="sidebarScoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7A1B3E" />
                  <stop offset="100%" stopColor="#C4486E" />
                </linearGradient>
              </defs>
            </svg>
            <span className="text-[10px] font-black text-white">{careerScore}</span>
          </div>

          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex-1 min-w-0"
              >
                <p className="text-[12px] font-bold text-white truncate leading-snug">
                  {user?.displayName || "Kapil"}
                </p>
                <p className="text-[9px] text-text-muted truncate font-mono">
                  {user?.email || "kapil@hirevix.com"}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!collapsed && (
          <button
            onClick={() => logOut()}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-white/[0.02] border border-white/[0.04] text-[11px] text-text-muted hover:text-white hover:bg-red-950/20 hover:border-red-500/30 transition-all cursor-pointer font-bold uppercase tracking-wider"
          >
            <LogOut size={12} />
            Sign Out
          </button>
        )}
      </div>
    </motion.div>
  );
}

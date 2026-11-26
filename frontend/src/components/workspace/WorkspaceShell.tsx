"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { WorkspaceSidebar } from "./WorkspaceSidebar";
import { AIAssistantDock } from "./AIAssistantDock";
import {
  Search, Bell, ChevronRight, Sparkles, X,
  LayoutDashboard, FileText, Briefcase, Mic,
  GraduationCap, Brain, TrendingUp, BarChart3,
  Settings, Zap, ArrowRight, Dna, FlaskConical,
  GitCompare, Layers, Wallet, Globe, Link2,
  Mail, Users, Building2, Map, Target, Wand2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";

/* ─── Command Palette Items ─────────────────── */
const CMD_ITEMS = [
  // Overview
  { group: "Navigate",         icon: LayoutDashboard, label: "Dashboard",           sub: "Overview & Career Score",    href: "/dashboard",      shortcut: "⌘H" },
  // AI Resume
  { group: "AI Resume",        icon: FileText,        label: "Resume Workspace",    sub: "ATS + AI writing engine",    href: "/resume-ai",      shortcut: "⌘R" },
  { group: "AI Resume",        icon: FlaskConical,    label: "ATS Lab",             sub: "Interactive ATS simulator",  href: "/ats-lab",        shortcut: null },
  { group: "AI Resume",        icon: GitCompare,      label: "Job Tailoring",       sub: "Paste JD → 3 resume versions",href: "/job-tailoring",  shortcut: null },
  { group: "AI Resume",        icon: Layers,          label: "Template Marketplace",sub: "120+ ATS-optimized templates",href: "/templates",      shortcut: null },
  // Career Intelligence
  { group: "Career Intel",     icon: Dna,             label: "Career DNA",          sub: "Personality & archetype",    href: "/career-dna",     shortcut: null },
  { group: "Career Intel",     icon: Map,             label: "Career Path",         sub: "Role progression maps",      href: "/career-path",    shortcut: "⌘P" },
  { group: "Career Intel",     icon: Target,          label: "Skill Gap Intelligence",sub: "Gaps → learning plan",     href: "/skill-dna",      shortcut: "⌘D" },
  // Growth
  { group: "Growth",           icon: GraduationCap,   label: "Learning Hub",        sub: "Adaptive career roadmap",    href: "/learning-hub",   shortcut: "⌘L" },
  { group: "Growth",           icon: Mic,             label: "Interview Arena",     sub: "AI mock interviews",         href: "/interview",      shortcut: "⌘I" },
  // Opportunities
  { group: "Opportunities",   icon: Briefcase,       label: "Job Intelligence",    sub: "AI-powered job OS",          href: "/job-center",     shortcut: "⌘J" },
  { group: "Opportunities",   icon: Wallet,          label: "Salary Intelligence", sub: "5-year projection + negotiation",href: "/salary",      shortcut: null },
  // Creation Studio
  { group: "Creation Studio", icon: Globe,           label: "Portfolio Builder",   sub: "One-click portfolio site",   href: "/portfolio",      shortcut: null },
  { group: "Creation Studio", icon: Link2,           label: "LinkedIn Optimizer",  sub: "AI section-by-section upgrade",href: "/linkedin",      shortcut: null },
  { group: "Creation Studio", icon: Mail,            label: "Cover Letter Studio", sub: "7 document types, 4 tones",  href: "/cover-letter",   shortcut: null },
  // Insights
  { group: "Insights",        icon: BarChart3,       label: "Analytics",           sub: "Career growth metrics",      href: "/analytics",      shortcut: "⌘A" },
  // Settings
  { group: "Workspace",       icon: Settings,        label: "Settings",            sub: "Workspace preferences",      href: "/settings",       shortcut: "⌘S" },
  // Quick Actions
  { group: "Quick Actions",   icon: Zap,             label: "Upload New Resume",   sub: "Analyze a new resume",       href: "/resume-ai",      shortcut: null },
  { group: "Quick Actions",   icon: Wand2,           label: "Generate Cover Letter",sub: "AI-powered writing",         href: "/cover-letter",   shortcut: null },
  { group: "Quick Actions",   icon: Mic,             label: "Start Mock Interview",sub: "Begin a practice session",   href: "/interview",      shortcut: null },
];

const BREADCRUMB_MAP: Record<string, string> = {
  dashboard:         "Dashboard",
  "resume-ai":       "Resume Workspace",
  "ats-lab":         "ATS Lab",
  "job-tailoring":   "Job Tailoring",
  templates:         "Template Marketplace",
  "career-dna":      "Career DNA",
  "career-path":     "Career Path",
  "skill-dna":       "Skill Gap Intelligence",
  "skill-gap":       "Skill Gap",
  "learning-hub":    "Learning Hub",
  "learning-roadmap":"Learning Roadmap",
  interview:         "Interview Arena",
  "job-center":      "Job Intelligence",
  "job-match":       "Job Match",
  salary:            "Salary Intelligence",
  "salary-predictor":"Salary Predictor",
  portfolio:         "Portfolio Builder",
  linkedin:          "LinkedIn Optimizer",
  "cover-letter":    "Cover Letter Studio",
  analytics:         "Analytics",
  recruiter:         "Recruiter Mode",
  team:              "Team Workspace",
  settings:          "Settings",
  "ai-coach":        "AI Coach",
  profile:           "Profile",
};

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  /* ─── Keyboard shortcuts ──────────────────── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const ctrl = e.ctrlKey || e.metaKey;
      if (!ctrl) return;
      switch (e.key.toLowerCase()) {
        case "k": e.preventDefault(); setCmdOpen((v) => !v); break;
        case "h": e.preventDefault(); router.push("/dashboard"); break;
        case "r": e.preventDefault(); router.push("/resume-ai"); break;
        case "p": e.preventDefault(); router.push("/career-path"); break;
        case "i": e.preventDefault(); router.push("/interview"); break;
        case "j": e.preventDefault(); router.push("/job-center"); break;
        case "s": e.preventDefault(); router.push("/settings"); break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  /* Focus input on open */
  useEffect(() => {
    if (cmdOpen) setTimeout(() => inputRef.current?.focus(), 50);
    else setQuery("");
  }, [cmdOpen]);

  const go = useCallback((href: string) => {
    setCmdOpen(false);
    router.push(href);
  }, [router]);

  /* Breadcrumbs */
  const segments = (pathname || "/dashboard")
    .split("/")
    .filter(Boolean)
    .map((seg) => ({
      raw: seg,
      label: BREADCRUMB_MAP[seg] || seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      href: `/${seg}`,
    }));

  /* Filtered commands */
  const filtered = query.trim()
    ? CMD_ITEMS.filter(
        (c) =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          c.sub.toLowerCase().includes(query.toLowerCase()) ||
          c.group.toLowerCase().includes(query.toLowerCase())
      )
    : CMD_ITEMS;

  const groups = Array.from(new Set(filtered.map((c) => c.group)));

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 text-slate-800">
      {/* Sidebar */}
      <WorkspaceSidebar />

      {/* Main shell area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative">
        {/* Workspace Top Header Bar */}
        <header className="h-[64px] bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between shrink-0 z-30 shadow-2xs">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium overflow-hidden">
            <span
              onClick={() => router.push("/dashboard")}
              className="hover:text-navy-900 transition-colors cursor-pointer shrink-0 font-medium"
            >
              Workspace
            </span>
            {segments.map((seg, i) => (
              <React.Fragment key={seg.raw}>
                <ChevronRight size={12} className="text-slate-300 shrink-0" />
                <span
                  onClick={() => i < segments.length - 1 && router.push(seg.href)}
                  className={`truncate ${
                    i === segments.length - 1
                      ? "text-slate-900 font-bold"
                      : "hover:text-navy-900 transition-colors cursor-pointer"
                  }`}
                >
                  {seg.label}
                </span>
              </React.Fragment>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2.5">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((v) => !v)}
                className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer relative"
                aria-label="Notifications"
              >
                <Bell size={14} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-navy-900 ring-2 ring-white" />
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-10 right-0 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50 text-left"
                  >
                    <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">Notifications</span>
                      <button onClick={() => setNotifOpen(false)} className="cursor-pointer text-slate-400 hover:text-slate-600 border-none bg-transparent p-0">
                        <X size={13} />
                      </button>
                    </div>
                    {[
                      { icon: "🎯", text: "3 new jobs match your profile (92% fit)", time: "2m ago" },
                      { icon: "📈", text: "Your ATS score improved by +7%", time: "1h ago" },
                      { icon: "🏆", text: "Interview streak: 5 days continuous!", time: "3h ago" },
                      { icon: "📚", text: "System design module recommended", time: "1d ago" },
                    ].map((n, i) => (
                      <div key={i} className="px-4 py-3 flex items-start gap-3 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-100 last:border-0">
                        <span className="text-base leading-none mt-0.5">{n.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-slate-800 leading-snug font-medium m-0">{n.text}</p>
                          <p className="text-[10px] text-slate-400 mt-1 font-mono m-0">{n.time}</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main ref={mainRef} className="flex-1 overflow-y-auto pb-[88px] relative z-10 bg-slate-50">
          <div className="w-full h-full">{children}</div>
        </main>

        {/* AI Dock */}
        <AIAssistantDock />
      </div>

      {/* ─── Command Palette Modal ─────────────────── */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCmdOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] flex items-start justify-center pt-[12vh]"
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[580px] bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden text-left"
            >
              {/* Input */}
              <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
                <Search size={16} className="text-slate-400 shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search jobs, skills, tools, actions..."
                  className="flex-1 bg-transparent text-sm text-slate-900 outline-none border-none placeholder:text-slate-400 font-medium"
                />
                {query && (
                  <button onClick={() => setQuery("")} className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer border-none bg-transparent p-0">
                    <X size={14} />
                  </button>
                )}
                <kbd className="text-[10px] font-mono text-slate-400 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded shrink-0">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-[380px] overflow-y-auto p-2.5">
                {groups.map((group) => (
                  <div key={group} className="mb-2">
                    <div className="px-3 py-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-slate-400">
                      {group}
                    </div>
                    {filtered
                      .filter((c) => c.group === group)
                      .map((cmd) => {
                        const Icon = cmd.icon;
                        return (
                          <button
                            key={cmd.label}
                            onClick={() => go(cmd.href)}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-navy-50/70 text-left transition-all cursor-pointer border-none bg-transparent group"
                          >
                            <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center shrink-0 group-hover:bg-navy-900 group-hover:border-navy-900 transition-all">
                              <Icon size={14} className="text-slate-600 group-hover:text-white transition-colors" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-[13px] font-semibold text-slate-800 group-hover:text-navy-900 transition-colors truncate">
                                {cmd.label}
                              </div>
                              <div className="text-[11px] text-slate-500 truncate">{cmd.sub}</div>
                            </div>
                            {cmd.shortcut ? (
                              <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded shrink-0">
                                {cmd.shortcut}
                              </span>
                            ) : (
                              <ArrowRight size={13} className="text-slate-300 group-hover:text-navy-900 transition-colors shrink-0" />
                            )}
                          </button>
                        );
                      })}
                  </div>
                ))}
                {filtered.length === 0 && (
                  <div className="px-4 py-8 text-center text-xs text-slate-400">
                    No results for &ldquo;{query}&rdquo;
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t border-slate-100 flex items-center gap-4 text-[10px] text-slate-400 font-mono bg-slate-50/50">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>ESC Close</span>
                <div className="ml-auto flex items-center gap-1 text-navy-900 font-semibold">
                  <Sparkles size={11} />
                  <span>Hyrevix OS</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

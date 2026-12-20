"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  FileText,
  Compass,
  Target,
  Mic,
  Sparkles,
  LayoutDashboard,
  Settings,
  Building2,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  X,
  Command
} from "lucide-react";

interface CommandItem {
  id: string;
  title: string;
  category: "Navigation" | "Resume & ATS" | "Career & Jobs" | "Interview Arena" | "Admin";
  icon: React.ElementType;
  href?: string;
  action?: () => void;
  badge?: string;
}

export default function GlobalCommandPalette({
  isOpen,
  onClose,
  onOpenHelix,
}: {
  isOpen: boolean;
  onClose: () => void;
  onOpenHelix?: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const COMMANDS: CommandItem[] = [
    { id: "dash", title: "Career Command Center Dashboard", category: "Navigation", icon: LayoutDashboard, href: "/dashboard" },
    { id: "radar", title: "Open Career Path & 5-Year Trajectories", category: "Career & Jobs", icon: Compass, href: "/career-path" },
    { id: "jobs", title: "Scan High-Match Jobs", category: "Career & Jobs", icon: Target, href: "/job-match", badge: "Live Index" },
    { id: "resume_ai", title: "28-Point Deterministic ATS Resume Audit", category: "Resume & ATS", icon: ShieldCheck, href: "/resume-ai" },
    { id: "resume_builder", title: "Resume Forge Builder", category: "Resume & ATS", icon: FileText, href: "/resume/builder" },
    { id: "interview", title: "Enter 15 Multi-Turn AI Interview Arenas", category: "Interview Arena", icon: Mic, href: "/interview" },
    { id: "growth", title: "Skill DNA & Milestone Roadmap", category: "Career & Jobs", icon: GraduationCap, href: "/learning-hub" },
    { id: "admin", title: "Platform Admin & AI Cost Center", category: "Admin", icon: Command, href: "/admin" },
    { id: "settings", title: "Account Security & Privacy Settings", category: "Navigation", icon: Settings, href: "/settings" },
  ];

  const filtered = COMMANDS.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSelect = (item: CommandItem) => {
    onClose();
    if (item.action) {
      item.action();
    } else if (item.href) {
      router.push(item.href);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/75 backdrop-blur-[8px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full max-w-2xl rounded-[28px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_24px_64px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E6E1EC] bg-[#F7F5F2]">
              <Search size={18} className="text-[#5F4A8B] stroke-[1.5] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelectedIdx(0); }}
                placeholder="Search commands, jobs, resumes, interview arenas, or type a query... (⌘K)"
                className="w-full bg-transparent border-none outline-none text-[15px] text-[#28252D] placeholder:text-[#7E778B] font-normal"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-full hover:bg-[#E8DFF0] text-[#7E778B] hover:text-[#28252D] border-none bg-transparent cursor-pointer transition-colors"
                aria-label="Close command palette"
              >
                <X size={16} className="stroke-[1.5]" />
              </button>
            </div>

            {/* Filtered Commands List */}
            <div className="max-h-[380px] overflow-y-auto p-2 divide-y divide-[#E6E1EC]/60">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-[#7E778B] text-sm">
                  No matching commands or destinations found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = selectedIdx === idx;

                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIdx(idx)}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl cursor-pointer transition-all ${
                        isSelected
                          ? "bg-[#E8DFF0] text-[#28252D]"
                          : "text-[#575163] hover:bg-[#E8DFF0]/60 hover:text-[#28252D]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors border ${
                          isSelected
                            ? "bg-[#5F4A8B] border-[#49376F] text-white"
                            : "bg-[#F7F5F2] text-[#5F4A8B] border-[#E6E1EC]"
                        }`}>
                          <Icon size={16} strokeWidth={1.5} />
                        </div>
                        <div>
                          <div className="text-[14px] font-medium leading-tight text-[#28252D]">{item.title}</div>
                          <div className="text-[11px] font-mono text-[#7E778B] mt-0.5">{item.category}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        {item.badge && (
                          <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]">
                            {item.badge}
                          </span>
                        )}
                        <ArrowRight size={14} className={`stroke-[1.5] ${isSelected ? "text-[#5F4A8B]" : "text-[#7E778B]"}`} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Bottom Keyboard Shortcut Hints */}
            <div className="flex items-center justify-between px-5 py-2.5 bg-[#F7F5F2] border-t border-[#E6E1EC] text-[11px] font-mono text-[#7E778B]">
              <span>Navigate with <strong className="text-[#28252D] font-semibold">↑ / ↓</strong></span>
              <span>Select with <strong className="text-[#28252D] font-semibold">↵ Enter</strong></span>
              <span>Close with <strong className="text-[#28252D] font-semibold">Esc</strong></span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

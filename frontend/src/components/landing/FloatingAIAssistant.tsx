"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, X, MessageSquare, ArrowRight, FileSearch, Mic, Briefcase } from "lucide-react";

export default function FloatingAIAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside aria-label="Hirevix. AI Assistant" className="fixed bottom-6 right-6 z-40">
      {/* Popover Card */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[310px] sm:w-[340px] bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-2xl p-5 animate-in fade-in slide-in-from-bottom-3 duration-200 text-left">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E6E1EC]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[var(--hx-primary)] text-white flex items-center justify-center">
                <Sparkles size={15} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#28252D] m-0">Hirevix. Career Copilot</h4>
                <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Online & Ready
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-[#7E778B] hover:text-[#7E778B] p-1 rounded-md"
              aria-label="Close assistant"
            >
              <X size={15} />
            </button>
          </div>

          <p className="text-xs text-[#7E778B] leading-relaxed mb-4">
            Hi! What would you like to achieve with your career profile today?
          </p>

          <div className="space-y-2">
            <Link
              href="/free-ats-checker"
              onClick={() => setIsOpen(false)}
              className="w-full p-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[var(--hx-primary-soft)] border border-[#E6E1EC] text-xs font-semibold text-[#575163] hover:text-[var(--hx-primary)] flex items-center justify-between transition-colors no-underline"
            >
              <span className="flex items-center gap-2">
                <FileSearch size={14} className="text-[var(--hx-primary)]" />
                <span>Check my ATS score (Free)</span>
              </span>
              <ArrowRight size={13} />
            </Link>

            <Link
              href="/interview"
              onClick={() => setIsOpen(false)}
              className="w-full p-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[var(--hx-primary-soft)] border border-[#E6E1EC] text-xs font-semibold text-[#575163] hover:text-[var(--hx-primary)] flex items-center justify-between transition-colors no-underline"
            >
              <span className="flex items-center gap-2">
                <Mic size={14} className="text-amber-600" />
                <span>Start AI mock interview</span>
              </span>
              <ArrowRight size={13} />
            </Link>

            <Link
              href="/jobs"
              onClick={() => setIsOpen(false)}
              className="w-full p-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[var(--hx-primary-soft)] border border-[#E6E1EC] text-xs font-semibold text-[#575163] hover:text-[var(--hx-primary)] flex items-center justify-between transition-colors no-underline"
            >
              <span className="flex items-center gap-2">
                <Briefcase size={14} className="text-[#5F4A8B]" />
                <span>Find matching job roles</span>
              </span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative group px-4 py-3 rounded-full bg-[var(--hx-primary)] text-white shadow-xl hover:bg-[var(--hx-primary-hover)] active:bg-[var(--hx-primary-active)] transition-all flex items-center gap-2.5 border-2 border-white cursor-pointer hover:scale-105"
        aria-label="Open AI Career Assistant"
        aria-expanded={isOpen}
      >
        <Sparkles size={18} className="animate-spin-slow" />
        <span className="text-xs font-bold font-mono tracking-tight hidden sm:inline">
          AI Copilot
        </span>
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-white" />
      </button>
    </aside>
  );
}

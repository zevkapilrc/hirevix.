"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Sparkles,
  Bot,
  User,
  RotateCcw,
  Compass,
  FileText,
  Briefcase,
  Target,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  MessageSquare,
  ShieldCheck,
  Zap,
} from "lucide-react";
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";
import { useHelixStore } from "@/src/store/useHelixStore";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { BackButton } from "@/src/components/ui/BackButton";

const QUICK_PROMPTS = [
  {
    category: "Resume Optimization",
    icon: FileText,
    prompts: [
      "Review my active resume bullets using the STAR framework",
      "Which ATS requirements am I missing or unable to demonstrate?",
      "Quantify my engineering achievements with metrics and impact",
    ],
  },
  {
    category: "Interview Preparation",
    icon: MessageSquare,
    prompts: [
      "Generate 5 challenging technical questions for my target role",
      "Simulate a behavioral interview question on conflict resolution",
      "Explain the ideal architectural response for distributed caching",
    ],
  },
  {
    category: "Career & Market Strategy",
    icon: Target,
    prompts: [
      "What is the market salary benchmark for my current experience level?",
      "Which 3 high-leverage skills should I learn this quarter?",
      "Map out a 12-month promotion trajectory to Staff Engineer",
    ],
  },
];

export default function ChatCopilotPage() {
  const {
    messages,
    isLoading,
    input,
    setInput,
    sendMessage,
    clearConversation,
    getCareerContextSummary,
  } = useHelixStore();

  const { profile } = useCareerProfileStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const contextSummary = getCareerContextSummary();
  const targetRole = profile?.targetRoles?.[0] || contextSummary.targetRole || "Software Engineer";
  const readiness = profile?.careerReadiness || contextSummary.readiness || 74;
  const atsScore = contextSummary.atsScore || 85;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage();
  };

  const handleSelectPrompt = (promptText: string) => {
    setInput(promptText);
    sendMessage(promptText);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#1E191B] flex flex-col font-sans selection:bg-navy-50 selection:text-[#6941F5]">
      {/* ── Global Context-Aware Header ── */}
      <GlobalNavbar />

      {/* ── Main Copilot Shell ── */}
      <div className="flex-1 max-w-[1720px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row gap-6">
        
        {/* ── Left Sidebar: Career Telemetry & Prompt Starters ── */}
        <aside className="lg:w-80 xl:w-96 shrink-0 flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#F0E6EC]">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-[#6941F5]/10 text-[#17143F]">
                  <Bot size={18} />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#1E191B] leading-tight">Helix AI Copilot</h2>
                  <p className="text-[11px] text-[#6B6585] font-medium">Context-Aware Career Engine</p>
                </div>
              </div>
              <button
                type="button"
                onClick={clearConversation}
                title="Reset conversation"
                className="p-1.5 rounded-lg text-[#6B6585] hover:text-[#6941F5] hover:bg-[#F9F2F6] transition-colors border-none bg-transparent cursor-pointer"
              >
                <RotateCcw size={14} />
              </button>
            </div>

            {/* Active Telemetry Chip Strip */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6B6585]">
                Active Profile Context
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[#FBF7FA] border border-[#F0E6EC]">
                  <span className="text-[10px] text-[#6B6585] block">Target Role</span>
                  <span className="font-semibold text-[#1E191B] truncate block mt-0.5" title={targetRole}>
                    {targetRole}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#FBF7FA] border border-[#F0E6EC]">
                  <span className="text-[10px] text-[#6B6585] block">Readiness</span>
                  <span className="font-bold text-[#246342] block mt-0.5">
                    {readiness}% Ready
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Quick Links to Platform Workspaces */}
            <div className="pt-2 border-t border-[#F0E6EC] space-y-1.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6B6585] block mb-1">
                Connected Workspaces
              </span>
              <Link
                href="/resume-ai"
                className="flex items-center justify-between p-2 rounded-lg text-xs font-semibold text-[#1E191B] hover:bg-[#F9F2F6] hover:text-[#6941F5] transition-colors no-underline group"
              >
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-[#17143F]" />
                  <span>Resume Intelligence</span>
                </div>
                <ArrowRight size={12} className="text-[#6B6585] group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/interview"
                className="flex items-center justify-between p-2 rounded-lg text-xs font-semibold text-[#1E191B] hover:bg-[#F9F2F6] hover:text-[#6941F5] transition-colors no-underline group"
              >
                <div className="flex items-center gap-2">
                  <MessageSquare size={14} className="text-[#17143F]" />
                  <span>Interview Arena</span>
                </div>
                <ArrowRight size={12} className="text-[#6B6585] group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/jobs"
                className="flex items-center justify-between p-2 rounded-lg text-xs font-semibold text-[#1E191B] hover:bg-[#F9F2F6] hover:text-[#6941F5] transition-colors no-underline group"
              >
                <div className="flex items-center gap-2">
                  <Briefcase size={14} className="text-[#17143F]" />
                  <span>Job Intelligence</span>
                </div>
                <ArrowRight size={12} className="text-[#6B6585] group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Quick Prompts Accordion */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3 hidden sm:block">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6B6585] block">
              Suggested Explorations
            </span>
            <div className="space-y-3">
              {QUICK_PROMPTS.map((cat) => {
                const Icon = cat.icon;
                return (
                  <div key={cat.category} className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#17143F]">
                      <Icon size={12} />
                      <span>{cat.category}</span>
                    </div>
                    <div className="space-y-1 pl-1">
                      {cat.prompts.map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => handleSelectPrompt(p)}
                          className="w-full text-left p-1.5 rounded-lg text-[11px] text-[#6B6585] hover:text-[#1E191B] hover:bg-[#F9F2F6] transition-colors border-none bg-transparent cursor-pointer leading-tight truncate block"
                          title={p}
                        >
                          &bull; {p}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* ── Main Chat Stream & Interactive Response Area ── */}
        <main className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col overflow-hidden min-h-[600px] max-h-[82vh]">
          {/* Top Bar inside Chat */}
          <div className="px-5 py-3.5 border-b border-[#F0E6EC] bg-[#FCF9FB] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#246342] animate-pulse" />
              <span className="text-xs font-bold text-[#1E191B]">Helix Active Session</span>
              <span className="text-xs text-[#6B6585]">&bull;</span>
              <span className="text-[11px] font-mono text-[#6B6585]">Direct Career Telemetry Active</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#6B6585]">
              <ShieldCheck size={14} className="text-[#246342]" />
              <span>Evidence-Backed AI</span>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4 my-auto">
                <div className="w-16 h-16 rounded-2xl bg-[#6941F5]/10 text-[#17143F] flex items-center justify-center">
                  <Sparkles size={28} />
                </div>
                <div className="max-w-md space-y-1.5">
                  <h3 className="text-lg font-bold text-[#1E191B]">How can Helix accelerate you today?</h3>
                  <p className="text-xs text-[#6B6585] leading-relaxed">
                    Ask anything about resume bullets, ATS scoring, interview roleplays, salary benchmarking, or skills acquisition.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 justify-center max-w-lg pt-2">
                  {QUICK_PROMPTS[0].prompts.slice(0, 2).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => handleSelectPrompt(p)}
                      className="px-3 py-1.5 rounded-full bg-[#FBF7FA] hover:bg-[#F9F2F6] border border-slate-200 text-xs font-medium text-[#1E191B] transition-colors cursor-pointer"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m) => {
                const isUser = m.role === "user";
                return (
                  <div
                    key={m.id}
                    className={`flex gap-3 max-w-3xl ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        isUser
                          ? "bg-[#6941F5] text-white"
                          : "bg-[#F0E6EC] text-[#17143F]"
                      }`}
                    >
                      {isUser ? <User size={15} /> : <Bot size={15} />}
                    </div>
                    <div
                      className={`p-4 rounded-2xl text-xs sm:text-[13px] leading-relaxed space-y-2 shadow-2xs ${
                        isUser
                          ? "bg-[#6941F5] text-white rounded-tr-xs"
                          : "bg-[#FAF7F9] text-[#1E191B] border border-[#F0E6EC] rounded-tl-xs"
                      }`}
                    >
                      <p className="whitespace-pre-wrap m-0 font-normal">{m.content}</p>

                      {/* Evidence Pill (Assistant only) */}
                      {!isUser && m.evidence && (
                        <div className="pt-2 border-t border-slate-200/60 space-y-1 text-[11px] text-[#6B6585]">
                          {m.evidence.facts?.length > 0 && (
                            <div className="flex items-center gap-1.5 font-semibold text-[#246342]">
                              <CheckCircle2 size={12} />
                              <span>Verified: {m.evidence.facts[0]}</span>
                            </div>
                          )}
                          {m.evidence.recommendations?.length > 0 && (
                            <div className="flex items-center gap-1.5 font-medium text-[#17143F]">
                              <Lightbulb size={12} />
                              <span>Next step: {m.evidence.recommendations[0]}</span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Action Links */}
                      {!isUser && m.action_links && m.action_links.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {m.action_links.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-[#17143F] hover:bg-[#F9F2F6] transition-colors no-underline"
                            >
                              <span>{link.label}</span>
                              <ArrowRight size={10} />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}

            {isLoading && (
              <div className="flex gap-3 max-w-xl mr-auto items-center">
                <div className="w-8 h-8 rounded-full bg-[#F0E6EC] text-[#17143F] flex items-center justify-center shrink-0">
                  <Bot size={15} />
                </div>
                <div className="p-3.5 rounded-2xl bg-[#FAF7F9] border border-[#F0E6EC] flex items-center gap-2 text-xs text-[#6B6585]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5] animate-ping" />
                  <span>Helix is reasoning and synthesizing career evidence...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Bar */}
          <form
            onSubmit={handleSend}
            className="p-3 sm:p-4 border-t border-[#F0E6EC] bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Helix anything about your career, resume, or interviews..."
              disabled={isLoading}
              className="flex-1 px-4 py-3 rounded-xl bg-[#FBF7FA] hover:bg-white focus:bg-white border border-slate-200 focus:border-[#6941F5] text-xs sm:text-sm text-[#1E191B] placeholder-[#8F818A] outline-none focus:ring-2 focus:ring-[#6941F5]/20/15 transition-all"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-3 rounded-xl bg-[#6941F5] hover:bg-[#0B1D33] text-white disabled:opacity-40 transition-all cursor-pointer border-none shadow-xs shrink-0"
              aria-label="Send prompt"
            >
              <Send size={16} />
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}

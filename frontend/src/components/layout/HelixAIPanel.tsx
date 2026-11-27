"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  X,
  Maximize2,
  Minimize2,
  Bot,
  User,
  ExternalLink,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  FileText,
  Check,
  Ban,
  Compass,
  Briefcase,
  Target,
  Cpu,
  History,
  Plus,
  Trash2,
  Sparkles,
  Copy,
} from "lucide-react";

function renderInlineMarkdown(text: string, isUser: boolean): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((chunk, idx) => {
    if (chunk.startsWith("**") && chunk.endsWith("**") && chunk.length > 4) {
      return (
        <strong
          key={idx}
          className={isUser ? "text-white font-bold" : "text-[#0B1220] font-bold"}
        >
          {chunk.slice(2, -2)}
        </strong>
      );
    }
    if (chunk.startsWith("`") && chunk.endsWith("`") && chunk.length > 2) {
      return (
        <code
          key={idx}
          className={`px-1.5 py-0.5 rounded font-mono text-[11px] ${
            isUser
              ? "bg-white/20 text-white"
              : "bg-[#EFEAFF] text-[#4C24D9] border border-[#DDD4FF]"
          }`}
        >
          {chunk.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{chunk}</React.Fragment>;
  });
}

function HelixMarkdownMessage({ content, isUser }: { content: string; isUser: boolean }) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const blocks = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2 text-[12.5px] leading-relaxed">
      {blocks.map((block, bIdx) => {
        if (block.startsWith("```") && block.endsWith("```")) {
          const inner = block.slice(3, -3);
          const firstNewline = inner.indexOf("\n");
          const lang = firstNewline !== -1 ? inner.slice(0, firstNewline).trim() : "code";
          const codeBody = firstNewline !== -1 ? inner.slice(firstNewline + 1) : inner;

          return (
            <div
              key={bIdx}
              className="rounded-xl overflow-hidden border border-[#231D4F] bg-[#0D0A24] text-[#F4F2FF] my-1.5 text-left"
            >
              <div className="flex items-center justify-between px-3 py-1.5 bg-[#17123B] border-b border-white/10 text-[10px] font-mono text-[#BDB5EE]">
                <span>{lang || "code"}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(codeBody);
                    setCopiedIdx(bIdx);
                    setTimeout(() => setCopiedIdx(null), 1500);
                  }}
                  className="inline-flex items-center gap-1 text-[10px] text-[#C9C1FA] hover:text-white cursor-pointer bg-transparent border-none p-0"
                >
                  {copiedIdx === bIdx ? <Check size={11} /> : <Copy size={11} />}
                  <span>{copiedIdx === bIdx ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <pre className="p-3 m-0 overflow-x-auto text-[11.5px] font-mono leading-relaxed">
                <code>{codeBody}</code>
              </pre>
            </div>
          );
        }

        const lines = block.split("\n");
        return (
          <div key={bIdx} className="space-y-1">
            {lines.map((rawLine, lIdx) => {
              const line = rawLine.trimEnd();
              if (!line.trim()) return <div key={lIdx} className="h-1" />;

              if (/^#{1,3}\s+/.test(line)) {
                return (
                  <div
                    key={lIdx}
                    className={`font-extrabold pt-1 ${
                      isUser ? "text-white" : "text-[#17143F]"
                    } text-[13px]`}
                  >
                    {renderInlineMarkdown(line.replace(/^#{1,3}\s+/, ""), isUser)}
                  </div>
                );
              }
              if (line.startsWith("> ")) {
                return (
                  <blockquote
                    key={lIdx}
                    className="my-1 pl-2.5 border-l-2 border-[#6941F5] italic text-[12px] text-[#334155] bg-white/70 py-1 rounded-r"
                  >
                    {renderInlineMarkdown(line.replace(/^>\s*/, ""), isUser)}
                  </blockquote>
                );
              }
              if (/^\s*(\•|-|\*)\s+/.test(line)) {
                const isNested = /^\s{2,}/.test(line);
                return (
                  <div key={lIdx} className={`flex items-start gap-1.5 ${isNested ? "pl-3" : ""}`}>
                    <span className={isUser ? "text-white/80 font-bold" : "text-[#6941F5] font-bold"}>
                      •
                    </span>
                    <span className="flex-1">
                      {renderInlineMarkdown(line.replace(/^\s*(\•|-|\*)\s+/, ""), isUser)}
                    </span>
                  </div>
                );
              }
              if (/^\s*\d+\.\s+/.test(line)) {
                const isNested = /^\s{2,}/.test(line);
                const match = line.match(/^\s*(\d+\.)\s+(.*)$/);
                return (
                  <div key={lIdx} className={`flex items-start gap-1.5 ${isNested ? "pl-3" : ""}`}>
                    <span className="font-mono font-bold text-[#6941F5] text-[11.5px]">
                      {match?.[1]}
                    </span>
                    <span className="flex-1">
                      {renderInlineMarkdown(match?.[2] || line, isUser)}
                    </span>
                  </div>
                );
              }
              return <div key={lIdx}>{renderInlineMarkdown(line, isUser)}</div>;
            })}
          </div>
        );
      })}
    </div>
  );
}
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useHelixStore } from "@/src/store/useHelixStore";

const PAGE_CONTEXT_HINTS: Record<string, { title: string; hint: string; starters: string[] }> = {
  "/dashboard": {
    title: "Executive Dashboard",
    hint: "I'm monitoring your overall career velocity, ATS score, and application milestones.",
    starters: [
      "How well does my current resume match my target role?",
      "Which resume improvements should I prioritize?",
      "What skills should I learn next to improve my readiness?",
    ],
  },
  "/resume/builder": {
    title: "Resume Builder",
    hint: "I'm synced with your active resume document. Ask me to rewrite bullets or check section completeness.",
    starters: [
      "Rewrite my latest project bullet using the STAR method",
      "Which requirements am I missing or unable to demonstrate?",
      "Check my resume summary for strong role alignment",
    ],
  },
  "/resume-ai": {
    title: "Resume Intelligence",
    hint: "I'm connected to your resume text. Ask me to optimize achievements or structure.",
    starters: [
      "Strengthen my experience bullets with action verbs",
      "Explain the biggest gaps in my resume",
      "How can I quantify my engineering impact honestly?",
    ],
  },
  "/resume/analyze/pipeline": {
    title: "ATS Pipeline",
    hint: "I can explain parser findings, section recognition, and keyword coverage.",
    starters: [
      "Why did my ATS score drop or improve?",
      "Which evidenced skills are recognized by the parser?",
      "Explain what ATS scanners look for in work experience",
    ],
  },
  "/job-matches": {
    title: "Job Intelligence",
    hint: "I can compare open job requirements against your evidenced profile.",
    starters: [
      "Which opportunities are most relevant to my profile?",
      "Explain why I match or don't match these roles",
      "Tailor my summary for high-match job listings",
    ],
  },
  "/interview": {
    title: "Interview Arena",
    hint: "I can generate realistic technical or behavioral questions for your target role.",
    starters: [
      "Give me a behavioral question for leadership",
      "How do I structure a STAR answer for technical trade-offs?",
      "Prepare practice questions for my target role",
    ],
  },
  "/learning-hub": {
    title: "Learning Hub",
    hint: "I can identify your highest-leverage skill gaps and recommend curated resources.",
    starters: [
      "What should I learn next, and why?",
      "How long to realistically learn my missing skills?",
      "Suggest a hands-on project to demonstrate my stack",
    ],
  },
  "/career-path": {
    title: "Career Trajectory",
    hint: "I can evaluate your 5-year career progression and seniority benchmarks.",
    starters: [
      "What has improved since my last assessment?",
      "What is the salary trajectory for my target role?",
      "How do I transition to senior/staff level?",
    ],
  },
};

const DEFAULT_HINT = {
  title: "Career Intelligence",
  hint: "I'm synced with your resume, target roles, and interview preparation.",
  starters: [
    "How well does my current resume match this role?",
    "Which resume improvements should I prioritize?",
    "What should I learn next, and why?",
    "Prepare practice interview questions for my target role",
  ],
};

export default function HelixAIPanel() {
  const pathname = usePathname();
  const {
    isOpen,
    isExpanded,
    isLoading,
    input,
    messages,
    conversationId,
    conversations,
    usage,
    openHelix,
    closeHelix,
    setExpanded,
    setInput,
    sendMessage,
    applyProposedChange,
    dismissProposedChange,
    executeToolAction,
    switchConversation,
    deleteConversationById,
    newConversation,
    clearConversation,
    getCareerContextSummary,
  } = useHelixStore();

  const [showHistoryDrawer, setShowHistoryDrawer] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const contextSummary = getCareerContextSummary();
  const pageHint = PAGE_CONTEXT_HINTS[pathname] || DEFAULT_HINT;

  const isPublicOrAdminShell =
    !pathname ||
    pathname === "/" ||
    pathname.startsWith("/pricing") ||
    pathname.startsWith("/about") ||
    pathname.startsWith("/contact") ||
    pathname.startsWith("/privacy") ||
    pathname.startsWith("/terms") ||
    pathname.startsWith("/refund") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/signup") ||
    pathname.startsWith("/signin") ||
    pathname.startsWith("/verify") ||
    pathname.startsWith("/forgot-password") ||
    pathname.startsWith("/reset-password") ||
    pathname.startsWith("/onboarding") ||
    pathname.startsWith("/career-onboarding") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/enterprise") ||
    pathname.startsWith("/maintenance") ||
    pathname.startsWith("/offline") ||
    pathname.startsWith("/resume/builder") ||
    pathname.startsWith("/cover-letter") ||
    pathname.startsWith("/templates/studio");

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  if (isPublicOrAdminShell && !isOpen) {
    return null;
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(undefined, pathname);
    }
  };

  return (
    <div className="fixed bottom-20 right-3 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-3 pointer-events-none max-w-[calc(100vw-24px)]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className={`rounded-2xl border flex flex-col overflow-hidden bg-white border-[#E7E3F5] shadow-2xl pointer-events-auto max-h-[calc(100vh-32px)] ${
              isExpanded
                ? "w-[calc(100vw-24px)] sm:w-[540px] h-[680px]"
                : "w-[calc(100vw-24px)] sm:w-[390px] h-[560px]"
            }`}
            style={{
              boxShadow: "0 20px 48px -10px rgba(11, 18, 32, 0.22), 0 0 1px 1px rgba(11, 18, 32, 0.05)",
            }}
          >
            {/* ── TOP EXECUTIVE BAR ── */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0B1220] border-b border-[#1E293B] text-white shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="relative w-8 h-8 rounded-xl bg-gradient-to-tr from-[#6941F5] to-[#5427D9] flex items-center justify-center text-white shadow-xs">
                  <Bot size={16} />
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#0B1220]" />
                </div>
                <div>
                  <div className="text-[13px] font-bold tracking-tight text-white flex items-center gap-1.5">
                    <span>Helix AI Copilot</span>
                    <span className="text-[9.5px] font-mono font-bold bg-[#6941F5]/30 text-[#93C5FD] px-1.5 py-0.2 rounded">
                      Live
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-300">
                    {pageHint.title} · Grounded Intelligence
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    newConversation();
                    setShowHistoryDrawer(false);
                  }}
                  title="New conversation"
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer border-none bg-transparent"
                >
                  <Plus size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setShowHistoryDrawer((v) => !v)}
                  title="Conversation history"
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer border-none ${
                    showHistoryDrawer
                      ? "bg-[#6941F5] text-white"
                      : "text-slate-300 hover:text-white hover:bg-slate-800 bg-transparent"
                  }`}
                >
                  <History size={12} />
                </button>
                <button
                  type="button"
                  onClick={clearConversation}
                  title="Reset chat"
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer border-none bg-transparent"
                >
                  <RotateCcw size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(!isExpanded)}
                  title={isExpanded ? "Collapse panel" : "Expand panel"}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer border-none bg-transparent hidden sm:flex"
                >
                  {isExpanded ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
                </button>
                <button
                  type="button"
                  onClick={closeHelix}
                  title="Close Helix"
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer border-none bg-transparent"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* ── CONVERSATION HISTORY PANEL ── */}
            {showHistoryDrawer && (
              <div className="px-4 py-3 bg-[#FAF8FF] border-b border-[#E7E3F5] max-h-48 overflow-y-auto space-y-1.5 shrink-0">
                <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-[#51607A]">
                  <span>Saved Sessions ({conversations.length})</span>
                  <button
                    type="button"
                    onClick={() => {
                      newConversation();
                      setShowHistoryDrawer(false);
                    }}
                    className="text-[#6941F5] hover:underline cursor-pointer bg-transparent border-none text-[10px] font-bold"
                  >
                    + New Chat
                  </button>
                </div>
                {conversations.length === 0 ? (
                  <p className="text-[11px] text-[#51607A] m-0">
                    Sign in to persist conversations across devices and sessions.
                  </p>
                ) : (
                  conversations.map((conv) => (
                    <div
                      key={conv.id}
                      className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[11px] border ${
                        conv.id === conversationId
                          ? "bg-[#F0ECFF] border-[#6941F5]/40 text-[#17143F] font-semibold"
                          : "bg-white border-[#E7E3F5] text-[#334155]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          switchConversation(conv.id);
                          setShowHistoryDrawer(false);
                        }}
                        className="truncate flex-1 text-left cursor-pointer bg-transparent border-none text-inherit p-0"
                      >
                        {conv.title || "Career Session"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteConversationById(conv.id)}
                        title="Delete session"
                        className="text-slate-400 hover:text-rose-600 cursor-pointer bg-transparent border-none p-0.5"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* ── CONTEXT STATUS RIBBON ── */}
            <div className="px-4 py-2 bg-[#F8FAFC] border-b border-[#E7E3F5] flex items-center justify-between gap-2 text-[11px] text-[#51607A]">
              <div className="flex items-center gap-1.5 truncate min-w-0">
                <Target size={12} className="text-[#120D2B] shrink-0" />
                <span className="truncate">
                  Role: <strong className="text-[#0B1220] font-semibold">{contextSummary.targetRole}</strong>
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {usage && (
                  <span
                    className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                      usage.is_pro
                        ? "bg-[#F0ECFF] text-[#6941F5] border-[#D8CEFF]"
                        : usage.remaining <= 3
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-white text-[#51607A] border-[#E7E3F5]"
                    }`}
                  >
                    {usage.is_pro ? "Pro" : `${usage.remaining}/${usage.limit} left`}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#10B981] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                  <TrendingUp size={10} />
                  <span>{contextSummary.atsScore}% ATS</span>
                </span>
              </div>
            </div>

            {/* ── MESSAGES VIEWPORT ── */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FFFFFF]">
              {messages.map((msg) => {
                const isUser = msg.role === "user";

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-xl bg-[#0B1220] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <Bot size={13} />
                      </div>
                    )}

                    <div className={`space-y-2 max-w-[85%] ${isUser ? "text-right" : "text-left"}`}>
                      {/* Message Bubble (Hidden while waiting for first streamed token) */}
                      {msg.content && (
                        <div
                          className={`p-3.5 rounded-2xl shadow-2xs ${
                            isUser
                              ? "bg-[#6941F5] text-white rounded-tr-xs"
                              : "bg-[#F8FAFC] border border-[#E7E3F5] text-[#0B1220] rounded-tl-xs"
                          }`}
                        >
                          <HelixMarkdownMessage content={msg.content} isUser={isUser} />
                        </div>
                      )}

                      {/* ── 3-TIER EVIDENCE CARDS (FACTS / INFERENCES / RECOMMENDATIONS) ── */}
                      {!isUser &&
                        msg.evidence &&
                        (msg.evidence.facts?.length > 0 ||
                          msg.evidence.inferences?.length > 0 ||
                          msg.evidence.recommendations?.length > 0) && (
                        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E7E3F5] text-left space-y-1.5">
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A] flex items-center justify-between">
                            <span>Evidence Breakdown</span>
                            <span className="text-[#120D2B]">Grounded</span>
                          </div>

                          {msg.evidence.facts?.length > 0 && (
                            <div className="text-[11px] text-[#334155] flex items-start gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] mt-1.5 shrink-0" />
                              <span>
                                <strong className="text-[#10B981]">Known Fact:</strong> {msg.evidence.facts.join("; ")}
                              </span>
                            </div>
                          )}

                          {msg.evidence.inferences?.length > 0 && (
                            <div className="text-[11px] text-[#334155] flex items-start gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-1.5 shrink-0" />
                              <span>
                                <strong className="text-[#B45309]">Inference:</strong> {msg.evidence.inferences.join("; ")}
                              </span>
                            </div>
                          )}

                          {msg.evidence.recommendations?.length > 0 && (
                            <div className="text-[11px] text-[#334155] flex items-start gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5] mt-1.5 shrink-0" />
                              <span>
                                <strong className="text-[#120D2B]">Recommended:</strong> {msg.evidence.recommendations.join("; ")}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* ── PROPOSED CHANGE DIFF CARD (BULLET / SUMMARY REWRITE) ── */}
                      {!isUser && msg.proposed_change && !msg.proposed_change.dismissed && (
                        <div className="p-3.5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-left space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold uppercase text-[#5427D9] flex items-center gap-1">
                              <Cpu size={11} />
                              <span>{msg.proposed_change.title}</span>
                            </span>
                            {msg.applied && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                <Check size={10} />
                                <span>Applied to Resume</span>
                              </span>
                            )}
                          </div>

                          {msg.proposed_change.originalText && (
                            <div className="p-2 rounded bg-red-50/60 border border-red-200 text-[11px] text-red-900 line-through">
                              {msg.proposed_change.originalText}
                            </div>
                          )}

                          {msg.proposed_change.proposedText && (
                            <div className="p-2 rounded bg-emerald-50/70 border border-emerald-200 text-[11.5px] text-emerald-950 font-medium">
                              {msg.proposed_change.proposedText}
                            </div>
                          )}

                          {msg.proposed_change.explanation && (
                            <div className="text-[11px] text-[#51607A] italic">
                              Why: {msg.proposed_change.explanation}
                            </div>
                          )}

                          {!msg.applied && (
                            <div className="flex items-center gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => applyProposedChange(msg.id)}
                                className="px-3 py-1.5 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] text-white text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer border-none shadow-xs transition-colors"
                              >
                                <Check size={12} />
                                <span>Apply to Resume</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => dismissProposedChange(msg.id)}
                                className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-[#51607A] text-[11px] font-semibold flex items-center gap-1 cursor-pointer border border-[#E7E3F5] transition-colors"
                              >
                                <Ban size={11} />
                                <span>Dismiss</span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {/* ── CONFIRMED TOOL EXECUTION CARD ── */}
                      {!isUser && msg.tool_suggestion && !msg.tool_result && (
                        <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#D8CEFF] text-left space-y-2">
                          <div className="text-[10px] font-mono font-bold uppercase text-[#6941F5] flex items-center gap-1">
                            <Sparkles size={11} />
                            <span>Executable Action · {msg.tool_suggestion.label}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => executeToolAction(msg.id, msg.tool_suggestion!)}
                            className="px-3 py-1.5 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] text-white text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer border-none shadow-xs transition-colors"
                          >
                            <Check size={12} />
                            <span>Confirm & Execute Action</span>
                          </button>
                        </div>
                      )}

                      {!isUser && msg.tool_result && (
                        <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-left space-y-1.5 text-[11px] text-emerald-950">
                          <div className="font-bold flex items-center gap-1.5 text-emerald-800">
                            <CheckCircle2 size={13} />
                            <span>{msg.tool_result.message || "Action Executed"}</span>
                          </div>
                          {msg.tool_result.draft && (
                            <div className="p-2 rounded bg-white border border-emerald-200 whitespace-pre-wrap text-[#17143F]">
                              {msg.tool_result.draft}
                            </div>
                          )}
                          {msg.tool_result.redirect_url && (
                            <Link
                              href={msg.tool_result.redirect_url}
                              onClick={closeHelix}
                              className="inline-flex items-center gap-1 font-bold text-[#6941F5] hover:underline"
                            >
                              <span>Open Now</span>
                              <ExternalLink size={10} />
                            </Link>
                          )}
                        </div>
                      )}

                      {!isUser && msg.limitations && msg.limitations.length > 0 && (
                        <div className="px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-left text-[10px] text-amber-900">
                          <strong>Notice:</strong> {msg.limitations[0]}
                        </div>
                      )}

                      {/* ── ACTION LINKS ── */}
                      {!isUser && msg.action_links && msg.action_links.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-0.5 text-left">
                          {msg.action_links.map((link, idx) => (
                            <Link
                              key={idx}
                              href={link.href}
                              onClick={closeHelix}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EEE9E0] hover:bg-[#FAF8FF] border border-[#E7E3F5] text-[#120D2B] text-[11px] font-semibold transition-colors no-underline"
                            >
                              <span>{link.label}</span>
                              <ExternalLink size={10} />
                            </Link>
                          ))}
                        </div>
                      )}

                      {/* ── SUGGESTED FOLLOWUPS ── */}
                      {!isUser && msg.suggested_followups && msg.suggested_followups.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1 text-left">
                          {msg.suggested_followups.map((sug, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => sendMessage(sug, pathname)}
                              className="px-2.5 py-1 rounded-md bg-white hover:bg-[#F8FAFC] border border-[#E7E3F5] text-[10.5px] text-[#475569] hover:text-[#0B1220] transition-all cursor-pointer text-left shadow-2xs"
                            >
                              💡 {sug}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {isUser && (
                      <div className="w-7 h-7 rounded-xl bg-[#6941F5] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <User size={13} />
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Thinking Indicator */}
              {isLoading && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[#F8FAFC] border border-[#E7E3F5] text-[12px] text-[#51607A]">
                  <div className="w-6 h-6 rounded-lg bg-[#0B1220] text-white flex items-center justify-center shrink-0">
                    <Bot size={12} />
                  </div>
                  <div className="flex-1 flex items-center justify-between">
                    <span>Evaluating verified profile and career benchmarks…</span>
                    <div className="flex items-center gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-[#6941F5]"
                          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* ── CONVERSATION STARTERS (WHEN 1 TURN) ── */}
            {messages.length <= 1 && (
              <div className="px-4 py-2 bg-[#F8FAFC] border-t border-[#E7E3F5]">
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A] mb-1.5">
                  Suggested Career Inquiries
                </div>
                <div className="flex flex-col gap-1">
                  {pageHint.starters.map((starter, sIdx) => (
                    <button
                      key={sIdx}
                      type="button"
                      onClick={() => sendMessage(starter, pathname)}
                      className="text-left text-[11px] text-[#334155] hover:text-[#0B1220] px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#EEE9E0] border border-[#E7E3F5] hover:border-[#E7E3F5] transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>{starter}</span>
                      <span className="text-[#120D2B] font-bold">&rarr;</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ── FOCUSED COMPOSER ── */}
            <div className="p-3 bg-[#F8FAFC] border-t border-[#E7E3F5] shrink-0">
              <div className="flex items-end gap-2 bg-white rounded-xl p-2 border border-[#E7E3F5] focus-within:border-[#6941F5] focus-within:ring-2 focus-within:ring-[#6941F5]/10 transition-all shadow-2xs">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask Helix anything — code, career, or Q&A..."
                  rows={1}
                  disabled={isLoading}
                  className="flex-1 bg-transparent text-[12px] text-[#0B1220] placeholder:text-[#94A3B8] resize-none focus:outline-none leading-relaxed max-h-20"
                />
                <button
                  type="button"
                  onClick={() => sendMessage(undefined, pathname)}
                  disabled={!input.trim() || isLoading}
                  className="w-7 h-7 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] disabled:opacity-40 text-white flex items-center justify-center shrink-0 border-none cursor-pointer transition-colors shadow-xs"
                >
                  <Send size={12} />
                </button>
              </div>
              <div className="flex items-center justify-between mt-1 px-1 text-[9px] text-[#94A3B8] font-mono">
                <span>Enter to send · Shift+Enter newline</span>
                <span>Hyrevix Intelligence</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FLOATING TRIGGER PILL (PREMIUM OBSIDIAN + VIOLET AI DOCK) ── */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.88, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 10 }}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openHelix()}
            className="group relative overflow-hidden flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-[#0D0A24]/95 backdrop-blur-md text-white border border-[#A78BFA]/35 shadow-[0_14px_34px_-6px_rgba(23,20,63,0.58),0_0_0_1px_rgba(167,139,250,0.18)] hover:border-[#C4B5FD]/60 hover:shadow-[0_18px_40px_-6px_rgba(105,65,245,0.48)] cursor-pointer transition-all duration-200 pointer-events-auto"
            aria-label="Open Helix AI Copilot"
          >
            {/* Subtle hover specular sweep */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />

            {/* Bespoke Sapphire-Violet AI Emblem */}
            <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-[#7C5CFF] via-[#6941F5] to-[#4322C7] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_12px_rgba(105,65,245,0.45)] shrink-0">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-white"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2.5L14.3 9.7L21.5 12L14.3 14.3L12 21.5L9.7 14.3L2.5 12L9.7 9.7L12 2.5Z"
                  fill="currentColor"
                />
                <circle cx="18.2" cy="5.8" r="1.35" fill="#DDD6FE" />
              </svg>
            </span>

            <span className="flex flex-col items-start leading-none text-left">
              <span className="text-[12.5px] font-extrabold tracking-tight text-white flex items-center gap-1.5">
                <span>Ask Helix</span>
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-[#6941F5]/30 border border-[#A78BFA]/35 text-[#DDD6FE]">
                  AI
                </span>
              </span>
              <span className="text-[10px] font-medium text-[#BDB6E8] mt-0.5 hidden sm:inline">
                Ask anything · Instant answers
              </span>
            </span>

            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] ml-0.5 shrink-0" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

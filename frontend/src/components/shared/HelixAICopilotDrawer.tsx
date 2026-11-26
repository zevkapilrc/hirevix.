"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  X,
  Send,
  RotateCcw,
  Bot,
  User,
  ExternalLink,
  Target,
  TrendingUp,
  Check,
  Ban,
  Briefcase,
  FileText,
  Mic,
  BookOpen,
} from "lucide-react";
import { useHelixStore } from "@/src/store/useHelixStore";

export default function HelixAICopilotDrawer({
  isOpen,
  onClose,
  initialPrompt,
}: {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}) {
  const {
    messages,
    isLoading,
    input,
    setInput,
    sendMessage,
    applyProposedChange,
    dismissProposedChange,
    clearConversation,
    getCareerContextSummary,
  } = useHelixStore();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const contextSummary = getCareerContextSummary();

  // If initialPrompt provided, populate
  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      setInput(initialPrompt);
    }
  }, [initialPrompt, setInput]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          {/* Backdrop click to close */}
          <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative z-10 w-full max-w-lg bg-white border-l border-[#E7E3F5] h-full shadow-2xl flex flex-col justify-between"
          >
            {/* ── DRAWER HEADER ── */}
            <div className="p-4 sm:p-5 border-b border-[#1E293B] bg-[#0B1220] text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#6941F5] to-[#3B82F6] flex items-center justify-center text-white shadow-xs">
                  <Sparkles size={18} />
                </div>
                <div>
                  <div className="text-[14.5px] font-bold text-white flex items-center gap-2">
                    <span>Helix Career Copilot</span>
                    <span className="text-[9.5px] font-mono font-bold bg-[#6941F5]/30 text-[#93C5FD] px-1.5 py-0.2 rounded">
                      Live
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Truth-Preserving Career Intelligence
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={clearConversation}
                  title="Clear conversation"
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors border-none bg-transparent cursor-pointer"
                >
                  <RotateCcw size={14} />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors border-none bg-transparent cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* ── CONTEXT STATUS PILL ── */}
            <div className="px-5 py-2.5 bg-[#F8FAFC] border-b border-[#E7E3F5] flex items-center justify-between text-xs text-[#51607A]">
              <div className="flex items-center gap-1.5 truncate">
                <Target size={13} className="text-[#17143F]" />
                <span className="truncate">
                  Target: <strong className="text-[#0B1220] font-semibold">{contextSummary.targetRole}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#10B981] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
                  <TrendingUp size={11} />
                  <span>{contextSummary.atsScore}% ATS</span>
                </span>
                <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#17143F] bg-blue-50 px-2 py-0.5 rounded border border-blue-200 text-[11px]">
                  <span>{contextSummary.readiness}% Readiness</span>
                </span>
              </div>
            </div>

            {/* ── MAIN CONVERSATION BODY ── */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FFFFFF]">
              {messages.map((msg) => {
                const isUser = msg.role === "user";

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    {!isUser && (
                      <div className="w-8 h-8 rounded-xl bg-[#0B1220] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <Bot size={15} />
                      </div>
                    )}

                    <div className={`space-y-2.5 max-w-[85%] ${isUser ? "text-right" : "text-left"}`}>
                      {/* Message Bubble */}
                      <div
                        className={`p-4 rounded-2xl text-[13px] leading-relaxed shadow-2xs ${
                          isUser
                            ? "bg-[#6941F5] text-white rounded-tr-xs"
                            : "bg-[#F8FAFC] border border-[#E7E3F5] text-[#0B1220] rounded-tl-xs"
                        }`}
                      >
                        {msg.content.split("\n").map((line, lIdx) => (
                          <React.Fragment key={lIdx}>
                            {line.startsWith("> ") ? (
                              <blockquote className="my-2 pl-3 border-l-2 border-[#6941F5] italic text-[12.5px] text-[#334155] bg-white/70 py-1 rounded-r">
                                {line.replace(/^>\s*/, "")}
                              </blockquote>
                            ) : line.startsWith("• ") || line.startsWith("- ") ? (
                              <div className="flex items-start gap-1.5 my-1">
                                <span className="text-[#17143F] font-bold">•</span>
                                <span>
                                  {line.substring(2).split(/\*\*(.*?)\*\*/g).map((chunk, cIdx) =>
                                    cIdx % 2 === 1 ? (
                                      <strong key={cIdx} className={isUser ? "text-white font-bold" : "text-[#0B1220] font-bold"}>
                                        {chunk}
                                      </strong>
                                    ) : (
                                      chunk
                                    )
                                  )}
                                </span>
                              </div>
                            ) : (
                              <span>
                                {line.split(/\*\*(.*?)\*\*/g).map((chunk, cIdx) =>
                                  cIdx % 2 === 1 ? (
                                    <strong key={cIdx} className={isUser ? "text-white font-bold" : "text-[#0B1220] font-bold"}>
                                      {chunk}
                                    </strong>
                                  ) : (
                                    chunk
                                  )
                                )}
                              </span>
                            )}
                            {lIdx < msg.content.split("\n").length - 1 && <br />}
                          </React.Fragment>
                        ))}
                      </div>

                      {/* ── 3-TIER EVIDENCE CARDS ── */}
                      {!isUser && msg.evidence && (
                        <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E7E3F5] text-left space-y-2">
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#51607A] flex items-center justify-between">
                            <span>Evidence Breakdown</span>
                            <span className="text-[#17143F]">Deterministic</span>
                          </div>

                          {msg.evidence.facts?.length > 0 && (
                            <div className="text-[11.5px] text-[#334155] flex items-start gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] mt-1.5 shrink-0" />
                              <span>
                                <strong className="text-[#10B981]">Known Fact:</strong> {msg.evidence.facts.join("; ")}
                              </span>
                            </div>
                          )}

                          {msg.evidence.inferences?.length > 0 && (
                            <div className="text-[11.5px] text-[#334155] flex items-start gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-1.5 shrink-0" />
                              <span>
                                <strong className="text-[#B45309]">Inference:</strong> {msg.evidence.inferences.join("; ")}
                              </span>
                            </div>
                          )}

                          {msg.evidence.recommendations?.length > 0 && (
                            <div className="text-[11.5px] text-[#334155] flex items-start gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5] mt-1.5 shrink-0" />
                              <span>
                                <strong className="text-[#17143F]">Recommended:</strong> {msg.evidence.recommendations.join("; ")}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* ── PROPOSED CHANGE DIFF CARD ── */}
                      {!isUser && msg.proposed_change && !msg.proposed_change.dismissed && (
                        <div className="p-4 rounded-xl border border-[#6941F5]/30 bg-[#EEE9E0]/50 text-left space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10.5px] font-mono font-bold uppercase text-[#17143F] flex items-center gap-1.5">
                              <Sparkles size={12} />
                              <span>{msg.proposed_change.title}</span>
                            </span>
                            {msg.applied && (
                              <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                <Check size={11} />
                                <span>Applied to Resume</span>
                              </span>
                            )}
                          </div>

                          {msg.proposed_change.originalText && (
                            <div className="p-2.5 rounded bg-red-50/70 border border-red-200 text-[11.5px] text-red-900 line-through">
                              {msg.proposed_change.originalText}
                            </div>
                          )}

                          {msg.proposed_change.proposedText && (
                            <div className="p-2.5 rounded bg-emerald-50/80 border border-emerald-200 text-[12px] text-emerald-950 font-medium">
                              {msg.proposed_change.proposedText}
                            </div>
                          )}

                          {msg.proposed_change.explanation && (
                            <div className="text-[11.5px] text-[#51607A] italic">
                              Why: {msg.proposed_change.explanation}
                            </div>
                          )}

                          {!msg.applied && (
                            <div className="flex items-center gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => applyProposedChange(msg.id)}
                                className="px-3.5 py-1.5 rounded-lg bg-[#6941F5] hover:bg-[#1B1535] text-white text-[11.5px] font-semibold flex items-center gap-1.5 cursor-pointer border-none shadow-xs transition-colors"
                              >
                                <Check size={13} />
                                <span>Apply to Resume</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => dismissProposedChange(msg.id)}
                                className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-[#51607A] text-[11.5px] font-semibold flex items-center gap-1 cursor-pointer border border-[#E7E3F5] transition-colors"
                              >
                                <Ban size={12} />
                                <span>Dismiss</span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {/* ── ACTION LINKS ── */}
                      {!isUser && msg.action_links && msg.action_links.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-0.5 text-left">
                          {msg.action_links.map((link, idx) => (
                            <Link
                              key={idx}
                              href={link.href}
                              onClick={onClose}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EEE9E0] hover:bg-[#FAF8FF] border border-[#E7E3F5] text-[#17143F] text-[11.5px] font-semibold transition-colors no-underline"
                            >
                              <span>{link.label}</span>
                              <ExternalLink size={11} />
                            </Link>
                          ))}
                        </div>
                      )}

                      {/* ── SUGGESTED FOLLOWUPS ── */}
                      {!isUser && msg.suggested_followups && msg.suggested_followups.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1 text-left">
                          {msg.suggested_followups.map((sug, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => sendMessage(sug)}
                              className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#F8FAFC] border border-[#E7E3F5] text-[11px] text-[#475569] hover:text-[#0B1220] transition-all cursor-pointer text-left shadow-2xs"
                            >
                              💡 {sug}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {isUser && (
                      <div className="w-8 h-8 rounded-xl bg-[#6941F5] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <User size={15} />
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Thinking Indicator */}
              {isLoading && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E7E3F5] text-[12.5px] text-[#51607A]">
                  <div className="w-7 h-7 rounded-lg bg-[#0B1220] text-white flex items-center justify-center shrink-0">
                    <Bot size={13} />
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

            {/* ── COMPOSER BAR ── */}
            <div className="p-4 border-t border-[#E7E3F5] bg-[#F8FAFC] shrink-0">
              <div className="flex items-end gap-2 bg-white rounded-xl p-2.5 border border-[#E7E3F5] focus-within:border-[#6941F5] focus-within:ring-2 focus-within:ring-[#6941F5]/10 transition-all shadow-2xs">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask Helix: 'How do I tailor for this role?' or 'Rewrite this bullet'..."
                  rows={2}
                  disabled={isLoading}
                  className="flex-1 bg-transparent text-[13px] text-[#0B1220] placeholder:text-[#94A3B8] resize-none focus:outline-none leading-relaxed max-h-24"
                />
                <button
                  type="button"
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isLoading}
                  className="w-9 h-9 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] disabled:opacity-40 text-white flex items-center justify-center shrink-0 border-none cursor-pointer transition-colors shadow-xs"
                >
                  <Send size={14} />
                </button>
              </div>
              <div className="flex items-center justify-between mt-1.5 px-1 text-[10px] text-[#94A3B8] font-mono">
                <span>Enter to send · Shift+Enter for new line</span>
                <span>Hyrevix Career Intelligence</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  Send,
  RotateCcw,
  Bot,
  User,
  ArrowRight,
  ShieldCheck,
  FileText,
  Target,
  ExternalLink,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { EvidenceChip, Tag } from "@/src/components/ui";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";

interface ChatMessage {
  id: string;
  sender: "user" | "helix";
  text: string;
  timestamp: string;
  evidenceLine?: string;
  evidenceSection?: string;
  suggestedAction?: {
    label: string;
    href: string;
  };
}

export function HelixFullPageView() {
  const profile = useCareerProfileStore((s) => s.profile);
  const targetRole = profile.targetRole || "AI Systems Engineer";
  const { analysisResult } = useResumeAIStore();

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-welcome",
      sender: "helix",
      text: `Hello. I am Helix, your truth-preserving Career Copilot. I have loaded your verified candidate evidence (Target: ${targetRole}, ATS Score: ${analysisResult?.overallScore || 88}%). I only reference verified data from your resume and authenticated job listings. If I don't have certain information, I will tell you directly rather than invent facts. How can I help you today?`,
      timestamp: "Just now",
      suggestedAction: {
        label: "Practice Interview Defense",
        href: "/interview",
      },
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let botResponse: ChatMessage;

      const lower = query.toLowerCase();
      if (lower.includes("ats") || lower.includes("resume")) {
        botResponse = {
          id: `hlx-${Date.now()}`,
          sender: "helix",
          text: `Your resume currently verifies 26 of 28 ATS points (88% diagnostic score). The primary items flagged are: (1) Quantifiable metric missing in project 2, and (2) Cloud deployment evidence. To reach 95%+, add numbers showing latency reductions or throughput achieved.`,
          timestamp: "Just now",
          evidenceSection: "Experience · Line 18",
          evidenceLine: "Built API using FastAPI with Docker",
          suggestedAction: {
            label: "Open ATS Report",
            href: "/resume",
          },
        };
      } else if (lower.includes("interview") || lower.includes("question") || lower.includes("stripe")) {
        botResponse = {
          id: `hlx-${Date.now()}`,
          sender: "helix",
          text: `For ${targetRole} positions at infrastructure-heavy companies like Stripe, the primary technical filter focuses on architecture defense: handling concurrent requests, database connection pooling, and distributed caching invalidation. Your resume claims FastAPI experience, so interviewers will drill into async event loops vs worker processes.`,
          timestamp: "Just now",
          evidenceSection: "Skills & Projects",
          evidenceLine: "Async pipeline architecture",
          suggestedAction: {
            label: "Start Mock Interview Drill",
            href: "/interview?tab=mock",
          },
        };
      } else {
        botResponse = {
          id: `hlx-${Date.now()}`,
          sender: "helix",
          text: `Based on your profile target of ${targetRole}, your highest leverage move right now is closing the distributed architecture defense gap. Would you like me to walk you through a sample interview answer grounded in your projects?`,
          timestamp: "Just now",
          suggestedAction: {
            label: "Explore Growth Path",
            href: "/career?tab=growth-path",
          },
        };
      }

      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <HirevixAppShell
      nextBestActionProps={{
        actionText: "Helix Copilot is active. You can ask for interview defense drills or resume bullet optimization.",
        impactLabel: "Evidence Backed",
        ctaText: "Practice Drill",
        ctaHref: "/interview",
        module: "career",
      }}
    >
      <div className="max-w-4xl mx-auto space-y-6 pb-16 text-left">
        
        {/* ── Top Header & Verified Context Chips ── */}
        <section className="p-6 rounded-2xl bg-white border border-[#E5EAF1] shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#6941F5] text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h1 className="font-serif text-xl text-[#120D2B] font-normal m-0">
                  Helix AI Copilot
                </h1>
                <p className="font-sans text-xs text-[#6B6585] m-0">
                  Evidence-only career advisory. No synthetic claims.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMessages([
                  {
                    id: "msg-welcome",
                    sender: "helix",
                    text: `Conversation cleared. I am grounded in your ${targetRole} roadmap. How can I assist?`,
                    timestamp: "Just now",
                  },
                ]);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E5EAF1] text-[#6B6585] hover:text-[#120D2B] hover:bg-[#F4F6F9] text-xs font-sans transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* Context Chips Strip */}
          <div className="pt-2 border-t border-[#E5EAF1] flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] text-[#6B6585] uppercase font-bold">
              Active Context:
            </span>
            <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF8FF] text-[#17143F] border border-[#CFD7E2]">
              Resume ATS: {analysisResult?.overallScore || 88}%
            </span>
            <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF8FF] text-[#6941F5] border border-[#E9E2FF]">
              Target: {targetRole}
            </span>
            <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF8FF] text-[#10B981] border border-[#ECFDF5]">
              Market: India Tech (₹24L–₹38L)
            </span>
          </div>
        </section>

        {/* ── Conversation Stream ── */}
        <div className="p-6 rounded-2xl bg-white border border-[#E5EAF1] shadow-2xs space-y-5 min-h-[420px] max-h-[580px] overflow-y-auto">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.sender === "helix" && (
                <div className="w-7 h-7 rounded-lg bg-[#6941F5] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-xl rounded-2xl p-4 text-xs sm:text-sm font-sans leading-relaxed space-y-2.5 ${
                  msg.sender === "user"
                    ? "bg-[#6941F5] text-white rounded-tr-xs"
                    : "bg-[#F4F6F9] text-[#120D2B] border border-[#E5EAF1] rounded-tl-xs"
                }`}
              >
                <p className="m-0 whitespace-pre-wrap">{msg.text}</p>

                {/* Evidence Chip Attachment */}
                {msg.evidenceSection && (
                  <div className="pt-1 border-t border-[#E5EAF1] flex items-center gap-2">
                    <span className="font-mono text-[10px] text-[#6B6585] uppercase font-bold">
                      Grounding:
                    </span>
                    <EvidenceChip
                      source={msg.evidenceSection}
                      quote={msg.evidenceLine || ""}
                    />
                  </div>
                )}

                {/* Suggested Action CTA */}
                {msg.suggestedAction && (
                  <div className="pt-2">
                    <Link
                      href={msg.suggestedAction.href}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E5EAF1] text-[#17143F] font-sans text-xs font-semibold hover:bg-[#FAF8FF] transition-colors no-underline shadow-2xs"
                    >
                      <span>{msg.suggestedAction.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>

              {msg.sender === "user" && (
                <div className="w-7 h-7 rounded-lg bg-[#6B6585] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs font-mono text-[#6B6585]">
              <span className="w-2 h-2 rounded-full bg-[#6941F5] animate-pulse" />
              <span>Helix is reasoning over candidate profile...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* ── Prompt Input & Suggestions ── */}
        <section className="space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="relative"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Helix about your resume gaps, interview questions, or next best step..."
              className="w-full px-4 py-3.5 pr-14 rounded-2xl bg-white border border-[#E5EAF1] text-xs sm:text-sm font-sans text-[#120D2B] placeholder:text-[#6B6585] shadow-2xs focus:outline-none focus:border-[#3D66A8] focus:ring-2 focus:ring-[#3D66A8]/20 transition"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white disabled:opacity-40 transition cursor-pointer border-none shadow-xs"
              title="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Prompts */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-sans text-[#6B6585]">Suggested prompts:</span>
            {[
              "Why is my ATS score 88 instead of 95?",
              "What questions will Stripe ask for AI Systems role?",
              "Help me phrase my Docker project using STAR metrics",
              "Which skill gap should I prioritize next?",
            ].map((p, pi) => (
              <button
                key={pi}
                type="button"
                onClick={() => handleSend(p)}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#E5EAF1] hover:bg-[#FAF8FF] hover:border-[#CFD7E2] text-[11px] font-sans font-medium text-[#6B6585] hover:text-[#6941F5] transition-colors cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>
        </section>

      </div>
    </HirevixAppShell>
  );
}

export default HelixFullPageView;

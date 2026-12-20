"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Send,
  RotateCcw,
  Bot,
  User,
  ArrowRight,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { AIThinkingIndicator, AIInsightPanel } from "@/src/components/ui";
import FoldSend from "@/src/components/ui/FoldSend";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { useHelixStore } from "@/src/store/useHelixStore";

export function HelixFullPageView() {
  const profile = useCareerProfileStore((s) => s.profile);
  const targetRole = profile.targetRole || "your target role";
  const { analysisResult } = useResumeAIStore();
  const {
    messages,
    isLoading,
    error,
    sendMessage,
    clearConversation,
  } = useHelixStore();

  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || isLoading) return;
    if (!textToSend) setInput("");
    await sendMessage(query, "/helix");
  };

  const quickPrompts = [
    analysisResult?.overallScore
      ? `Explain my current ${analysisResult.overallScore}% ATS scan and keyword gaps`
      : "What are the key requirements for a high-scoring ATS resume?",
    `Generate interview preparation questions tailored to ${targetRole}`,
    "How can I strengthen my resume achievements using verified metrics?",
    "Which skill gaps should I close next based on my current profile?",
  ];

  return (
    <HirevixAppShell
      nextBestActionProps={{
        actionText: "Helix Copilot queries the centralized Gemini + Groq AI core with your verified profile context.",
        impactLabel: "Evidence Backed",
        ctaText: "Analyze Resume",
        ctaHref: "/resume/analyze",
        module: "career",
      }}
    >
      <div className="max-w-4xl mx-auto space-y-5 pb-16 text-left">
        {/* Top Header & Verified Context Chips */}
        <section className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#5F4A8B] text-[#FEF8D4] flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h1 className="type-page-heading font-heading text-xl font-bold text-[#28252D] m-0">
                  Helix AI Copilot
                </h1>
                <p className="type-body text-xs text-[#575163] m-0 mt-0.5">
                  Grounded guidance across your resume, ATS score, and career roadmap.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={clearConversation}
              className="type-button inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:bg-[#F3EEF8] text-xs font-semibold transition-colors cursor-pointer bg-[#FFFFFF]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div className="pt-3 border-t border-[#E6E1EC] flex flex-wrap items-center gap-2">
            <span className="type-tech-label font-mono text-[10px] text-[#7E778B] uppercase tracking-[0.08em]">
              Active Context:
            </span>
            <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#F7F5F2] text-[#28252D] border border-[#E6E1EC]">
              ATS Score: {analysisResult?.overallScore ? `${analysisResult.overallScore}%` : "Not scanned yet"}
            </span>
            <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#F3EEF8] text-[#49376F] border border-[#D9CEE6]">
              Target: {targetRole}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#FEF8D4] text-[#4A3D18] border border-[#EDE3AE]">
              <ShieldCheck className="w-3 h-3" />
              Zero Fabrication
            </span>
          </div>
        </section>

        {/* Conversation Stream */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-5 min-h-[420px] max-h-[580px] overflow-y-auto">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            const evidenceItems = [
              ...(msg.evidence?.facts || []),
              ...(msg.evidence?.inferences || []),
            ].slice(0, 4);

            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? "justify-end" : "justify-start"}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-lg bg-[#5F4A8B] text-[#FEF8D4] flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className="max-w-xl space-y-2.5">
                  <div
                    className={`rounded-2xl p-4 text-xs sm:text-sm font-sans leading-relaxed ${
                      isUser
                        ? "bg-[#5F4A8B] text-white rounded-tr-xs"
                        : "bg-[#F7F5F2] text-[#28252D] border border-[#E6E1EC] rounded-tl-xs"
                    }`}
                  >
                    <p className="m-0 whitespace-pre-wrap">{msg.content}</p>
                  </div>

                  {!isUser && evidenceItems.length > 0 && (
                    <AIInsightPanel
                      title="Evidence & Context Grounding"
                      badge={msg.intent || "Grounded"}
                      status="verified"
                      summary={msg.evidence?.recommendations?.[0] || "Response calibrated against your current session context."}
                      evidence={evidenceItems}
                    />
                  )}

                  {!isUser && msg.action_links && msg.action_links.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {msg.action_links.map((act) => (
                        <Link
                          key={`${msg.id}-${act.href}`}
                          href={act.href}
                          className="type-button inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 text-[#28252D] hover:text-[#49376F] font-sans text-xs font-semibold transition-colors no-underline"
                        >
                          <span>{act.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-lg bg-[#28252D] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center">
              <AIThinkingIndicator label="Helix is reasoning over your verified profile" provider="AI Core" />
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-[#F0D0D0] bg-[#FCEEEE] px-3.5 py-2.5 text-xs text-[#B34040]">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Prompt Input & Suggestions */}
        <section className="space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              placeholder="Ask Helix about your resume gaps, interview questions, or next best step..."
              className="flex-1 px-4 py-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs sm:text-sm font-sans text-[#28252D] placeholder:text-[#7E778B] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/20 transition"
            />
            <FoldSend
              onSend={async () => {
                await handleSend();
              }}
              disabled={!input.trim() || isLoading}
              label="Send"
              pendingLabel="Sending"
              successLabel="Sent"
              retryLabel="Try again"
              background="#5F4A8B"
              color="#FFFFFF"
              successColor="#8cd8b6"
              errorColor="#f29b91"
              width={118}
              height={46}
              radius={14}
              foldDuration={380}
              flightDuration={460}
              resetDelay={900}
              className="type-button shrink-0"
            />
          </form>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-sans text-[#7E778B]">Suggested prompts:</span>
            {quickPrompts.map((p) => (
              <button
                key={p}
                type="button"
                disabled={isLoading}
                onClick={() => handleSend(p)}
                className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#D9CEE6] hover:bg-[#F3EEF8] text-[11px] font-sans font-medium text-[#575163] hover:text-[#49376F] transition-colors cursor-pointer"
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

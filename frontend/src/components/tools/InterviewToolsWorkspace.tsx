"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Mic,
  Copy,
  Check,
  ArrowRight,
  Clock,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import { ToolsHubNav } from "./ToolsHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

const BEHAVIORAL_PROMPTS = [
  {
    id: "outage",
    question: "Tell me about a critical production incident or bottleneck you resolved.",
    situation: "During a peak traffic event, our primary checkout database hit 98% CPU utilization, causing 12% of customer requests to time out.",
    task: "Isolate the bottleneck root cause, stabilize production latency under 500ms, and prevent recurring lock contention.",
    action: "Identified an unindexed join query using PostgreSQL pg_stat_statements, shipped a concurrent index hotfix, and introduced Redis caching for read-heavy inventory lookups.",
    result: "Restored system latency to 140ms p99 within 22 minutes and eliminated checkout timeouts across subsequent traffic surges.",
  },
  {
    id: "disagreement",
    question: "Describe a time you disagreed with a technical architecture decision.",
    situation: "Our team proposed breaking a tightly coupled monolith into 6 separate microservices ahead of a major product launch.",
    task: "Advocate for operational simplicity while still ensuring our service boundaries could scale over the next 12 months.",
    action: "Authored a concise architectural RFC comparing operational latency, CI overhead, and schema coupling, proposing a modular monolith with isolated package interfaces first.",
    result: "The engineering team aligned on the modular approach, allowing us to hit our launch deadline 3 weeks early with zero distributed deployment incidents.",
  },
  {
    id: "ambiguity",
    question: "Tell me about shipping a project with shifting or ambiguous requirements.",
    situation: "Midway through building an enterprise reporting tool, major stakeholders changed the data export format requirements twice.",
    task: "Deliver a reliable reporting pipeline on schedule without accumulating brittle technical debt.",
    action: "Decoupled the underlying aggregation engine from output serialization adapters, delivering an early prototype with sample exports to gather direct user feedback.",
    result: "Validated the final CSV and JSON schema in one cycle and shipped the completed portal on time with 100% stakeholder adoption.",
  },
];

export function InterviewToolsWorkspace() {
  const [selectedPromptId, setSelectedPromptId] = useState("outage");
  const activePrompt = BEHAVIORAL_PROMPTS.find((p) => p.id === selectedPromptId) || BEHAVIORAL_PROMPTS[0];

  const [situation, setSituation] = useState(activePrompt.situation);
  const [task, setTask] = useState(activePrompt.task);
  const [action, setAction] = useState(activePrompt.action);
  const [result, setResult] = useState(activePrompt.result);
  const [copied, setCopied] = useState(false);

  const handleSelectPrompt = (id: string) => {
    const found = BEHAVIORAL_PROMPTS.find((p) => p.id === id);
    if (found) {
      setSelectedPromptId(id);
      setSituation(found.situation);
      setTask(found.task);
      setAction(found.action);
      setResult(found.result);
    }
  };

  const fullStory = useMemo(() => {
    return `${situation}\n\nMy responsibility was to ${task.charAt(0).toLowerCase() + task.slice(1)}\n\nTo address this, I ${action.charAt(0).toLowerCase() + action.slice(1)}\n\nAs a result, we ${result.charAt(0).toLowerCase() + result.slice(1)}`;
  }, [situation, task, action, result]);

  const wordCount = fullStory.trim().split(/\s+/).filter(Boolean).length;
  const speakingSeconds = Math.round((wordCount / 140) * 60);

  const handleCopy = () => {
    setCopied(true);
    navigator.clipboard?.writeText(`Question: ${activePrompt.question}\n\n${fullStory}`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white text-[#17143F] flex flex-col font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      <ToolsHubNav activeTab="all" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Header */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-white border border-[#E9E2FF] p-6 sm:p-8 shadow-xs mb-8 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold mb-2">
                <span className="w-2 h-2 rounded-full bg-[#6941F5]" />
                <span>Interview Preparation Utilities</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#17143F] tracking-tight m-0">
                Behavioral &amp; Technical STAR Story Formulator
              </h1>
              <p className="text-xs sm:text-sm text-[#51607A] mt-1 max-w-2xl leading-relaxed m-0">
                Structure crisp, 90-second engineering defense stories anchored in concrete metrics before entering live technical rounds.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/interview/mock"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shadow-xs transition-all no-underline"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>Enter Mock Arena</span>
              </Link>
              <Link
                href="/interview/questions"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#FAF8FF] text-[#17143F] hover:text-[#6941F5] border border-[#E9E2FF] text-xs font-semibold shadow-2xs transition-all no-underline"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Question Bank</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Two Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          {/* Left STAR Scaffolding (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#17143F] mb-1.5">
                  Select Common Behavioral Prompt:
                </label>
                <div className="space-y-1.5">
                  {BEHAVIORAL_PROMPTS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleSelectPrompt(p.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                        selectedPromptId === p.id
                          ? "bg-[#F0ECFF] text-[#6941F5] font-semibold border border-[#6941F5]/30"
                          : "bg-[#FAF8FF] text-[#51607A] hover:bg-white border border-[#E9E2FF]"
                      }`}
                    >
                      {p.question}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-2">
                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#6941F5] uppercase mb-1">
                    1. Situation (Context & Scale)
                  </label>
                  <textarea
                    rows={2}
                    value={situation}
                    onChange={(e) => setSituation(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#6941F5] uppercase mb-1">
                    2. Task (Your Ownership)
                  </label>
                  <textarea
                    rows={2}
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#10B981] uppercase mb-1">
                    3. Action (What You Executed)
                  </label>
                  <textarea
                    rows={2}
                    value={action}
                    onChange={(e) => setAction(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-bold text-[#10B981] uppercase mb-1">
                    4. Result (Quantifiable Impact)
                  </label>
                  <textarea
                    rows={2}
                    value={result}
                    onChange={(e) => setResult(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Spoken Script Preview (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F0ECFF]">
                <div>
                  <h2 className="text-base font-bold text-[#17143F] m-0">
                    Rehearsal Script Preview
                  </h2>
                  <div className="flex items-center gap-3 text-[11px] text-[#51607A] mt-0.5">
                    <span>{wordCount} words</span>
                    <span>·</span>
                    <span className="flex items-center gap-1 font-semibold text-[#6941F5]">
                      <Clock className="w-3 h-3" />
                      ~{speakingSeconds}s spoken pacing
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-xs font-semibold text-[#6941F5] transition-all cursor-pointer"
                >
                  {copied ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                  <span>{copied ? "Copied" : "Copy Script"}</span>
                </button>
              </div>

              <div className="p-5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs text-[#17143F] leading-relaxed whitespace-pre-wrap font-sans">
                {fullStory}
              </div>

              <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#10B981]/30 text-xs text-[#17143F] flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <strong className="block">Pacing Calibration:</strong>
                  <span>
                    {speakingSeconds <= 110
                      ? "Ideal concise pacing (under 2 minutes). Leaves room for technical follow-up probing."
                      : "Consider trimming background context slightly to stay under 110 seconds."}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/interview/prep"
                  className="w-full py-2.5 px-4 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-xs no-underline"
                >
                  <span>Continue in Interview Preparation Hub</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
export default InterviewToolsWorkspace;


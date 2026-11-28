"use client";

import React, { useState } from "react";
import {
  RotateCcw,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Copy,
  Check,
} from "lucide-react";

export interface RepetitionItem {
  word: string;
  count: number;
  threshold: number;
  synonyms: string[];
  contextExamples: string[];
}

interface RepetitionAnalyzerCardProps {
  repeatedWords?: RepetitionItem[];
}

export function RepetitionAnalyzerCard({ repeatedWords }: RepetitionAnalyzerCardProps) {
  const [copiedWord, setCopiedWord] = useState<string | null>(null);

  const defaultRepetitions: RepetitionItem[] = [
    {
      word: "Managed",
      count: 5,
      threshold: 2,
      synonyms: ["Orchestrated", "Spearheaded", "Directed", "Guided", "Steered"],
      contextExamples: [
        "Managed merchant checkout pipeline migration...",
        "Managed team of 4 junior frontend developers...",
        "Managed daily sprint triage and code reviews...",
      ],
    },
    {
      word: "Developed",
      count: 4,
      threshold: 2,
      synonyms: ["Architected", "Engineered", "Devised", "Crafted", "Launched"],
      contextExamples: [
        "Developed full-stack web application with Next.js...",
        "Developed unit and end-to-end integration tests...",
      ],
    },
    {
      word: "Responsible for",
      count: 3,
      threshold: 1,
      synonyms: ["Accountable for", "Executed", "Directed", "Owned the end-to-end delivery of"],
      contextExamples: [
        "Responsible for production cloud uptime and deployments...",
        "Responsible for customer onboarding flow optimization...",
      ],
    },
  ];

  const items = repeatedWords && repeatedWords.length > 0 ? repeatedWords : defaultRepetitions;

  const handleCopy = (synonym: string) => {
    navigator.clipboard.writeText(synonym);
    setCopiedWord(synonym);
    setTimeout(() => setCopiedWord(null), 1500);
  };

  return (
    <div id="repetition" className="bg-white rounded-2xl border border-[#E9E2FF] shadow-xs p-5 sm:p-7 space-y-5">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9E2FF]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded-md bg-amber-50 text-amber-600">
              <RotateCcw className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#17143F] m-0">
              Repetition & Action Verb Diversity Analyzer
            </h3>
          </div>
          <p className="text-xs text-[#51607A] m-0">
            Recruiters notice vocabulary repetition immediately. Replace overused terms with dynamic leadership verbs.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold font-mono">
            {items.length} Repeated Verbs Detected
          </span>
        </div>
      </div>

      {/* ── Cards List ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((item) => (
          <div
            key={item.word}
            className="p-4 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF]/60 hover:border-[#6941F5]/40 transition-all flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-extrabold text-[#17143F] capitalize">
                  &ldquo;{item.word}&rdquo;
                </span>
                <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-extrabold">
                  {item.count}x occurrences
                </span>
              </div>

              <p className="text-[11px] text-[#51607A] mb-3">
                Used {item.count} times across work experience bullets. Target threshold is ≤ {item.threshold}x.
              </p>

              {/* Recommended Synonyms */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-[#51607A] block">
                  Recommended Synonyms (Click to copy)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {item.synonyms.map((syn) => (
                    <button
                      key={syn}
                      type="button"
                      onClick={() => handleCopy(syn)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white hover:bg-[#F0ECFF] border border-[#E9E2FF] text-[11px] font-semibold text-[#17143F] hover:text-[#6941F5] transition-all cursor-pointer shadow-2xs"
                    >
                      <span>{syn}</span>
                      {copiedWord === syn ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-2.5 h-2.5 text-[#51607A]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Context snippet */}
            {item.contextExamples?.[0] && (
              <div className="pt-2 border-t border-[#E9E2FF]/80 text-[10px] text-[#51607A] italic truncate">
                e.g. &ldquo;{item.contextExamples[0]}&rdquo;
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

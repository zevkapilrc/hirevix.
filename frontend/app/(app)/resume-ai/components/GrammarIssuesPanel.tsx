"use client";

import React from "react";
import { SpellCheck, AlertTriangle, CheckCircle2, HelpCircle } from "lucide-react";
import type { GrammarData, FormattingData } from "@/src/modules/resume-ai/types";

interface GrammarIssuesPanelProps {
  grammar: GrammarData;
  formatting: FormattingData;
}

export const GrammarIssuesPanel: React.FC<GrammarIssuesPanelProps> = ({ grammar, formatting }) => {
  const score = grammar?.grammar_score || 70;
  const tone = grammar?.tone || "Professional";
  const passiveCount = grammar?.passive_voice_count || 0;
  const weakWords = grammar?.weak_words || [];
  const buzzwords = grammar?.buzzwords || [];
  const typos = grammar?.typos || [];

  return (
    <div className="space-y-6">
      {/* Top Summary */}
      <div className="p-6 rounded-3xl bg-[#0C0C10] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <SpellCheck className="w-5 h-5 text-rose-400" />
            <h3 className="text-lg font-bold text-white">Grammar, Writing & Layout Audit</h3>
          </div>
          <p className="text-xs text-slate-400">
            Tone: <strong className="text-white">{tone}</strong> • Length:{" "}
            <strong className="text-white">{formatting?.length_status || "Optimal"}</strong>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-2xl font-black text-white font-mono">{score}/100</span>
            <span className="text-[10px] text-slate-400 block font-mono">Writing Score</span>
          </div>
        </div>
      </div>

      {/* Grid of Issues */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Passive Voice */}
        <div className="p-5 rounded-2xl bg-[#0C0C10] border border-white/5 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-white">Passive Voice Instances</span>
            <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${passiveCount > 2 ? "bg-amber-500/10 text-amber-400" : "bg-emerald-500/10 text-emerald-400"}`}>
              {passiveCount} Found
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            Passive phrases like &quot;was tasked with&quot; reduce recruiter impact compared to active verbs (&quot;Spearheaded&quot;).
          </p>
        </div>

        {/* Weak Descriptors */}
        <div className="p-5 rounded-2xl bg-[#0C0C10] border border-white/5 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-white">Weak / Generic Descriptors</span>
            <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${weakWords.length > 0 ? "bg-amber-500/10 text-amber-400" : "bg-emerald-500/10 text-emerald-400"}`}>
              {weakWords.length} Detected
            </span>
          </div>
          {weakWords.length > 0 ? (
            <div className="flex flex-wrap gap-1 pt-1">
              {weakWords.map((w, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded bg-amber-950/40 border border-amber-800/30 text-[11px] text-amber-200 font-mono">
                  &quot;{w.phrase}&quot; ({w.count})
                </span>
              ))}
            </div>
          ) : (
            <p className="text-[11px] text-emerald-400 italic">No weak phrases detected.</p>
          )}
        </div>

        {/* Buzzwords */}
        <div className="p-5 rounded-2xl bg-[#0C0C10] border border-white/5 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-white">Cliché Buzzwords</span>
            <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${buzzwords.length > 0 ? "bg-amber-500/10 text-amber-400" : "bg-emerald-500/10 text-emerald-400"}`}>
              {buzzwords.length} Detected
            </span>
          </div>
          {buzzwords.length > 0 ? (
            <div className="flex flex-wrap gap-1 pt-1">
              {buzzwords.map((b, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded bg-rose-950/40 border border-rose-800/30 text-[11px] text-rose-200 font-mono">
                  &quot;{b.word}&quot; ({b.count})
                </span>
              ))}
            </div>
          ) : (
            <p className="text-[11px] text-emerald-400 italic">No generic buzzwords found.</p>
          )}
        </div>

        {/* Typos */}
        <div className="p-5 rounded-2xl bg-[#0C0C10] border border-white/5 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-white">Potential Typos</span>
            <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${typos.length > 0 ? "bg-rose-500/10 text-rose-400" : "bg-emerald-500/10 text-emerald-400"}`}>
              {typos.length} Found
            </span>
          </div>
          {typos.length > 0 ? (
            <div className="space-y-1 text-xs text-slate-300">
              {typos.map((t, idx) => (
                <div key={idx} className="flex items-center gap-1.5 font-mono">
                  <span className="text-rose-400 line-through">&quot;{t.found}&quot;</span>
                  <span>→</span>
                  <span className="text-emerald-400 font-bold">&quot;{t.suggested}&quot;</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[11px] text-emerald-400 italic">Zero spelling issues detected.</p>
          )}
        </div>
      </div>
    </div>
  );
};

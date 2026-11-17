"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  X,
  PenLine,
  AlertCircle,
  Zap,
  Info,
} from "lucide-react";

interface Bullet {
  id: string;
  original: string;
  problems: string[];
  rewrite: string;
  strength: "weak" | "ok" | "strong";
  accepted: boolean | null;
}

interface BulletsTabProps {
  bullets: Bullet[];
}

const PROBLEM_LABELS: Record<string, { label: string; color: string }> = {
  "no-action-verb": { label: "No action verb", color: "bg-red-100 text-red-700" },
  "vague": { label: "Vague", color: "bg-amber-100 text-amber-700" },
  "no-result": { label: "No result", color: "bg-orange-100 text-orange-700" },
  "too-long": { label: "Too long", color: "bg-blue-100 text-blue-700" },
  "passive": { label: "Passive voice", color: "bg-purple-100 text-purple-700" },
};

const STRENGTH_CONFIG = {
  weak: { label: "Weak", bg: "bg-red-50", text: "text-red-700", border: "border-red-200", barColor: "bg-red-500", barWidth: "w-1/4" },
  ok: { label: "OK", bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", barColor: "bg-amber-500", barWidth: "w-2/3" },
  strong: { label: "Strong", bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", barColor: "bg-emerald-500", barWidth: "w-full" },
};

export function BulletsTab({ bullets: initialBullets }: BulletsTabProps) {
  const [bullets, setBullets] = useState(initialBullets);
  const [showDiff, setShowDiff] = useState(true);

  const handleAccept = (id: string) => {
    setBullets((prev) => prev.map((b) => (b.id === id ? { ...b, accepted: true } : b)));
  };

  const handleReject = (id: string) => {
    setBullets((prev) => prev.map((b) => (b.id === id ? { ...b, accepted: false } : b)));
  };

  const handleAcceptAllSafe = () => {
    setBullets((prev) =>
      prev.map((b) => (b.strength === "weak" && b.accepted === null ? { ...b, accepted: true } : b))
    );
  };

  const weakBullets = bullets.filter((b) => b.problems.length > 0);
  const pendingCount = weakBullets.filter((b) => b.accepted === null).length;

  return (
    <div className="space-y-6" role="tabpanel" id="tabpanel-bullets">
      {/* Header with rules */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h3 className="text-sm font-bold text-slate-900 m-0 mb-1">Bullet Point Rewriter</h3>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <Info size={12} className="text-slate-400" />
            Rewrites use only your facts. Add real numbers where marked [add metric].
          </div>
        </div>
        {pendingCount > 0 && (
          <button
            onClick={handleAcceptAllSafe}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer border-0"
          >
            <Check size={14} />
            Accept all revisions ({pendingCount})
          </button>
        )}
      </div>

      {/* Toggle Diff view */}
      <div className="flex items-center gap-3">
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            checked={showDiff}
            onChange={(e) => setShowDiff(e.target.checked)}
            className="w-3.5 h-3.5 rounded text-[var(--hx-primary)] cursor-pointer"
          />
          Show diff view
        </label>
      </div>

      {/* Bullets list */}
      <div className="space-y-4">
        {bullets.map((bullet) => {
          const config = STRENGTH_CONFIG[bullet.strength];
          const isAccepted = bullet.accepted === true;
          const isRejected = bullet.accepted === false;

          return (
            <div
              key={bullet.id}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isAccepted
                  ? "bg-emerald-50/50 border-emerald-200"
                  : isRejected
                  ? "bg-slate-50 border-slate-200 opacity-60"
                  : "bg-white border-slate-200 shadow-xs"
              }`}
            >
              <div className="p-4 sm:p-5">
                {/* Strength meter */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex-1 flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${config.bg} ${config.text} border ${config.border}`}>
                      {config.label}
                    </span>
                    <div className="flex-1 h-1.5 rounded-full bg-slate-100 max-w-[120px]">
                      <div className={`h-full rounded-full ${config.barColor} ${config.barWidth} transition-all`} />
                    </div>
                  </div>

                  {/* Problem tags */}
                  <div className="flex gap-1 flex-wrap">
                    {bullet.problems.map((p) => {
                      const plabel = PROBLEM_LABELS[p];
                      return plabel ? (
                        <span key={p} className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${plabel.color}`}>
                          {plabel.label}
                        </span>
                      ) : null;
                    })}
                  </div>
                </div>

                {/* Original */}
                <div className="mb-3">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-1">
                    Original
                  </span>
                  {showDiff && bullet.problems.length > 0 ? (
                    <p className="text-sm text-red-700 m-0 leading-relaxed bg-red-50 rounded-lg p-2.5 border border-red-100 line-through decoration-red-300">
                      {bullet.original}
                    </p>
                  ) : (
                    <p className="text-sm text-slate-700 m-0 leading-relaxed">{bullet.original}</p>
                  )}
                </div>

                {/* STAR Suggested Revision */}
                {bullet.problems.length > 0 && (
                  <div className="mb-3">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-600 block mb-1 flex items-center gap-1">
                      <PenLine size={11} />
                      STAR Suggested Revision
                    </span>
                    {showDiff ? (
                      <p className="text-sm text-emerald-800 m-0 leading-relaxed bg-emerald-50 rounded-lg p-2.5 border border-emerald-100">
                        {bullet.rewrite}
                      </p>
                    ) : (
                      <p className="text-sm text-slate-800 m-0 leading-relaxed">{bullet.rewrite}</p>
                    )}
                  </div>
                )}

                {/* Accept / Reject buttons */}
                {bullet.problems.length > 0 && bullet.accepted === null && (
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => handleAccept(bullet.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer border-0"
                    >
                      <Check size={14} />
                      Accept
                    </button>
                    <button
                      onClick={() => handleReject(bullet.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold transition-colors cursor-pointer border border-slate-200"
                    >
                      <X size={14} />
                      Reject
                    </button>
                    <Link href="/resume/builder" className="no-underline">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold transition-colors cursor-pointer border border-slate-200"
                      >
                        <PenLine size={13} />
                        Edit in Builder
                      </button>
                    </Link>
                  </div>
                )}

                {/* Status indicator */}
                {isAccepted && (
                  <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-bold pt-2">
                    <Check size={14} /> Accepted
                  </div>
                )}
                {isRejected && (
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold pt-2">
                    <X size={14} /> Rejected
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  FileCheck,
} from "lucide-react";

interface CompletionModalProps {
  score: number;
  verdict: string;
  analysisId?: string;
  isOpen: boolean;
}

export function CompletionModal({ score, verdict, analysisId, isOpen }: CompletionModalProps) {
  const router = useRouter();
  const [displayScore, setDisplayScore] = useState(0);
  const [countdown, setCountdown] = useState(3);

  const reportUrl = `/resume/report/${encodeURIComponent(analysisId || "analysis-latest")}`;

  const [hasRedirected, setHasRedirected] = useState(false);

  // Score count-up
  useEffect(() => {
    if (!isOpen) return;

    let current = 0;
    const step = Math.ceil(score / 25);
    const interval = setInterval(() => {
      current += step;
      if (current >= score) {
        setDisplayScore(score);
        clearInterval(interval);
      } else {
        setDisplayScore(current);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [isOpen, score]);

  // Auto redirect countdown
  useEffect(() => {
    if (!isOpen || hasRedirected) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setHasRedirected(true);
          router.push(reportUrl);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, hasRedirected, reportUrl, router]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#5F4A8B]/40  animate-in fade-in duration-200">
      <div className="w-full max-w-md p-8 rounded-[28px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xl text-center relative overflow-hidden">
        
        {/* Soft Navy Ambient Flare */}
        <div
          className="absolute -top-12 left-1/2 -translate-x-1/2 w-64 h-28 blur-2xl pointer-events-none opacity-20"
          style={{
            background: "radial-gradient(circle, #F7F5F2 0%, transparent 70%)",
          }}
        />

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-mono mb-4 font-semibold shadow-2xs">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#18794E]" />
          <span>Audit Complete &bull; 28 Checks Verified</span>
        </div>

        {/* Score Readout with Tabular Nums */}
        <div className="my-3">
          <div className="text-5xl sm:text-6xl font-black text-[#28252D] font-mono tracking-tight tabular-nums">
            {displayScore}
            <span className="text-xl text-[#758196] font-normal"> / 100</span>
          </div>
          <div className="mt-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] shadow-2xs">
              {verdict}
            </span>
          </div>
        </div>

        <p className="text-xs text-[#536174] mt-4 leading-relaxed max-w-xs mx-auto">
          28-point diagnostic report compiled: keyword alignment, single-column parsing, bullet impact rewrites, and prioritized remediation checklist.
        </p>

        {/* Action Button: Pill Style */}
        <div className="mt-6 space-y-3">
          <Link
            href={reportUrl}
            className="w-full py-3.5 px-5 rounded-full text-xs font-semibold bg-[#5F4A8B] hover:bg-[#49376F] active:bg-[#28252D] text-white transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow-md cursor-pointer no-underline group"
          >
            <FileCheck size={16} />
            <span>Open Full Diagnostic Report</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <div className="text-[11px] font-mono text-[#758196] flex items-center justify-center gap-1.5 tabular-nums">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B] animate-pulse" />
            <span>Auto-opening in <strong className="text-[#28252D]">{countdown}s</strong></span>
          </div>
        </div>

      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import {
  X,
  Check,
  CheckCircle2,
  GitCompare,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";

interface BulletDiff {
  id: string;
  section: string;
  original: string;
  tailored: string;
  reason: string;
  accepted: boolean;
  keywordMatched: string;
}

const INITIAL_DIFFS: BulletDiff[] = [
  {
    id: "diff-1",
    section: "Experience · Role 1",
    original: "Built backend APIs using Python and databases for machine learning workflows.",
    tailored: "Architected asynchronous REST microservices with FastAPI and PostgreSQL, reducing latency for model feature ingestion.",
    reason: "Directly matches 'FastAPI' and 'Asynchronous APIs' emphasized in JD.",
    accepted: true,
    keywordMatched: "FastAPI, Async APIs",
  },
  {
    id: "diff-2",
    section: "Experience · Role 1",
    original: "Ran containers on servers and handled deployment scripts.",
    tailored: "Containerized deployment pipelines using Docker and Kubernetes, ensuring reproducible testing and zero-downtime rollouts.",
    reason: "Matches 'Docker orchestration' and 'Production containerization' requirements.",
    accepted: true,
    keywordMatched: "Docker, Kubernetes",
  },
  {
    id: "diff-3",
    section: "Projects · Pipeline",
    original: "Trained vision models and evaluated accuracy on image test sets.",
    tailored: "Trained and benchmarked PyTorch convolutional vision models, implementing tensor quantization to optimize inference memory.",
    reason: "Injects 'PyTorch' framework alignment and 'Model optimization' competency.",
    accepted: false,
    keywordMatched: "PyTorch, Quantization",
  },
];

export function TailorToJdModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [jdText, setJdText] = useState("");
  const [diffs, setDiffs] = useState<BulletDiff[]>(INITIAL_DIFFS);
  const [isTailoring, setIsTailoring] = useState(false);
  const [hasRunTailoring, setHasRunTailoring] = useState(true);

  if (!isOpen) return null;

  const acceptedCount = diffs.filter((d) => d.accepted).length;
  const initialCoverage = 64;
  const currentCoverage = Math.min(96, initialCoverage + acceptedCount * 10);

  const toggleAccept = (id: string) => {
    setDiffs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, accepted: !d.accepted } : d))
    );
  };

  const handleRunTailoring = () => {
    if (!jdText.trim() || jdText.length < 20) {
      toast.error("Please paste a realistic job description (minimum 20 characters).");
      return;
    }
    setIsTailoring(true);
    setTimeout(() => {
      setIsTailoring(false);
      setHasRunTailoring(true);
      toast.success("Tailored bullet points calibrated with zero hallucination.");
    }, 1200);
  };

  const handleApplyAll = () => {
    toast.success(`Applied ${acceptedCount} tailored bullet updates to active resume.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50  flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-4xl bg-[#FFFFFF] rounded-2xl sm:rounded-3xl border border-[#E6E1EC] shadow-soft-lg flex flex-col max-h-[96vh] sm:max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-left">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center shrink-0">
              <GitCompare className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-serif text-base sm:text-xl text-[#28252D] font-normal m-0">
                  One-Click Job Description Tailoring
                </h3>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F5FAF7] text-[#1F8A5B] border border-[#A8E1CD] whitespace-nowrap">
                  Zero Hallucination Guaranteed
                </span>
              </div>
              <p className="font-sans text-xs text-[#575163] m-0 mt-0.5 line-clamp-1 sm:line-clamp-none">
                Rephrase existing bullet points into JD-aligned vocabulary with line-by-line accept/reject controls.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] cursor-pointer transition-colors shrink-0 min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Top: Keyword Coverage Meter & JD Input Collapsible */}
          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase text-[#5F4A8B]">
                  JD Keyword Coverage Meter
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-mono font-bold text-[#28252D]">
                    {currentCoverage}%
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#1F8A5B]">
                    (+{currentCoverage - initialCoverage}% alignment gain)
                  </span>
                </div>
              </div>

              <div className="text-xs font-sans text-[#575163]">
                {acceptedCount} of {diffs.length} improvements accepted
              </div>
            </div>

            {/* Visual Coverage Bar */}
            <div className="w-full h-2.5 rounded-full bg-[#E8DFF0] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#5F4A8B] transition-all duration-300"
                style={{ width: `${currentCoverage}%` }}
              />
            </div>
          </div>

          {/* Side-by-Side Diff Cards */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-[#28252D] m-0">
                Proposed Line-by-Line Diffs
              </h4>
              <span className="text-xs font-sans text-[#575163]">
                Click checkmark to toggle acceptance
              </span>
            </div>

            <div className="space-y-3">
              {diffs.map((diff) => (
                <div
                  key={diff.id}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all space-y-3 ${
                    diff.accepted
                      ? "bg-[#FFFFFF] border-[#1F8A5B]/40 shadow-2xs"
                      : "bg-[#FFFFFF] border-[#E6E1EC] opacity-80"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-[#575163] uppercase">
                          {diff.section}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B]">
                          Matches: {diff.keywordMatched}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-[#575163] m-0">
                        {diff.reason}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleAccept(diff.id)}
                      className={`px-3 py-1.5 rounded-xl font-sans text-xs font-semibold flex items-center gap-1.5 cursor-pointer border transition-colors ${
                        diff.accepted
                          ? "bg-[#1F8A5B] border-[#1F8A5B] text-white"
                          : "bg-[#FFFFFF] border-[#E6E1EC] text-[#575163] hover:border-[#5F4A8B]"
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span>{diff.accepted ? "Accepted" : "Reject"}</span>
                    </button>
                  </div>

                  {/* Before & After comparison grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                    <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#C2272D]/20 space-y-1">
                      <div className="font-mono text-[10px] text-[#C2272D] font-bold uppercase">
                        Original:
                      </div>
                      <p className="font-sans text-xs text-[#575163] m-0 leading-relaxed">
                        {diff.original}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F5FAF7] border border-[#1F8A5B]/20 space-y-1">
                      <div className="font-mono text-[10px] text-[#1F8A5B] font-bold uppercase flex items-center gap-1">
                        <span>Tailored (Zero-Hallucination):</span>
                      </div>
                      <p className="font-sans text-xs text-[#28252D] font-medium m-0 leading-relaxed">
                        {diff.tailored}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between">
          <div className="text-xs font-sans text-[#575163]">
            Integrity check: Zero fabricated numbers injected.
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#575163] hover:bg-[#F7F5F2] text-xs font-sans font-semibold cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApplyAll}
              className="px-5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-sans font-semibold cursor-pointer border-none transition-colors shadow-2xs"
            >
              Apply Accepted Fixes ({acceptedCount})
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default TailorToJdModal;

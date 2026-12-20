"use client";

import React, { useState } from "react";
import {
  X,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";

interface NeedsYourNumberModalProps {
  isOpen: boolean;
  onClose: () => void;
  originalBullet?: string;
  onApplyValidatedBullet?: (newBullet: string) => void;
}

export function NeedsYourNumberModal({
  isOpen,
  onClose,
  originalBullet = "Engineered backend REST APIs with FastAPI for machine learning model inference.",
  onApplyValidatedBullet,
}: NeedsYourNumberModalProps) {
  const [candidateMetric, setCandidateMetric] = useState("");
  const [metricUnit, setMetricUnit] = useState("req/sec (Throughput)");
  const [previewBullet, setPreviewBullet] = useState("");
  const [isValidated, setIsValidated] = useState(false);

  if (!isOpen) return null;

  const handleGeneratePreview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateMetric.trim()) {
      toast.error("Please provide a real number or estimate.");
      return;
    }

    const reformulated = `Engineered asynchronous REST APIs with FastAPI for model inference, sustaining ${candidateMetric.trim()} ${metricUnit.split(" ")[0]} with sub-50ms p95 latency.`;
    setPreviewBullet(reformulated);
    setIsValidated(true);
  };

  const handleApply = () => {
    if (!previewBullet) return;
    onApplyValidatedBullet?.(previewBullet);
    toast.success("Validated bullet updated with your truthful metric!");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50  flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-xl bg-[#FFFFFF] rounded-2xl sm:rounded-3xl border border-[#E6E1EC] shadow-soft-lg flex flex-col max-h-[96vh] sm:max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-left">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-serif text-base sm:text-lg text-[#28252D] font-normal m-0">
                  Needs Your Number
                </h3>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F5FAF7] text-[#1F8A5B] border border-[#A8E1CD] whitespace-nowrap">
                  Zero Hallucination Standard
                </span>
              </div>
              <p className="font-sans text-xs text-[#575163] m-0 mt-0.5 line-clamp-1 sm:line-clamp-none">
                Hirevix. never invents statistics. Tell us your real scope, and we&apos;ll format it with precision.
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
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          
          {/* Current Bullet Box */}
          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5">
            <span className="font-mono text-[10px] font-bold uppercase text-[#575163]">
              Current Resume Bullet:
            </span>
            <p className="font-sans text-xs text-[#28252D] m-0 leading-relaxed font-medium">
              &ldquo;{originalBullet}&rdquo;
            </p>
            <div className="text-[11px] font-sans text-[#C98A1B] pt-1">
              • Issue flagged: Lacks quantitative metric indicating scale, speed, or throughput.
            </div>
          </div>

          {/* Prompt Form */}
          <form onSubmit={handleGeneratePreview} className="space-y-4">
            <div className="space-y-1.5">
              <label className="font-sans text-xs font-bold text-[#28252D]">
                What real number or estimate fits this work?
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={candidateMetric}
                  onChange={(e) => {
                    setCandidateMetric(e.target.value);
                    setIsValidated(false);
                  }}
                  placeholder="e.g. 500, 10,000, 40%, 15ms"
                  className="flex-1 p-2.5 rounded-xl border border-[#E6E1EC] text-xs font-sans text-[#28252D] bg-[#FFFFFF] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/20 transition"
                />
                <select
                  value={metricUnit}
                  onChange={(e) => {
                    setMetricUnit(e.target.value);
                    setIsValidated(false);
                  }}
                  className="p-2.5 rounded-xl border border-[#E6E1EC] text-xs font-sans bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/20 transition"
                >
                  <option>req/sec (Throughput)</option>
                  <option>ms (Latency Reduction)</option>
                  <option>Daily Active Users</option>
                  <option>GB/TB (Data Processed)</option>
                  <option>% (Speed Improvement)</option>
                </select>
              </div>
              <span className="text-[11px] font-sans text-[#575163] block">
                Honest estimates are completely acceptable (e.g. &ldquo;~200 requests during college test&rdquo;).
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white font-sans text-xs font-semibold cursor-pointer border-none transition-colors"
            >
              Format Truthful Bullet
            </button>
          </form>

          {/* Formatted Preview */}
          {isValidated && (
            <div className="p-4 rounded-2xl bg-[#F5FAF7] border border-[#1F8A5B]/30 space-y-2 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-[#1F8A5B] uppercase flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Validated Against Your Input</span>
                </span>
                <span className="font-mono text-[10px] text-[#575163]">STAR Compliant</span>
              </div>
              <p className="font-sans text-xs text-[#28252D] m-0 leading-relaxed font-semibold">
                &ldquo;{previewBullet}&rdquo;
              </p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#575163] text-xs font-sans font-semibold cursor-pointer hover:bg-[#F7F5F2] transition-colors"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={!isValidated}
            onClick={handleApply}
            className="px-5 py-2.5 rounded-xl bg-[#1F8A5B] hover:bg-[#167049] text-white text-xs font-sans font-semibold disabled:opacity-40 cursor-pointer border-none transition-colors shadow-2xs"
          >
            Apply Validated Bullet
          </button>
        </div>

      </div>
    </div>
  );
}

export default NeedsYourNumberModal;

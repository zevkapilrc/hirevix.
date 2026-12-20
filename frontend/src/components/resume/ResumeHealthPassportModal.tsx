"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  X,
  Share2,
  Download,
  Copy,
  Lock,
  Globe,
  Check,
  QrCode,
} from "lucide-react";
import toast from "react-hot-toast";
import { ReadinessRing } from "@/src/components/ui/ReadinessRing";

interface ResumeHealthPassportModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidateName?: string;
  targetRole?: string;
  atsScore?: number;
  careerReadiness?: number;
}

export function ResumeHealthPassportModal({
  isOpen,
  onClose,
  candidateName = "Alex Mercer",
  targetRole = "AI Systems Engineer",
  atsScore = 88,
  careerReadiness = 78,
}: ResumeHealthPassportModalProps) {
  const [isPublic, setIsPublic] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const verificationHash = "hx_live_8f2a91c4d08e7b16";
  const shareUrl = `https://hirevix.com/passport/${verificationHash}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    toast.success("Passport verification link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50  flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-2xl bg-[#FFFFFF] rounded-2xl sm:rounded-3xl border border-[#E6E1EC] shadow-soft-lg flex flex-col max-h-[96vh] sm:max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-left">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-serif text-base sm:text-xl text-[#28252D] font-normal m-0">
                  Resume Health Passport
                </h3>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F5FAF7] text-[#1F8A5B] border border-[#A8E1CD] whitespace-nowrap">
                  Verified Credential
                </span>
              </div>
              <p className="font-sans text-xs text-[#575163] m-0 mt-0.5 line-clamp-1 sm:line-clamp-none">
                Standardized candidate summary card for recruiters and placement cells.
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

        {/* Content: The Printable / Shareable Passport Card */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4 sm:space-y-6">
          
          {/* Privacy Switcher Strip */}
          <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              {isPublic ? (
                <Globe className="w-4 h-4 text-[#10B981]" />
              ) : (
                <Lock className="w-4 h-4 text-[#5F4A8B]" />
              )}
              <div>
                <div className="font-sans text-xs font-bold text-[#28252D]">
                  {isPublic ? "Public on Hirevix. Verified Network" : "Private by Default (Secret Link Only)"}
                </div>
                <div className="font-sans text-[11px] text-[#575163]">
                  {isPublic
                    ? "Verified recruiters can discover your readiness passport."
                    : "Only individuals with the direct cryptographic link can view this card."}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsPublic(!isPublic)}
              className="px-3 py-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#F7F5F2] text-xs font-sans font-semibold text-[#28252D] cursor-pointer transition-colors shadow-2xs"
            >
              {isPublic ? "Make Private" : "Enable Public"}
            </button>
          </div>

          {/* ── THE SIGNATURE PASSPORT CARD ── */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border-2 border-[#E6E1EC] shadow-soft-sm space-y-6 relative overflow-hidden">
            
            {/* Corner Badge */}
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="font-serif text-lg font-bold text-[#28252D] lowercase tracking-tight">
                  hirevix
                </span>
                <div className="font-mono text-[10px] text-[#575163] uppercase font-bold tracking-wider">
                  Verified Candidate Health Passport
                </div>
              </div>

              <div className="text-right">
                <div className="font-mono text-[10px] text-[#575163]">HASH: {verificationHash}</div>
                <div className="font-mono text-[10px] text-[#1F8A5B] font-bold">28/28 ATS CHECKS VERIFIED</div>
              </div>
            </div>

            {/* Candidate Identity & Target */}
            <div className="space-y-1">
              <h4 className="font-serif text-2xl text-[#28252D] font-normal m-0">
                {candidateName}
              </h4>
              <p className="font-sans text-sm text-[#575163] m-0 font-medium">
                Target Role: <strong className="text-[#28252D]">{targetRole}</strong>
              </p>
            </div>

            {/* Twin Readiness Rings */}
            <div className="grid grid-cols-2 gap-4 py-2 border-y border-[#E6E1EC]">
              <div className="flex items-center gap-3">
                <ReadinessRing score={atsScore} size={64} strokeWidth={6} module="resume" />
                <div>
                  <div className="font-mono text-xs font-bold text-[#28252D]">ATS Diagnostic</div>
                  <div className="font-sans text-[11px] text-[#1F8A5B]">Passed OCR & Schema</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ReadinessRing score={careerReadiness} size={64} strokeWidth={6} module="career" />
                <div>
                  <div className="font-mono text-xs font-bold text-[#28252D]">Career Strength</div>
                  <div className="font-sans text-[11px] text-[#5F4A8B]">Tier-1 Market Benchmark</div>
                </div>
              </div>
            </div>

            {/* Top 5 Verified Skills */}
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-bold text-[#575163] uppercase tracking-wider">
                Top Grounded Technical Proficiencies:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {["Python", "FastAPI", "PyTorch", "Docker", "PostgreSQL", "Async Architectures"].map((skill, si) => (
                  <span
                    key={si}
                    className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] shadow-2xs"
                  >
                    ✓ {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Watermark */}
            <div className="pt-2 flex items-center justify-between text-[10px] font-mono text-[#575163]">
              <span>Issued by Hirevix. Career Operating System</span>
              <span>Zero Hallucination Guaranteed</span>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-[#F7F5F2] text-xs font-sans font-semibold text-[#28252D] cursor-pointer transition-colors shadow-2xs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#1F8A5B]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Link Copied" : "Copy Secret Link"}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-[#F7F5F2] text-xs font-sans font-semibold text-[#28252D] cursor-pointer transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download / Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-sans font-semibold cursor-pointer border-none transition-colors"
            >
              Done
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ResumeHealthPassportModal;

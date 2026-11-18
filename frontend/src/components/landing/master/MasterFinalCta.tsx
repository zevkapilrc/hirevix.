"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, UploadCloud, CheckCircle2, Sparkles, Compass } from "lucide-react";

/**
 * Section 21: Master Final CTA Billboard
 * White Canvas · Soft Lavender Card · Royal Purple Primary Action
 */
export function MasterFinalCta() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      router.push("/resume/analyzer");
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      router.push("/resume/analyzer");
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-white text-[#0F172A] relative select-none border-t border-[#E5E9F0] text-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Soft Lavender Card Billboard */}
        <div className="max-w-4xl mx-auto bg-gradient-to-b from-[#F8F7FF] via-[#FAF8FF] to-white border border-[#E9E2FF] rounded-[24px] p-8 sm:p-16 shadow-[0_20px_48px_-12px_rgba(105,65,245,0.08)] space-y-6">
          
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#DDD6FE] text-[#6941F5] font-mono text-[11px] font-bold tracking-wider uppercase shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#6941F5]" />
            <span>Deterministic 28-Point Audit &bull; Free Forever</span>
          </div>

          {/* Heading */}
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0F172A] tracking-tight leading-[1.12] m-0 text-balance"
            style={{ fontWeight: 800, fontFamily: 'var(--font-satoshi), var(--font-heading), sans-serif' }}
          >
            Your career deserves <br />
            <span className="text-[#6941F5]">more than a resume.</span>
          </h2>

          {/* Description */}
          <p className="font-sans text-base sm:text-lg text-[#475569] max-w-2xl mx-auto leading-relaxed text-balance m-0">
            Build your professional identity, discover opportunities and grow your career with intelligent tools in one connected platform.
          </p>

          {/* Action Buttons */}
          <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <Link
              href="/resume/builder"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] active:bg-[#431DB5] text-white font-sans text-sm font-semibold transition-all shadow-[0_4px_16px_rgba(105,65,245,0.25)] hover:shadow-[0_6px_20px_rgba(105,65,245,0.35)] no-underline cursor-pointer"
            >
              <span>Create your resume</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>

            <Link
              href="/resume/analyzer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#F8F7FF] text-[#0F172A] font-sans text-sm font-semibold border border-[#E5E9F0] hover:border-[#DDD6FE] transition-all no-underline cursor-pointer shadow-xs"
            >
              <Compass className="w-4 h-4 text-[#6941F5]" />
              <span>Analyze existing resume</span>
            </Link>
          </div>

          {/* Dropzone Quick Box */}
          <div className="max-w-xl mx-auto pt-4">
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.doc,.txt"
              onChange={handleFileSelect}
              className="hidden"
              id="final-cta-file-input"
            />
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`p-4 rounded-xl border-2 border-dashed transition-all cursor-pointer flex items-center justify-center gap-3 ${
                isDragOver
                  ? "bg-[#F0ECFF] border-[#6941F5]"
                  : "bg-white border-[#DDD6FE] hover:border-[#6941F5] hover:bg-[#F8F7FF]"
              }`}
            >
              <UploadCloud className="w-5 h-5 text-[#6941F5] shrink-0" />
              <span className="font-sans text-xs text-[#475569]">
                Drop your existing PDF/DOCX here for instant audit
              </span>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-[#51607A] font-sans">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
              <span>We never sell your data</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Deterministic scoring</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
              <span>100% private processing</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default MasterFinalCta;

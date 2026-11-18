"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, Compass, Sparkles, CheckCircle2, UploadCloud } from "lucide-react";
import { FileDropzone } from "@/src/components/ui/FileDropzone";

export function HomeFinalCta() {
  const router = useRouter();

  const handleFileAccepted = (file: File) => {
    // Route to analyzer with file context
    router.push("/resume/analyzer");
  };

  return (
    <section className="py-20 sm:py-28 select-none text-center relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dark Hero Billboard Container with Atmospheric Lighting */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#110B29] to-[#0A061A] border border-white/10 p-8 sm:p-14 lg:p-16 max-w-5xl mx-auto overflow-hidden shadow-2xl">
          
          {/* Hairline Top Edge Shimmer */}
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-violet-400 to-peach pointer-events-none" />

          {/* Ambient Lighting & Cyber Grid */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-violet-600/20 blur-[140px] pointer-events-none" />
          <div className="absolute inset-0 bg-cyber-grid-dark opacity-50 pointer-events-none" />

          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            
            {/* Eyebrow Chip */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-peach text-xs font-mono font-bold tracking-wider uppercase border border-white/10 shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-peach" />
              <span>Deterministic 28-Point Audit · Free Forever</span>
            </div>

            {/* Headline with Editorial Serif Italic Accent */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.08] m-0 font-display">
              Your career deserves{" "}
              <span className="font-editorial italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-peach via-lavender-200 to-white">
                more
              </span>{" "}
              than a static resume.
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base text-ink-300 max-w-xl mx-auto leading-relaxed m-0 font-medium">
              Know where you stand against enterprise ATS scanners. Formulate quantifiable STAR accomplishments and build momentum toward the job you actually want.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/resume/analyzer"
                className="btn-glow-primary btn-sheen inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl text-white font-bold text-xs tracking-wide shadow-md transition-all no-underline cursor-pointer group"
              >
                <span>Analyze existing resume, free</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/resume/builder"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 font-bold text-xs transition-all shadow-xs active:scale-[0.98] no-underline cursor-pointer"
              >
                <span>Build a new resume</span>
              </Link>
            </div>

            {/* Quick File Dropzone in Code */}
            <div className="pt-4 max-w-lg mx-auto">
              <FileDropzone
                variant="dark"
                onFileSelect={handleFileAccepted}
                maxSizeBytes={5 * 1024 * 1024}
              />
            </div>

            {/* Micro-Trust Badges */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-5 text-[11px] font-mono text-ink-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>No Credit Card Required</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% In-Memory Processing</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero Hallucinated Metrics</span>
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default HomeFinalCta;

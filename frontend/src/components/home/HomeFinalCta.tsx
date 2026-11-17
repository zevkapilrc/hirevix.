"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, Compass, Sparkles } from "lucide-react";
import { Surface } from "@/src/components/ui/Surface";
import { FileDropzone } from "@/src/components/ui/FileDropzone";

export function HomeFinalCta() {
  const router = useRouter();

  const handleFileAccepted = (file: File) => {
    // Route to analyzer with file context
    router.push("/resume/analyzer");
  };

  return (
    <section className="py-20 sm:py-28 select-none text-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dark Hero Panel inside the container with Grain, Spotlight & 32px Radius */}
        <Surface variant="dark-hero" className="p-8 sm:p-14 lg:p-16 max-w-5xl mx-auto relative overflow-hidden">
          <div className="max-w-3xl mx-auto space-y-6">
            
            {/* Eyebrow Chip */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-peach text-xs font-mono font-bold tracking-wider uppercase border border-white/10 shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Deterministic 28-Point Audit · Free Forever</span>
            </div>

            {/* Headline with Editorial Serif Italic Accent */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12] m-0 font-display">
              Your career deserves{" "}
              <span className="font-editorial italic font-normal text-peach">
                more
              </span>{" "}
              than a static resume.
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base text-ink-300 max-w-xl mx-auto leading-relaxed m-0 font-medium">
              Know where you stand against enterprise ATS scanners. Formulate quantifiable STAR accomplishments and build momentum toward the job you actually want.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/resume/analyzer"
                className="btn-sheen inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.98] text-white font-semibold text-xs shadow-md transition-all no-underline cursor-pointer"
              >
                <span>Analyze existing resume, free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/resume/builder"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 font-semibold text-xs transition-all shadow-xs active:scale-[0.98] no-underline cursor-pointer"
              >
                <span>Build a new resume</span>
              </Link>
            </div>

            {/* Quick File Dropzone in Code */}
            <div className="pt-4 max-w-lg mx-auto">
              <FileDropzone
                onFileSelect={handleFileAccepted}
                maxSizeBytes={5 * 1024 * 1024}
                className="bg-white/5 border-white/20 text-ink-300 hover:bg-white/10"
              />
            </div>

          </div>
        </Surface>

      </div>
    </section>
  );
}

export default HomeFinalCta;


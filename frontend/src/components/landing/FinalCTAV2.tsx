"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Upload,
  ShieldCheck,
  Lock,
  CreditCard,
  ArrowRight,
  Compass
} from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";

export default function FinalCTAV2() {
  const { user } = useFirebaseAuth();

  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] text-[#28252D] relative border-t border-[#E6E1EC]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="rounded-[18px] p-8 sm:p-14 lg:p-18 text-center flex flex-col items-center gap-8 bg-[#FFFFFF] border border-[#E6E1EC] shadow-sm relative overflow-hidden">
          
          {/* Subtle burgundy & purple background glow */}
          <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-[#5F4A8B]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[200px] bg-sage-600/5 rounded-full blur-3xl pointer-events-none" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8DFF0] border border-sage-200 text-forest-700 text-[11px] font-bold uppercase tracking-wider z-10 shadow-xs">
            <span className="text-forest-600">✦</span>
            <span>Take Command of Your Next Move</span>
          </div>

          {/* Headline */}
          <div className="flex flex-col gap-3 max-w-3xl z-10">
            <h2 className="font-heading text-[32px] sm:text-[46px] font-bold tracking-tight text-[#28252D] leading-tight">
              Elevate Your Resume &amp; Career Trajectory <br className="hidden sm:inline" />
              <span className="text-[#28252D]">Starting Right Now.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#575163] leading-relaxed max-w-2xl mx-auto">
              Join over 42,000+ candidates who have audited their resumes, prepared with adaptive AI interview arenas, and secured top-tier roles across all disciplines.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 z-10">
            <Link
              href="/resume-ai"
              className="hirevix-btn-primary h-[48px] px-8 text-sm font-semibold no-underline"
            >
              <Upload size={16} strokeWidth={1.5} />
              <span>{user ? "Open AI Workspace" : "Audit Your Resume Free"}</span>
              <ArrowRight size={15} />
            </Link>

            <Link
              href="/career-path"
              className="hirevix-btn-secondary h-[48px] px-8 text-sm font-medium no-underline"
            >
              <Compass size={16} className="text-[#28252D]" strokeWidth={1.5} />
              <span>Explore Career Radar</span>
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 pt-6 border-t border-[#E6E1EC] text-xs text-[#575163] font-medium z-10">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-[#15803D]" />
              <span>Zero training on your private resume</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard size={14} className="text-[#B7791F]" />
              <span>No credit card required for free tier</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock size={14} className="text-[#28252D]" />
              <span>256-Bit TLS 1.3 Cryptographic Security</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

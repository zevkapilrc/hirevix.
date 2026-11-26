"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Building2, School, Users } from "lucide-react";

export default function HomepageOrganizationsTeaser() {
  return (
    <section className="py-20 lg:py-24 bg-gradient-to-b from-[#0D0408] via-[#14060E] to-[#0A0206] text-white border-y border-white/[0.08] relative overflow-hidden">
      {/* Subtle radial glow */}
      <div
        className="absolute top-1/2 right-10 -translate-y-1/2 w-[550px] h-[550px] rounded-full pointer-events-none opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #102844 0%, #1B1535 50%, transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ── LEFT: Title + 3 Bullets + Book a Demo (7 Cols) ── */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-rose-200 text-xs font-mono font-bold uppercase tracking-wider">
              <School size={13} className="text-rose-400" />
              <span>Institutional Solutions</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold text-white tracking-tight leading-[1.15] m-0">
              Hyrevix for Universities and Enterprises
            </h2>

            <p className="text-base text-zinc-300 leading-relaxed max-w-xl font-normal m-0">
              Transform campus placements and talent acquisition with automated resume audits, cohort analytics, and private institutional portals.
            </p>

            {/* 3 Bullets */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-sm font-bold text-white block">Bulk analysis:</strong>
                  <span className="text-xs text-zinc-400 leading-relaxed">
                    Batch audit 1,000+ student resumes in seconds with instant 28-point ATS compliance scoring.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-sm font-bold text-white block">Placement dashboard:</strong>
                  <span className="text-xs text-zinc-400 leading-relaxed">
                    Track cohort readiness, identify domain skill gaps, and export recruiter-ready talent batches.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-sm font-bold text-white block">Branded portal:</strong>
                  <span className="text-xs text-zinc-400 leading-relaxed">
                    Custom white-labeled career operating system with your institution&apos;s identity and letterheads.
                  </span>
                </div>
              </div>
            </div>

            {/* Book a Demo Button */}
            <div className="pt-2">
              <Link
                href="/enterprise"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-900 hover:text-[#6941F5] text-sm font-bold tracking-tight shadow-xl hover:bg-slate-100 transition-all no-underline cursor-pointer group"
              >
                <span>Book a Demo</span>
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* ── RIGHT: 3 Stat Boxes (5 Cols) ── */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            
            <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 text-left hover:bg-white/[0.07] hover:border-white/20 transition-all">
              <div className="text-3xl sm:text-4xl font-black text-white font-mono mb-1">
                50+
              </div>
              <div className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                Colleges Partnered
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed m-0">
                Empowering placement cells across premier engineering and business institutes.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 text-left hover:bg-white/[0.07] hover:border-white/20 transition-all">
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono mb-1">
                92%
              </div>
              <div className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                Placement Velocity Lift
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed m-0">
                Graduates receive first interview callbacks in less than 21 days from upload.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 text-left hover:bg-white/[0.07] hover:border-white/20 transition-all">
              <div className="text-3xl sm:text-4xl font-black text-amber-300 font-mono mb-1">
                150K+
              </div>
              <div className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                Resumes Audited
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed m-0">
                Screened against Fortune 500 applicant tracking parsers with zero text loss.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

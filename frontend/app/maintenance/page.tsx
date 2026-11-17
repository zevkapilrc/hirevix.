import React from "react";
import Link from "next/link";
import { Wrench, ShieldCheck, RefreshCw, Clock } from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";

export const metadata = {
  title: "Scheduled Maintenance — Hirevix",
  description: "Hirevix is undergoing brief scheduled maintenance to enhance parser speed and platform reliability.",
};

export default function MaintenancePage() {
  return (
    <main className="min-h-screen bg-[#FAF8FF] flex flex-col justify-between p-6 md:p-12 font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      <header className="max-w-5xl mx-auto w-full flex items-center justify-between">
        <HirevixLogo size="md" href="/" />
        <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-amber-800 text-[11px] font-mono font-bold uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          Scheduled Upgrade
        </div>
      </header>

      <div className="max-w-[560px] mx-auto w-full my-auto py-12">
        <div className="border border-[#E9E2FF] rounded-3xl p-8 md:p-10 bg-white shadow-sm relative">
          <div className="w-12 h-12 rounded-2xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center mb-6 border border-[#E9E2FF]">
            <Wrench className="w-6 h-6" />
          </div>

          <p className="text-[11px] font-mono uppercase tracking-wider text-[#6941F5] mb-2 font-bold">
            System Maintenance · Zero Data Loss
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#17143F] mb-4 tracking-tight">
            We are upgrading parser engines.
          </h1>

          <p className="text-sm text-[#51607A] mb-6 leading-relaxed">
            Hirevix is applying a scheduled infrastructure upgrade to support faster resume parsing and ATS checks. Your resumes, diagnostic history, and account settings remain completely safe.
          </p>

          <div className="p-4 bg-[#FAF8FF] border border-[#E9E2FF] rounded-2xl mb-8 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#51607A] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6941F5]" /> Estimated Window
              </span>
              <span className="font-mono text-[#17143F] font-bold tabular-nums">~15 minutes</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#51607A] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Data Integrity
              </span>
              <span className="text-emerald-700 font-bold">100% Protected</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center py-2.5 px-5 bg-[#6941F5] hover:bg-[#5427D9] text-white rounded-full text-xs font-semibold transition-colors shadow-xs no-underline"
            >
              <RefreshCw className="w-4 h-4 mr-2" /> Check Status
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center py-2.5 px-5 border border-[#E9E2FF] hover:bg-[#FAF8FF] text-[#17143F] rounded-full text-xs font-semibold transition-colors no-underline"
            >
              View Plans
            </Link>
          </div>
        </div>
      </div>

      <footer className="max-w-5xl mx-auto w-full text-center text-xs text-[#51607A]">
        Hirevix Career Operating System · Maintenance Notice
      </footer>
    </main>
  );
}

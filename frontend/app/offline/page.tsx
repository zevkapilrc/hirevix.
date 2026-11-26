"use client";

import React from "react";
import Link from "next/link";
import { WifiOff, RefreshCw, ArrowLeft } from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";

export default function OfflinePage() {
  return (
    <main className="min-h-screen bg-[#FAF8FF] flex flex-col justify-between p-6 md:p-12 font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      <header className="max-w-5xl mx-auto w-full flex items-center justify-between">
        <HirevixLogo size="md" href="/" />
        <div className="flex items-center gap-2 px-3 py-1 bg-rose-50 border border-rose-200 rounded-full text-rose-700 text-[11px] font-mono font-bold uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-rose-600" />
          Disconnected
        </div>
      </header>

      <div className="max-w-[520px] mx-auto w-full my-auto py-12">
        <div className="border border-[#E9E2FF] rounded-3xl p-8 md:p-10 bg-white shadow-sm text-center">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto mb-6">
            <WifiOff className="w-7 h-7" />
          </div>

          <p className="text-[11px] font-mono uppercase tracking-wider text-[#6941F5] mb-2 font-bold">
            Network Interruption
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#17143F] mb-3 tracking-tight">
            You are currently offline
          </h1>

          <p className="text-sm text-[#51607A] mb-8 leading-relaxed">
            Hyrevix requires an active network connection to synchronize resume scans, ATS checks, and job matching data. Please check your Wi-Fi or mobile data.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") window.location.reload();
              }}
              className="inline-flex items-center justify-center py-2.5 px-5 bg-[#6941F5] hover:bg-[#5427D9] text-white rounded-full text-xs font-semibold transition-colors shadow-xs cursor-pointer border-none"
            >
              <RefreshCw className="w-4 h-4 mr-2" /> Try Reconnecting
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center py-2.5 px-5 border border-[#E9E2FF] hover:bg-[#FAF8FF] text-[#17143F] rounded-full text-xs font-semibold transition-colors no-underline"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Return to Home
            </Link>
          </div>
        </div>
      </div>

      <footer className="max-w-5xl mx-auto w-full text-center text-xs text-[#51607A]">
        Hyrevix Career Operating System · Offline fallback
      </footer>
    </main>
  );
}

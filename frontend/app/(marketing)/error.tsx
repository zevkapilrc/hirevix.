"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw, Home, ShieldCheck } from "lucide-react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function MarketingError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Marketing route error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#070A11] px-6 text-center text-[#28252D] font-sans selection:bg-[#5F4A8B] selection:text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(45, 7, 21,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-md w-full flex flex-col items-center gap-6 bg-[#0D111C] border border-white/[0.08] p-8 rounded-3xl shadow-2xl">
        <div className="w-14 h-14 rounded-2xl bg-[#5F4A8B]/15 border border-[#A82B53]/30 text-rose-400 flex items-center justify-center shadow-xs">
          <AlertCircle size={26} />
        </div>

        <div className="space-y-2">
          <h2 className="font-bold text-2xl text-white tracking-tight m-0">
            Something Went Wrong
          </h2>
          <p className="text-sm text-[#7E778B] leading-relaxed m-0">
            We encountered a temporary issue while loading this page. You can refresh to try again or return home.
          </p>
        </div>

        {error.digest && (
          <div className="bg-white/[0.03] border border-white/[0.06] p-2.5 rounded-xl font-mono text-xs text-[#7E778B] w-full break-all">
            Reference ID: {error.digest}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 w-full pt-1">
          <button
            type="button"
            onClick={reset}
            className="flex-1 min-w-[140px] py-3 px-5 rounded-xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#49376F] transition-all border-none cursor-pointer flex items-center justify-center gap-2 shadow-xs"
          >
            <RefreshCw size={14} />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="flex-1 min-w-[140px] py-3 px-5 rounded-xl text-xs font-bold text-[#575163] hover:text-white bg-white/[0.05] hover:bg-white/[0.08] border border-white/[0.1] transition-all no-underline flex items-center justify-center gap-2"
          >
            <Home size={14} />
            <span>Return Home</span>
          </Link>
        </div>

        <div className="text-xs text-[#7E778B] flex items-center gap-1.5 pt-2 border-t border-white/[0.06] w-full justify-center">
          <ShieldCheck size={14} className="text-emerald-500" />
          <span>All candidate data and progress remain secure.</span>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home, AlertCircle, ShieldCheck } from "lucide-react";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App boundary error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#070A11] text-white flex flex-col items-center justify-center p-6 text-center font-sans selection:bg-[#5F4A8B] selection:text-white">
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(45, 7, 21,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-md w-full space-y-6 bg-[#0D111C] border border-white/[0.08] p-8 rounded-3xl shadow-2xl">
        <div className="w-14 h-14 rounded-2xl bg-[#5F4A8B]/15 border border-[#A82B53]/30 text-rose-400 flex items-center justify-center mx-auto shadow-xs">
          <AlertCircle size={26} />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-white m-0">
            Something Went Wrong
          </h2>
          <p className="text-xs sm:text-sm text-[#7E778B] leading-relaxed m-0">
            We encountered a temporary interruption while rendering this module. Your candidate data and progress remain safe.
          </p>
        </div>

        {error.digest && (
          <div className="text-[11px] font-mono bg-white/[0.03] border border-white/[0.06] p-2.5 rounded-xl text-[#7E778B] break-all">
            Reference ID: {error.digest}
          </div>
        )}

        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => reset()}
            className="flex-1 py-3 px-5 rounded-xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#28252D] transition-all border-none cursor-pointer flex items-center justify-center gap-2 shadow-xs"
          >
            <RefreshCw size={14} />
            <span>Reload Module</span>
          </button>

          <Link
            href="/"
            className="flex-1 py-3 px-5 rounded-xl text-xs font-bold text-[#575163] hover:text-white bg-white/[0.05] hover:bg-white/[0.08] border border-white/[0.1] transition-all no-underline flex items-center justify-center gap-2"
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

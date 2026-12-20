"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, ArrowLeft } from "lucide-react";

export default function AuthError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Auth Error]", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md w-full bg-[#FFFFFF] border border-[#E6E1EC] rounded-[24px] p-8 shadow-sm space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-[#FFFFFF] border border-[#F59E0B]/30 flex items-center justify-center text-[#5F4A8B] mx-auto">
          <AlertTriangle size={22} />
        </div>
        <div className="space-y-1.5">
          <h2 className="font-bold text-xl text-[#28252D] m-0">
            Authentication Interrupted
          </h2>
          <p className="text-xs sm:text-sm text-[#575163] m-0 leading-relaxed">
            We encountered an issue validating your session. Retry below or return to the sign-in screen.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[#5F4A8B] hover:bg-[#49376F] transition-colors cursor-pointer border-none"
          >
            <RefreshCw size={13} />
            <span>Retry</span>
          </button>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] hover:text-[#5F4A8B] transition-colors no-underline"
          >
            <ArrowLeft size={13} />
            <span>Back to Sign In</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

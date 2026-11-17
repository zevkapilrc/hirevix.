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
    <div className="min-h-screen bg-[#FAF8FF] text-[#17143F] flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md w-full bg-white border border-[#E9E2FF] rounded-[24px] p-8 shadow-sm space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-[#FAF8FF] border border-[#F59E0B]/30 flex items-center justify-center text-[#B45309] mx-auto">
          <AlertTriangle size={22} />
        </div>
        <div className="space-y-1.5">
          <h2 className="font-bold text-xl text-[#17143F] m-0">
            Authentication Interrupted
          </h2>
          <p className="text-xs sm:text-sm text-[#51607A] m-0 leading-relaxed">
            We encountered an issue validating your session. Retry below or return to the sign-in screen.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[#6941F5] hover:bg-[#5427D9] transition-colors cursor-pointer border-none"
          >
            <RefreshCw size={13} />
            <span>Retry</span>
          </button>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-white border border-[#E9E2FF] text-[#17143F] hover:text-[#6941F5] transition-colors no-underline"
          >
            <ArrowLeft size={13} />
            <span>Back to Sign In</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

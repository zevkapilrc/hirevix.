"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Lock, X, Mail, UserPlus, ArrowRight } from "lucide-react";

interface LoginGateDetail {
  nextPath?: string;
  reason?: string;
}

export function LoginRequiredModal() {
  const [open, setOpen] = useState(false);
  const [nextPath, setNextPath] = useState("/dashboard");
  const [reason, setReason] = useState(
    "Create your free account to save your work, access your dashboard and continue using Hirevix."
  );

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const detail = (e as CustomEvent<LoginGateDetail>).detail || {};
      const safeNext =
        typeof detail.nextPath === "string" && detail.nextPath.startsWith("/")
          ? detail.nextPath
          : "/dashboard";
      setNextPath(safeNext);
      setReason(
        detail.reason ||
          "Create your free account to save your work, access your dashboard and continue using Hirevix."
      );
      setOpen(true);
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("hirevix-open-login-gate", handleOpen);
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("hirevix-open-login-gate", handleOpen);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  if (!open) return null;

  const encodedNext = encodeURIComponent(nextPath);

  return (
    <div
      className="fixed inset-0 z-[1200] bg-black/55 backdrop-blur-[3px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-gate-modal-title"
    >
      <div
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white border border-[#E6E1EC] p-6 sm:p-7 shadow-2xl space-y-5 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#EEE8FA] border border-[#D9CEE6] flex items-center justify-center text-[#6D44B8] shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close sign-in dialog"
            className="w-8 h-8 rounded-full border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:bg-[#FAF8FC] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          <h2
            id="login-gate-modal-title"
            className="type-page-heading text-xl sm:text-2xl text-[#28252D] m-0"
          >
            Sign in to continue with Hirevix.
          </h2>
          <p className="type-body text-sm text-[#575163] leading-relaxed m-0">
            {reason}
          </p>
        </div>

        <div className="space-y-2.5 pt-1">
          <Link
            href={`/login?next=${encodedNext}`}
            onClick={() => setOpen(false)}
            className="type-button w-full h-11 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-sm font-semibold flex items-center justify-center gap-2 no-underline transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Sign in with Email</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href={`/login?next=${encodedNext}&provider=google`}
            onClick={() => setOpen(false)}
            className="type-button w-full h-11 rounded-xl bg-white hover:bg-[#FAF8FC] border border-[#E6E1EC] text-[#28252D] text-sm font-semibold flex items-center justify-center gap-2 no-underline transition-colors"
          >
            <span>Continue with Google</span>
          </Link>

          <Link
            href={`/signup?next=${encodedNext}`}
            onClick={() => setOpen(false)}
            className="type-button w-full h-11 rounded-xl bg-[#FAF8FC] hover:bg-[#EEE8FA] border border-[#E6E1EC] text-[#6D44B8] text-sm font-semibold flex items-center justify-center gap-2 no-underline transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>Create Free Account (₹0 Forever)</span>
          </Link>
        </div>

        <p className="text-[11px] text-[#7E778B] text-center m-0">
          Privacy Policy &amp; Terms are always available without signing in.
        </p>
      </div>
    </div>
  );
}

export default LoginRequiredModal;

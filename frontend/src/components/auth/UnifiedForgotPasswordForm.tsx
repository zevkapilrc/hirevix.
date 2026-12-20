"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import {
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Mail,
  RefreshCw,
} from "lucide-react";

export function UnifiedForgotPasswordForm() {
  const { sendResetEmail, authError, clearError } = useFirebaseAuth();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [localError, setLocalError] = useState("");
  const [fieldError, setFieldError] = useState("");

  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      emailInputRef.current?.focus();
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const validateEmail = (val: string): boolean => {
    const trimmed = val.trim();
    if (!trimmed) {
      setFieldError("Please enter your registered email address.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setFieldError("Please enter a valid email address format.");
      return false;
    }
    setFieldError("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError("");

    if (!validateEmail(email)) return;

    setLoading(true);
    try {
      await sendResetEmail(email.trim());
      // Anti-enumeration protection: present uniform success confirmation
      setSubmitted(true);
      setResendCooldown(60);
    } catch (err: any) {
      // Still present uniform confirmation to protect user enumeration, unless network issue
      if (err?.code === "auth/network-request-failed") {
        setLocalError("Network error. Please check your internet connection.");
      } else {
        setSubmitted(true);
        setResendCooldown(60);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0 || loading) return;
    setLoading(true);
    clearError();
    setLocalError("");

    try {
      await sendResetEmail(email.trim());
      setResendCooldown(60);
    } catch {
      setResendCooldown(60);
    } finally {
      setLoading(false);
    }
  };

  const activeError = localError || (!submitted ? authError : "");

  return (
    <div className="w-full bg-[#FFFFFF] rounded-[24px] border border-[#E6E1EC] shadow-xs p-6 sm:p-8 space-y-6 text-left">
      {/* ── HEADER ── */}
      <div className="space-y-1.5 text-center sm:text-left">
        <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#28252D] m-0 font-satoshi">
          Reset Your Password.
        </h2>
        <p className="text-xs sm:text-sm text-[#575163] m-0 leading-relaxed font-sans">
          {submitted
            ? "Recovery instructions have been dispatched to your email."
            : "Enter your registered email address to receive password recovery instructions."}
        </p>
      </div>

      {/* ── ERROR ALERT BANNER ── */}
      {activeError && !submitted && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-[#DC2626] text-xs flex items-start gap-2.5 animate-in fade-in duration-200"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="min-w-0 leading-relaxed">
            <span className="font-semibold">Unable to send reset link: </span>
            {activeError}
          </div>
        </div>
      )}

      {/* ── SUCCESS STATE ── */}
      {submitted ? (
        <div className="space-y-5 animate-in fade-in zoom-in-95 duration-200">
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[#10B981] flex items-center justify-center shrink-0 shadow-2xs">
                <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#28252D]">
                  Recovery Link Dispatched
                </div>
                <p className="text-[11px] text-[#575163] m-0 truncate">
                  Sent to <strong className="text-[#28252D]">{email}</strong>
                </p>
              </div>
            </div>

            <p className="text-xs text-[#575163] leading-relaxed m-0 border-t border-[#E8DFF0] pt-2.5">
              If an account is associated with this email, you will receive instructions to reset your password shortly. Please inspect your spam or junk folder if it does not appear within 2 minutes.
            </p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleResend}
              disabled={resendCooldown > 0 || loading}
              className="w-full py-2.5 px-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 text-[#28252D] text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-2xs"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-[#E6E1EC] border-t-[#5F4A8B] animate-spin" />
                  <span>Resending...</span>
                </>
              ) : resendCooldown > 0 ? (
                <span>Resend link available in {resendCooldown}s</span>
              ) : (
                <>
                  <RefreshCw className="w-3.5 h-3.5 text-[#5F4A8B]" />
                  <span>Resend Recovery Email</span>
                </>
              )}
            </button>

            <Link
              href="/login"
              className="w-full py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 no-underline shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Sign In</span>
            </Link>
          </div>
        </div>
      ) : (
        /* ── EMAIL INPUT FORM ── */
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <label
              htmlFor="forgot-email"
              className="block text-xs font-semibold text-[#28252D]"
            >
              Account Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#575163]">
                <Mail className="w-4 h-4 text-[#7E778B]" />
              </div>
              <input
                ref={emailInputRef}
                id="forgot-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldError) setFieldError("");
                }}
                placeholder="Enter your email address"
                disabled={loading}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFFFF] border ${
                  fieldError
                    ? "border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]"
                    : "border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-[#5F4A8B]/20"
                } text-xs sm:text-sm text-[#28252D] placeholder:text-[#7E778B] transition-all outline-hidden focus:ring-3`}
              />
            </div>
            {fieldError && (
              <p className="text-[11px] text-[#DC2626] m-0">{fieldError}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md focus:outline-hidden focus:ring-3 focus:ring-[#5F4A8B]/30"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                <span>Sending Recovery Link...</span>
              </>
            ) : (
              <>
                <span>Send Recovery Link</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <div className="pt-2 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#575163] hover:text-[#5F4A8B] transition-colors no-underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </form>
      )}

      {/* ── SECURITY NOTE ── */}
      <div className="pt-3 border-t border-[#E8DFF0] flex items-center justify-center gap-2 text-[11px] text-[#7E778B]">
        <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
        <span>Cryptographically signed recovery tokens · 15-minute expiration</span>
      </div>
    </div>
  );
}

export default UnifiedForgotPasswordForm;

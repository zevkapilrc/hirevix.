"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import {
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Mail,
} from "lucide-react";

export function UnifiedForgotPasswordForm() {
  const { sendResetEmail, authError, clearError } = useFirebaseAuth();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const validateEmail = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return "Please enter your account email address.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Please enter a valid email address.";
    }
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError("");

    const err = validateEmail(email);
    if (err) {
      setLocalError(err);
      return;
    }

    setLoading(true);
    try {
      await sendResetEmail(email.trim());
      // Prevent account-enumeration: present uniform confirmation for valid email format
      setSubmitted(true);
      setResendCooldown(60);
    } catch {
      setSubmitted(true);
      setResendCooldown(60);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0 || loading) return;
    setLoading(true);
    try {
      await sendResetEmail(email.trim());
      setResendCooldown(60);
    } catch {
      // Keep uniform anti-enumeration UX
    } finally {
      setLoading(false);
    }
  };

  const activeError = localError || (!submitted ? authError : "");

  return (
    <div className="w-full bg-white rounded-[24px] border border-[#E9E2FF] shadow-sm p-7 sm:p-9 space-y-6 text-left">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="w-11 h-11 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center mx-auto">
          <Mail className="w-5 h-5" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#17143F] m-0">
          {submitted ? "Check your inbox" : "Reset your password"}
        </h1>
        <p className="text-xs sm:text-sm text-[#51607A] m-0 leading-relaxed">
          {submitted
            ? `If an account exists for ${email}, recovery instructions have been sent.`
            : "Enter the email associated with your account and we'll send a password reset link."}
        </p>
      </div>

      {/* Error Banner */}
      {activeError && !submitted && (
        <div
          className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 text-xs font-medium text-[#DC2626] flex items-start gap-2.5"
          role="alert"
        >
          <AlertCircle size={15} className="shrink-0 mt-0.5" />
          <span>{activeError}</span>
        </div>
      )}

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <label
              htmlFor="reset-email-input"
              className="text-xs font-semibold text-[#17143F] block"
            >
              Account email address
            </label>
            <div className="relative">
              <input
                id="reset-email-input"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (localError) setLocalError("");
                }}
                placeholder="you@example.com"
                autoComplete="email"
                disabled={loading}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E9E2FF] bg-white text-xs sm:text-sm text-[#17143F] placeholder:text-[#51607A]/60 focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
              />
              <Mail
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#51607A] pointer-events-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!email.trim() || loading}
            className="w-full py-3 px-4 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 border-none shadow-xs"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                <span>Sending link...</span>
              </>
            ) : (
              <>
                <span>Send reset link</span>
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-[#17143F]">
              <CheckCircle2 size={15} className="text-[#10B981]" />
              <span>Recovery request dispatched</span>
            </div>
            <p className="m-0 leading-relaxed text-[#51607A]">
              Open the email and click the secure reset link to choose a new password. Be sure to check your spam folder if it doesn&apos;t arrive within two minutes.
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-[#51607A]">
            <span>Didn&apos;t receive the email?</span>
            <button
              type="button"
              onClick={handleResend}
              disabled={resendCooldown > 0 || loading}
              className="font-semibold text-[#6941F5] hover:underline cursor-pointer border-none bg-transparent disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1.5"
            >
              <RotateCcw size={12} />
              <span>
                {resendCooldown > 0
                  ? `Resend in ${resendCooldown}s`
                  : "Resend link"}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Footer Back Navigation */}
      <div className="pt-3 border-t border-[#F0ECFF] flex items-center justify-between text-xs">
        <Link
          href="/login"
          className="font-semibold text-[#51607A] hover:text-[#6941F5] transition-colors inline-flex items-center gap-1.5 no-underline"
        >
          <ArrowLeft size={13} />
          <span>Back to sign in</span>
        </Link>

        <span className="inline-flex items-center gap-1 text-[11px] text-[#51607A]">
          <ShieldCheck size={12} className="text-[#10B981]" />
          <span>Single-use link</span>
        </span>
      </div>
    </div>
  );
}

export default UnifiedForgotPasswordForm;

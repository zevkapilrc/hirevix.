"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sendEmailVerification } from "firebase/auth";
import { auth } from "@/src/lib/firebase";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { AuthLayout } from "@/src/components/auth/AuthLayout";
import {
  Mail,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  AlertCircle,
  LogOut,
  ShieldCheck,
  Clock,
} from "lucide-react";

export default function VerifyPage() {
  const router = useRouter();
  const { user, loading, signOut } = useFirebaseAuth();

  const [checkingStatus, setCheckingStatus] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [statusMessage, setStatusMessage] = useState<{
    type: "info" | "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (user?.emailVerified) {
      setIsVerified(true);
    }
  }, [user]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleCheckVerification = async () => {
    if (!auth.currentUser) {
      setStatusMessage({
        type: "error",
        text: "Your session has expired. Please sign in again.",
      });
      return;
    }

    setCheckingStatus(true);
    setStatusMessage(null);
    try {
      await auth.currentUser.reload();
      const refreshedUser = auth.currentUser;
      if (refreshedUser?.emailVerified) {
        setIsVerified(true);
        setStatusMessage({
          type: "success",
          text: "Email address verified successfully. Welcome to Hirevix.!",
        });
      } else {
        setStatusMessage({
          type: "info",
          text: "Verification not confirmed yet. Click the link in your email, then click Refresh Status.",
        });
      }
    } catch (err: any) {
      setStatusMessage({
        type: "error",
        text: err?.message || "Unable to refresh verification status. Check your connection.",
      });
    } finally {
      setCheckingStatus(false);
    }
  };

  const handleResendVerification = async () => {
    if (!auth.currentUser) {
      setStatusMessage({
        type: "error",
        text: "Your session has expired. Please sign in again.",
      });
      return;
    }

    if (resendCooldown > 0 || isResending) return;

    setIsResending(true);
    setStatusMessage(null);
    try {
      await sendEmailVerification(auth.currentUser);
      setResendCooldown(60);
      setStatusMessage({
        type: "success",
        text: "A fresh verification link has been dispatched to your email.",
      });
    } catch (err: any) {
      if (err?.code === "auth/too-many-requests") {
        setStatusMessage({
          type: "error",
          text: "Too many verification requests. Please wait a few moments before retrying.",
        });
        setResendCooldown(120);
      } else {
        setStatusMessage({
          type: "error",
          text: err?.message || "Could not dispatch verification email. Please try again later.",
        });
      }
    } finally {
      setIsResending(false);
    }
  };

  const userEmail = user?.email || "your registered email";

  return (
    <AuthLayout>
      <div className="w-full bg-[#FFFFFF] rounded-[24px] border border-[#E6E1EC] shadow-xs p-6 sm:p-8 space-y-6 text-left">
        {/* ── HEADER ── */}
        <div className="space-y-1.5 text-center sm:text-left">
          <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#28252D] m-0 font-satoshi">
            {isVerified ? "Email Verified" : "Verify Your Email"}
          </h2>
          <p className="text-xs sm:text-sm text-[#575163] m-0 leading-relaxed font-sans">
            {isVerified
              ? "Your candidate account is fully verified and activated."
              : `Confirm your email address (${userEmail}) to unlock all features.`}
          </p>
        </div>

        {/* ── STATUS MESSAGE ── */}
        {statusMessage && (
          <div
            role="alert"
            className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 animate-in fade-in duration-200 ${
              statusMessage.type === "success"
                ? "bg-[#F0FDF4] border-[#86EFAC] text-[#16A34A]"
                : statusMessage.type === "error"
                ? "bg-[#FEF2F2] border-[#FCA5A5] text-[#DC2626]"
                : "bg-[#FFFFFF] border-[#E6E1EC] text-[#5F4A8B]"
            }`}
          >
            {statusMessage.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            ) : statusMessage.type === "error" ? (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <Clock className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <div className="min-w-0 leading-relaxed">{statusMessage.text}</div>
          </div>
        )}

        {/* ── VERIFIED SUCCESS STATE ── */}
        {isVerified ? (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[#10B981] flex items-center justify-center shrink-0 shadow-2xs">
                <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#28252D]">
                  Identity Verified
                </div>
                <p className="text-[11px] text-[#575163] m-0">
                  Your profile is authorized to access all Hirevix. intelligence tools.
                </p>
              </div>
            </div>

            <Link
              href="/dashboard"
              className="w-full py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#5B34E6] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 no-underline shadow-sm"
            >
              <span>Continue to Career Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          /* ── PENDING VERIFICATION STATE ── */
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0 shadow-2xs">
                  <Mail className="w-5 h-5 text-[#5F4A8B]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#28252D]">
                    Verification Link Active
                  </div>
                  <p className="text-[11px] text-[#575163] m-0 truncate">
                    Sent to <strong className="text-[#28252D]">{userEmail}</strong>
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#575163] leading-relaxed m-0 border-t border-[#E8DFF0] pt-2.5">
                We sent a secure verification email. Open the link to verify your account, then click Refresh Status below.
              </p>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={handleCheckVerification}
                disabled={checkingStatus}
                className="w-full py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#5B34E6] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-sm"
              >
                {checkingStatus ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" />
                    <span>Refresh Verification Status</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleResendVerification}
                disabled={resendCooldown > 0 || isResending}
                className="w-full py-2.5 px-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 text-[#28252D] text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-2xs"
              >
                {isResending ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-[#E6E1EC] border-t-[#5F4A8B] animate-spin" />
                    <span>Sending email...</span>
                  </>
                ) : resendCooldown > 0 ? (
                  <span>Resend link available in {resendCooldown}s</span>
                ) : (
                  <>
                    <Mail className="w-3.5 h-3.5 text-[#5F4A8B]" />
                    <span>Resend Verification Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-[#575163] border-t border-[#E8DFF0]">
              <button
                type="button"
                onClick={() => signOut()}
                className="inline-flex items-center gap-1.5 text-xs text-[#DC2626] hover:underline cursor-pointer bg-transparent border-none p-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign out and switch account</span>
              </button>
              <Link href="/login" className="hover:text-[#5F4A8B] transition-colors no-underline">
                Return to Login
              </Link>
            </div>
          </div>
        )}

        {/* ── SECURITY FOOTER ── */}
        <div className="pt-3 border-t border-[#E8DFF0] flex items-center justify-center gap-2 text-[11px] text-[#8E9CB2]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
          <span>Spam prevention & rate-limited delivery active</span>
        </div>
      </div>
    </AuthLayout>
  );
}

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
          text: "Email address verified successfully.",
        });
      } else {
        setStatusMessage({
          type: "info",
          text: "Verification has not been confirmed yet. Open the link in your inbox, then click Refresh Status.",
        });
      }
    } catch (err: any) {
      setStatusMessage({
        type: "error",
        text: err?.message || "Unable to refresh verification status right now.",
      });
    } finally {
      setCheckingStatus(false);
    }
  };

  const handleResendVerification = async () => {
    if (!auth.currentUser || resendCooldown > 0) return;

    setIsResending(true);
    setStatusMessage(null);
    try {
      await sendEmailVerification(auth.currentUser);
      setResendCooldown(60);
      setStatusMessage({
        type: "success",
        text: `Verification email sent to ${auth.currentUser.email}.`,
      });
    } catch (err: any) {
      const msg =
        err?.code === "auth/too-many-requests"
          ? "Too many verification emails requested. Please wait a few minutes before retrying."
          : err?.message || "Failed to send verification email.";
      setStatusMessage({
        type: "error",
        text: msg,
      });
    } finally {
      setIsResending(false);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full bg-white rounded-[24px] border border-[#E9E2FF] shadow-sm p-7 sm:p-9 text-center space-y-6">
        {loading ? (
          <div className="py-10 space-y-3">
            <div className="w-8 h-8 border-2 border-[#6941F5] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-[#51607A] m-0">
              Checking account verification state...
            </p>
          </div>
        ) : !user ? (
          <div className="space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center mx-auto">
              <Mail className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-2xl font-bold text-[#17143F] m-0">
                Sign in to verify your email
              </h1>
              <p className="text-xs sm:text-sm text-[#51607A] m-0 leading-relaxed">
                Sign in with your account credentials to check verification status or request a fresh verification link.
              </p>
            </div>
            <div className="space-y-2.5 pt-1">
              <Link
                href="/login?redirect=/verify"
                className="inline-flex items-center justify-center w-full py-3 px-5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-semibold transition-colors no-underline shadow-xs"
              >
                <span>Sign in</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center w-full py-2.5 px-4 text-xs font-semibold text-[#51607A] hover:text-[#6941F5] no-underline"
              >
                Create a new account
              </Link>
            </div>
          </div>
        ) : isVerified || user.emailVerified ? (
          <div className="space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF8FF] text-[#10B981] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-2xl font-bold text-[#17143F] m-0">
                Email verified
              </h1>
              <p className="text-xs sm:text-sm text-[#51607A] m-0 leading-relaxed">
                <strong className="text-[#17143F]">{user.email}</strong> has been verified. Continue setting up your career workspace.
              </p>
            </div>
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => router.push("/career-onboarding")}
                className="inline-flex items-center justify-center w-full py-3 px-5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer border-none shadow-xs"
              >
                <span>Continue to Career Setup</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center w-full py-2.5 px-4 text-xs font-semibold text-[#51607A] hover:text-[#6941F5] no-underline"
              >
                Go straight to Dashboard
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center mx-auto">
              <Mail className="w-5 h-5" />
            </div>

            <div className="space-y-1.5">
              <h1 className="text-2xl font-bold text-[#17143F] m-0">
                Verify your email address
              </h1>
              <p className="text-xs sm:text-sm text-[#51607A] m-0 leading-relaxed">
                We sent a verification link to{" "}
                <strong className="text-[#17143F]">{user.email}</strong>. Click the link in your email to activate your account.
              </p>
            </div>

            {statusMessage && (
              <div
                className={`p-3.5 rounded-xl border text-xs font-medium text-left flex items-start gap-2.5 ${
                  statusMessage.type === "error"
                    ? "bg-[#FEF2F2] border-[#DC2626]/25 text-[#DC2626]"
                    : statusMessage.type === "success"
                    ? "bg-[#FAF8FF] border-[#10B981]/25 text-[#10B981]"
                    : "bg-[#FAF8FF] border-[#E9E2FF] text-[#17143F]"
                }`}
              >
                {statusMessage.type === "error" ? (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#10B981]" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={handleCheckVerification}
                disabled={checkingStatus}
                className="w-full py-3 px-5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer border-none shadow-xs disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-4 h-4 ${checkingStatus ? "animate-spin" : ""}`}
                />
                <span>
                  {checkingStatus
                    ? "Checking status..."
                    : "I have verified my email"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleResendVerification}
                disabled={isResending || resendCooldown > 0}
                className="w-full py-2.5 px-4 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
              >
                <span>
                  {isResending
                    ? "Sending email..."
                    : resendCooldown > 0
                    ? `Resend available in ${resendCooldown}s`
                    : "Resend verification email"}
                </span>
              </button>
            </div>

            <div className="pt-3 border-t border-[#F0ECFF] flex items-center justify-between text-xs text-[#51607A]">
              <span className="inline-flex items-center gap-1 text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                <span>Provider verified</span>
              </span>
              <button
                type="button"
                onClick={async () => {
                  await signOut?.();
                  router.push("/login");
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#51607A] hover:text-[#17143F] bg-transparent border-none cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Switch account</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </AuthLayout>
  );
}

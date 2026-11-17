"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { confirmPasswordReset, verifyPasswordResetCode } from "firebase/auth";
import { auth } from "@/src/lib/firebase";
import {
  AlertCircle,
  CheckCircle2,
  Lock,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
} from "lucide-react";

export function UnifiedResetPasswordForm() {
  const searchParams = useSearchParams();
  const oobCode = searchParams.get("oobCode") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [verifyingCode, setVerifyingCode] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [codeValid, setCodeValid] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!oobCode) {
      setVerifyingCode(false);
      setCodeValid(false);
      setErrorMsg(
        "Missing or invalid password reset link. Please request a new reset email."
      );
      return;
    }

    verifyPasswordResetCode(auth, oobCode)
      .then((email) => {
        setUserEmail(email);
        setCodeValid(true);
        setVerifyingCode(false);
      })
      .catch((err) => {
        setVerifyingCode(false);
        setCodeValid(false);
        if (err.code === "auth/expired-action-code") {
          setErrorMsg(
            "This password reset link has expired. Please request a new reset link."
          );
        } else if (err.code === "auth/invalid-action-code") {
          setErrorMsg(
            "This reset link is invalid or has already been used. Please request a new one."
          );
        } else {
          setErrorMsg(
            "Unable to verify reset link. Check your network connection or request a new email."
          );
        }
      });
  }, [oobCode]);

  const getStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
    if (/\d/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  };

  const strength = getStrength(password);
  const strengthLabels = [
    "Too Short",
    "Weak",
    "Fair",
    "Strong",
    "Very Strong",
  ];
  const strengthColors = [
    "bg-[#E9E2FF]",
    "bg-[#DC2626]",
    "bg-[#F59E0B]",
    "bg-[#6941F5]",
    "bg-[#10B981]",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (password.length < 8) {
      setErrorMsg("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg(
        "Passwords do not match. Please verify both password fields."
      );
      return;
    }

    setLoading(true);
    try {
      await confirmPasswordReset(auth, oobCode, password);
      setSubmitted(true);
    } catch (err: any) {
      if (err.code === "auth/weak-password") {
        setErrorMsg(
          "Please choose a stronger password using a mix of letters, numbers, and symbols."
        );
      } else if (err.code === "auth/expired-action-code") {
        setErrorMsg("This reset link has expired. Please request a new one.");
      } else {
        setErrorMsg(err.message || "Failed to reset password. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (verifyingCode) {
    return (
      <div className="w-full bg-white rounded-[24px] border border-[#E9E2FF] shadow-sm p-8 text-center space-y-4">
        <div className="w-8 h-8 border-2 border-[#6941F5] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs font-medium text-[#51607A] m-0">
          Verifying your password reset link...
        </p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="w-full bg-white rounded-[24px] border border-[#E9E2FF] shadow-sm p-7 sm:p-9 text-center space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-[#FAF8FF] text-[#10B981] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold text-[#17143F] m-0">
            Password updated
          </h1>
          <p className="text-xs sm:text-sm text-[#51607A] m-0 leading-relaxed">
            Your Hirevix password has been updated. You can now sign in with your new credentials.
          </p>
        </div>
        <Link
          href="/login"
          className="inline-flex items-center justify-center w-full py-3 px-5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-semibold transition-colors no-underline shadow-xs"
        >
          <span>Sign in to your account</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </div>
    );
  }

  if (!codeValid) {
    return (
      <div className="w-full bg-white rounded-[24px] border border-[#E9E2FF] shadow-sm p-7 sm:p-9 text-center space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-xl sm:text-2xl font-bold text-[#17143F] m-0">
            Invalid or expired link
          </h1>
          <p className="text-xs sm:text-sm text-[#51607A] m-0 leading-relaxed">
            {errorMsg}
          </p>
        </div>
        <div className="space-y-2.5 pt-1">
          <Link
            href="/forgot-password"
            className="inline-flex items-center justify-center w-full py-3 px-5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-semibold transition-colors no-underline shadow-xs"
          >
            Request New Reset Link
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center w-full py-2.5 px-4 text-xs font-semibold text-[#51607A] hover:text-[#6941F5] no-underline"
          >
            Return to sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-[24px] border border-[#E9E2FF] shadow-sm p-7 sm:p-9 space-y-6 text-left">
      <div className="text-center space-y-2">
        <div className="w-11 h-11 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center mx-auto">
          <KeyRound className="w-5 h-5" />
        </div>
        <h1 className="text-2xl font-bold text-[#17143F] tracking-tight m-0">
          Create new password
        </h1>
        <p className="text-xs sm:text-sm text-[#51607A] m-0">
          Updating password for{" "}
          <strong className="text-[#17143F]">{userEmail}</strong>
        </p>
      </div>

      {errorMsg && (
        <div
          className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 text-xs font-medium text-[#DC2626] flex items-start gap-2.5"
          role="alert"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="new-password"
            className="block text-xs font-semibold text-[#17143F]"
          >
            New Password
          </label>
          <div className="relative">
            <input
              id="new-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              placeholder="Minimum 8 characters"
              className="w-full pl-10 pr-11 py-2.5 bg-white border border-[#E9E2FF] rounded-xl text-xs sm:text-sm text-[#17143F] placeholder:text-[#51607A]/60 focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
            />
            <Lock
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#51607A] pointer-events-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#51607A] hover:text-[#17143F] bg-transparent border-none cursor-pointer p-1"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>

          {password && (
            <div className="pt-1 space-y-1">
              <div className="flex gap-1 h-1 w-full">
                {[1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`h-full flex-1 rounded-full transition-colors ${
                      strength >= level ? strengthColors[strength] : "bg-[#F0ECFF]"
                    }`}
                  />
                ))}
              </div>
              <p className="text-[11px] text-[#51607A] m-0">
                Strength:{" "}
                <strong className="text-[#17143F]">
                  {strengthLabels[strength]}
                </strong>
              </p>
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="confirm-password"
            className="block text-xs font-semibold text-[#17143F]"
          >
            Confirm New Password
          </label>
          <input
            id="confirm-password"
            type={showPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            placeholder="Repeat new password"
            className="w-full px-3.5 py-2.5 bg-white border border-[#E9E2FF] rounded-xl text-xs sm:text-sm text-[#17143F] placeholder:text-[#51607A]/60 focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !password || !confirmPassword}
          className="w-full py-3 px-6 bg-[#6941F5] hover:bg-[#5427D9] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full text-xs sm:text-sm font-semibold transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer border-none"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <span>Reset Password</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        <div className="pt-2 border-t border-[#F0ECFF] text-center">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#51607A] hover:text-[#6941F5] transition-colors no-underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to sign in</span>
          </Link>
        </div>
      </form>
    </div>
  );
}

export default UnifiedResetPasswordForm;

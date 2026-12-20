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
  ShieldCheck,
} from "lucide-react";

export function UnifiedResetPasswordForm() {
  const searchParams = useSearchParams();
  const oobCode = searchParams.get("oobCode") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [verifyingCode, setVerifyingCode] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [codeValid, setCodeValid] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ password?: string; confirmPassword?: string }>({});

  useEffect(() => {
    if (!oobCode) {
      setVerifyingCode(false);
      setCodeValid(false);
      setErrorMsg("Missing or invalid password reset link. Please request a new recovery email.");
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
          setErrorMsg("This password reset link has expired. Please request a new recovery email.");
        } else if (err.code === "auth/invalid-action-code") {
          setErrorMsg("This reset link is invalid or has already been used. Please request a new one.");
        } else {
          setErrorMsg("Unable to verify reset link. Check your network connection or request a new recovery link.");
        }
      });
  }, [oobCode]);

  const getStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 6) score++;
    if (pwd.length >= 8) score++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
    if (/\d/.test(pwd) || /[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  };

  const strength = getStrength(password);
  const strengthLabels = ["Too Short", "Minimum", "Fair", "Good", "Strong"];
  const strengthColors = [
    "bg-[#E8DFF0]",
    "bg-[#DC2626]",
    "bg-[#F59E0B]",
    "bg-[#5F4A8B]",
    "bg-[#10B981]",
  ];

  const validate = (): boolean => {
    const errors: typeof fieldErrors = {};

    if (!password) {
      errors.password = "Please enter a new password.";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters long.";
    }

    if (!confirmPassword) {
      errors.confirmPassword = "Please confirm your new password.";
    } else if (password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!validate()) return;

    setLoading(true);
    try {
      await confirmPasswordReset(auth, oobCode, password);
      setSubmitted(true);
    } catch (err: any) {
      if (err.code === "auth/expired-action-code") {
        setErrorMsg("Your reset session has expired. Please request a new link.");
      } else if (err.code === "auth/invalid-action-code") {
        setErrorMsg("This recovery code is invalid or has already been used.");
      } else if (err.code === "auth/weak-password") {
        setErrorMsg("The selected password is too weak. Please use a stronger combination.");
      } else {
        setErrorMsg(err.message || "Failed to reset password. Please retry.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-[#FFFFFF] rounded-[24px] border border-[#E6E1EC] shadow-xs p-6 sm:p-8 space-y-6 text-left">
      {/* ── HEADER ── */}
      <div className="space-y-1.5 text-center sm:text-left">
        <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#28252D] m-0 font-satoshi">
          {submitted ? "Password Updated." : "Set New Password."}
        </h2>
        <p className="text-xs sm:text-sm text-[#575163] m-0 leading-relaxed font-sans">
          {submitted
            ? "Your account password has been successfully reset."
            : userEmail
            ? `Updating credentials for ${userEmail}`
            : "Choose a strong password to secure your Hirevix. account."}
        </p>
      </div>

      {/* ── LOADING TOKEN STATE ── */}
      {verifyingCode && (
        <div className="py-8 flex flex-col items-center justify-center gap-3 text-center">
          <div className="w-6 h-6 rounded-full border-2 border-[#E6E1EC] border-t-[#5F4A8B] animate-spin" />
          <p className="text-xs text-[#575163] m-0">Verifying secure recovery token...</p>
        </div>
      )}

      {/* ── ERROR STATE (EXPIRED / INVALID LINK) ── */}
      {!verifyingCode && !codeValid && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-[#DC2626] text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="min-w-0 leading-relaxed font-medium">
              {errorMsg || "Invalid recovery link."}
            </div>
          </div>

          <div className="space-y-2.5">
            <Link
              href="/forgot-password"
              className="w-full py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 no-underline shadow-sm"
            >
              <span>Request New Recovery Link</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="w-full py-2.5 px-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 no-underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>
      )}

      {/* ── SUCCESS STATE ── */}
      {submitted && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[#10B981] flex items-center justify-center shrink-0 shadow-2xs">
              <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#28252D]">
                Security Credentials Synchronized
              </div>
              <p className="text-[11px] text-[#575163] m-0">
                You can now sign in using your new password.
              </p>
            </div>
          </div>

          <Link
            href="/login"
            className="w-full py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 no-underline shadow-sm"
          >
            <span>Proceed to Sign In</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* ── FORM STATE (CODE VALID & NOT SUBMITTED) ── */}
      {!verifyingCode && codeValid && !submitted && (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-[#DC2626] text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* New Password */}
          <div className="space-y-1">
            <label
              htmlFor="reset-password"
              className="block text-xs font-semibold text-[#28252D]"
            >
              New Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#575163]">
                <Lock className="w-4 h-4 text-[#7E778B]" />
              </div>
              <input
                id="reset-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }}
                placeholder="••••••••••••"
                disabled={loading}
                className={`w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#FFFFFF] border ${
                  fieldErrors.password
                    ? "border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]"
                    : "border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-[#5F4A8B]/20"
                } text-xs sm:text-sm text-[#28252D] placeholder:text-[#7E778B] transition-all outline-hidden focus:ring-3`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#7E778B] hover:text-[#28252D] transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Password Strength Meter */}
            {password && (
              <div className="pt-1.5 space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#575163]">Strength</span>
                  <span className="font-semibold text-[#28252D]">{strengthLabels[strength]}</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 h-1">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`h-full rounded-full transition-all duration-300 ${
                        strength >= step ? strengthColors[strength] : "bg-[#E8DFF0]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {fieldErrors.password && (
              <p className="text-[11px] text-[#DC2626] m-0">{fieldErrors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1">
            <label
              htmlFor="reset-confirm-password"
              className="block text-xs font-semibold text-[#28252D]"
            >
              Confirm New Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#575163]">
                <Lock className="w-4 h-4 text-[#7E778B]" />
              </div>
              <input
                id="reset-confirm-password"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (fieldErrors.confirmPassword) setFieldErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                }}
                placeholder="••••••••••••"
                disabled={loading}
                className={`w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#FFFFFF] border ${
                  fieldErrors.confirmPassword
                    ? "border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]"
                    : "border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-[#5F4A8B]/20"
                } text-xs sm:text-sm text-[#28252D] placeholder:text-[#7E778B] transition-all outline-hidden focus:ring-3`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#7E778B] hover:text-[#28252D] transition-colors"
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {fieldErrors.confirmPassword && (
              <p className="text-[11px] text-[#DC2626] m-0">{fieldErrors.confirmPassword}</p>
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
                <span>Updating Password...</span>
              </>
            ) : (
              <>
                <span>Save New Password</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}

      {/* ── SECURITY GUARANTEE FOOTER ── */}
      <div className="pt-3 border-t border-[#E8DFF0] flex items-center justify-center gap-2 text-[11px] text-[#7E778B]">
        <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
        <span>End-to-end encrypted password transmission</span>
      </div>
    </div>
  );
}

export default UnifiedResetPasswordForm;

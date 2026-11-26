"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  RotateCw,
  CheckCircle2,
  Building2,
  Server,
  ExternalLink,
} from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { adminService } from "@/src/lib/services/adminService";
import toast from "react-hot-toast";

export default function AdminLoginPage() {
  const router = useRouter();

  // Step 1 = Credentials, Step 2 = Mandatory 2FA OTP
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberSession, setRememberSession] = useState(true);

  // 2FA state
  const [tempToken, setTempToken] = useState("");
  const [devCodeHint, setDevCodeHint] = useState<string | null>(null);
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // UI state
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [lockoutMinutes, setLockoutMinutes] = useState<number | null>(null);
  const [success, setSuccess] = useState(false);

  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === 1 && emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, [step]);

  // Handle OTP digit input auto-advance
  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      // Handle paste
      const pastedDigits = value.replace(/\D/g, "").slice(0, 6).split("");
      if (pastedDigits.length > 0) {
        const nextDigits = [...otpDigits];
        pastedDigits.forEach((digit, i) => {
          if (index + i < 6) nextDigits[index + i] = digit;
        });
        setOtpDigits(nextDigits);
        const nextFocus = Math.min(5, index + pastedDigits.length);
        otpInputRefs.current[nextFocus]?.focus();
      }
      return;
    }

    const digit = value.replace(/\D/g, "");
    const nextDigits = [...otpDigits];
    nextDigits[index] = digit;
    setOtpDigits(nextDigits);

    if (digit && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  // ── STEP 1: VERIFY CREDENTIALS & GENERATE 2FA CHALLENGE ──
  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setLockoutMinutes(null);

    if (!email.trim() || !password) {
      setErrorMessage("Administrator email and master password are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await adminService.loginStep1(email.trim(), password);

      // Direct access token (if 2FA is bypassed by configuration)
      if (res.access_token) {
        setSuccess(true);
        toast.success("Administrator session authorized.");
        const redirectPath = res.redirect_url || (res.role === "FINANCE_ADMIN" || res.admin?.role === "FINANCE_ADMIN" ? "/admin/finance/overview" : "/admin/overview");
        setTimeout(() => {
          router.push(redirectPath);
        }, 400);
        return;
      }

      // If dev hint is auto-available in local development
      if (res.temp_token && res.dev_code_hint && process.env.NODE_ENV === "development") {
        setTempToken(res.temp_token);
        setDevCodeHint(res.dev_code_hint);
        setStep(2);
        toast.success("Credentials verified. 2FA challenge generated.");
        return;
      }

      setTempToken(res.temp_token);
      if (res.dev_code_hint) {
        setDevCodeHint(res.dev_code_hint);
      }
      setStep(2);
      toast.success("Credentials verified. Enter your 6-digit verification code.");
    } catch (err: any) {
      const msg = err.message || "Invalid administrator credentials.";
      setErrorMessage(msg);
      if (msg.includes("Account locked") || msg.includes("Too many attempts")) {
        setLockoutMinutes(15);
      }
    } finally {
      setLoading(false);
    }
  };

  // ── STEP 2: VERIFY 2FA CODE & ISSUE ADMIN SESSION ──
  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const code = otpDigits.join("");
    if (code.length < 6) {
      setErrorMessage("Please enter all 6 digits of the verification code.");
      return;
    }

    setLoading(true);
    try {
      const authRes = await adminService.verify2FA(email.trim(), code, tempToken);
      setSuccess(true);
      toast.success("Security token authorized. Opening console...");
      const redirectPath = authRes?.redirect_url || (authRes?.role === "FINANCE_ADMIN" || authRes?.admin?.role === "FINANCE_ADMIN" ? "/admin/finance/overview" : "/admin/overview");
      setTimeout(() => {
        router.push(redirectPath);
      }, 400);
    } catch (err: any) {
      setErrorMessage(err.message || "Invalid or expired verification code.");
    } finally {
      setLoading(false);
    }
  };

  const handleBackToStep1 = () => {
    setStep(1);
    setPassword("");
    setOtpDigits(["", "", "", "", "", ""]);
    setErrorMessage("");
    setDevCodeHint(null);
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF8FF] text-[#17143F] flex flex-col justify-between font-sans selection:bg-[#6941F5]/15 selection:text-[#5427D9]">
      {/* ── TOP UTILITY CONSOLE BAR ── */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <HirevixLogo size="sm" showText={true} showBadge={false} href="/" isDark={false} />
          <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F0ECFF] text-[#5427D9] border border-[#E9E2FF] text-[11px] font-semibold tracking-wide uppercase">
            <Lock className="w-3 h-3 text-[#6941F5]" />
            Operations Console
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E2FF] shadow-xs text-xs font-medium text-[#51607A]">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Audit Gateway Online</span>
          </div>

          <Link
            href="/resume/analyze"
            className="text-xs font-medium text-[#51607A] hover:text-[#17143F] transition-colors no-underline inline-flex items-center gap-1"
          >
            <span>Candidate Workspace</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </header>

      {/* ── MAIN AUTHENTICATION CONTAINER ── */}
      <main className="w-full max-w-md mx-auto px-6 py-8 flex flex-col items-center">
        <div className="w-full bg-white border border-[#E9E2FF] rounded-2xl p-8 sm:p-10 shadow-sm relative overflow-hidden">
          {/* Subtle Top Accent Strip */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#6941F5]" />

          {/* Header Title */}
          <div className="mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#F0ECFF] border border-[#E9E2FF] flex items-center justify-center text-[#6941F5] mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#17143F] tracking-tight m-0">
              {step === 1 ? "Administrator Login" : "Two-Factor Verification"}
            </h1>
            <p className="text-xs sm:text-sm text-[#51607A] m-0 mt-1.5 leading-relaxed">
              {step === 1
                ? "Enter your verified operator credentials to access the Hyrevix management console."
                : `Enter the 6-digit security code issued to ${email}`}
            </p>
          </div>

          {/* Error Alert */}
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5 leading-relaxed"
            >
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold m-0">{errorMessage}</p>
                {lockoutMinutes && (
                  <p className="m-0 mt-1 text-[11px] text-rose-600">
                    Security protocol: consecutive failed attempts lock the account for 15 minutes.
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {/* ── STEP 1: CREDENTIALS FORM ── */}
          {step === 1 && (
            <form onSubmit={handleStep1Submit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#17143F] mb-1.5">
                  Operator Email
                </label>
                <input
                  ref={emailInputRef}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@hyrevix.com"
                  autoComplete="username"
                  required
                  disabled={loading}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F] text-sm placeholder:text-[#51607A]/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5] focus:border-transparent transition-all"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-[#17143F]">
                    Master Password
                  </label>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    autoComplete="current-password"
                    required
                    disabled={loading}
                    className="w-full h-11 pl-3.5 pr-11 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F] text-sm placeholder:text-[#51607A]/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5] focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#51607A] hover:text-[#17143F] transition-colors p-1"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberSession}
                    onChange={(e) => setRememberSession(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#6941F5] border-[#E9E2FF]"
                  />
                  <span className="text-xs text-[#51607A]">Remember session</span>
                </label>
                <span className="text-[11px] text-[#51607A]">15-min auto-refresh</span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 mt-2 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <RotateCw className="w-4 h-4 animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Continue to 2FA</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* ── STEP 2: 2FA OTP FORM ── */}
          {step === 2 && (
            <form onSubmit={handleStep2Submit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-[#17143F] mb-2 text-center">
                  6-Digit Verification Code
                </label>

                {/* 6 Digit Inputs */}
                <div className="flex items-center justify-center gap-2">
                  {otpDigits.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        otpInputRefs.current[index] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      autoFocus={index === 0}
                      disabled={loading}
                      className="w-11 h-12 text-center text-lg font-bold rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5] focus:border-transparent transition-all font-mono"
                    />
                  ))}
                </div>

                {devCodeHint && (
                  <div className="mt-3 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-center">
                    <p className="text-[11px] text-emerald-800 m-0">
                      <span className="font-semibold">Dev 2FA Code:</span>{" "}
                      <code className="font-mono font-bold bg-white px-1.5 py-0.5 rounded border border-emerald-300">
                        {devCodeHint}
                      </code>
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <RotateCw className="w-4 h-4 animate-spin" />
                      <span>Authorizing Session...</span>
                    </>
                  ) : (
                    <>
                      <span>Authorize Administrator Session</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleBackToStep1}
                  disabled={loading}
                  className="w-full h-9 rounded-lg text-xs font-semibold text-[#51607A] hover:text-[#17143F] flex items-center justify-center gap-1.5 transition-colors cursor-pointer bg-transparent border-none"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Credentials</span>
                </button>
              </div>
            </form>
          )}

          {/* Security Notice Footer */}
          <div className="mt-6 pt-5 border-t border-[#E9E2FF] text-center">
            <p className="text-[11px] text-[#51607A] m-0 leading-relaxed">
              Protected by Hyrevix Enterprise RBAC. Every administrative action, IP address, and
              resource inspection is recorded in immutable audit logs.
            </p>
          </div>
        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer className="w-full max-w-6xl mx-auto px-6 py-6 text-center text-xs text-[#51607A]">
        Hyrevix Platform Operations · High-Assurance Administrative Console · Confidential
      </footer>
    </div>
  );
}

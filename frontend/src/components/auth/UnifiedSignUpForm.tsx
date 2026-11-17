"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sendEmailVerification } from "firebase/auth";
import { auth } from "@/src/lib/firebase";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { validateRedirectUrl } from "@/src/lib/auth/redirectHelper";
import {
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Mail,
  Lock,
  User,
} from "lucide-react";

export function UnifiedSignUpForm() {
  const router = useRouter();
  const {
    signUpWithEmail,
    signInWithGoogle,
    authError,
    clearError,
  } = useFirebaseAuth();

  const [step, setStep] = useState<"initial" | "details">("initial");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(true);

  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<"google" | null>(null);
  const [localError, setLocalError] = useState("");
  const [success, setSuccess] = useState(false);

  const emailInputRef = useRef<HTMLInputElement>(null);
  const firstNameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      emailInputRef.current?.focus();
    }, 250);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (step === "details") {
      const timer = setTimeout(() => {
        firstNameRef.current?.focus();
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const getPasswordStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 6) score++;
    if (pwd.length >= 8) score++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
    if (/\d/.test(pwd) || /[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  };

  const strength = getPasswordStrength(password);
  const strengthLabels = ["Too Short", "Minimum", "Fair", "Good", "Strong"];
  const strengthColors = [
    "bg-[#E9E2FF]",
    "bg-[#DC2626]",
    "bg-[#F59E0B]",
    "bg-[#6941F5]",
    "bg-[#10B981]",
  ];

  const getRequestedRedirect = (): string | null => {
    if (typeof window === "undefined") return null;
    const params = new URLSearchParams(window.location.search);
    return validateRedirectUrl(params.get("redirect") || params.get("from"));
  };

  const handleContinueWithEmail = (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError("");

    if (!email.trim()) {
      setLocalError("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setLocalError("Please enter a valid email address.");
      return;
    }
    setStep("details");
  };

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError("");

    if (!firstName.trim()) {
      setLocalError("First name is required.");
      return;
    }
    if (!password || password.length < 6) {
      setLocalError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setLocalError("Passwords do not match.");
      return;
    }
    if (!acceptTerms) {
      setLocalError("Please accept the Terms of Service and Privacy Policy.");
      return;
    }

    setLoading(true);
    try {
      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
      await signUpWithEmail(email.trim(), password, fullName);

      if (auth.currentUser) {
        if (!auth.currentUser.emailVerified) {
          try {
            await sendEmailVerification(auth.currentUser);
          } catch {
            // Non-blocking: user can also resend from /verify
          }
        }
        setSuccess(true);
        const requested = getRequestedRedirect();
        const dest = auth.currentUser.emailVerified
          ? requested || "/career-onboarding"
          : "/verify";
        setTimeout(() => {
          router.push(dest);
        }, 450);
      }
    } catch {
      if (!authError) {
        setLocalError("Unable to create account. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    clearError();
    setLocalError("");
    setOauthLoading("google");
    try {
      await signInWithGoogle();
      if (auth.currentUser) {
        setSuccess(true);
        const dest = getRequestedRedirect() || "/career-onboarding";
        setTimeout(() => {
          router.push(dest);
        }, 450);
      }
    } catch {
      // Handled in FirebaseAuthContext
    } finally {
      setOauthLoading(null);
    }
  };

  const activeError = localError || authError;
  const sanitizedError = activeError
    ? activeError.includes("email-already-in-use")
      ? "An account with this email already exists. Please sign in instead."
      : activeError.includes("weak-password")
      ? "Password is too weak. Please use at least 6 characters."
      : activeError
    : null;

  return (
    <div className="w-full bg-white rounded-[24px] border border-[#E9E2FF] shadow-sm p-7 sm:p-9 text-left">
      {step === "initial" ? (
        <div className="space-y-6">
          {/* Header */}
          <div className="text-center space-y-1.5">
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#17143F] m-0 leading-tight">
              Create your free account
            </h1>
            <p className="text-xs sm:text-sm text-[#51607A] m-0">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-[#6941F5] font-semibold hover:underline no-underline"
              >
                Sign in
              </Link>
            </p>
          </div>

          {/* Google Sign Up */}
          <button
            type="button"
            onClick={handleGoogleAuth}
            disabled={Boolean(oauthLoading) || success}
            className="w-full py-2.5 px-4 rounded-xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/50 hover:bg-[#FAF8FF] text-[#17143F] text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 shadow-2xs"
          >
            {oauthLoading === "google" ? (
              <div className="w-4 h-4 rounded-full border-2 border-[#E9E2FF] border-t-[#6941F5] animate-spin" />
            ) : (
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#6941F5"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#10B981"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#F59E0B"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#DC2626"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
            )}
            <span>
              {oauthLoading === "google"
                ? "Connecting to Google..."
                : "Continue with Google"}
            </span>
          </button>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-[#F0ECFF] w-full" />
            <span className="bg-white px-3 text-[11px] font-medium text-[#51607A] relative whitespace-nowrap">
              or register with email
            </span>
          </div>

          {/* Step 1 Email Input */}
          <form onSubmit={handleContinueWithEmail} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label
                htmlFor="signup-email"
                className="text-xs font-semibold text-[#17143F] block"
              >
                Email address
              </label>
              <div className="relative">
                <input
                  ref={emailInputRef}
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E9E2FF] bg-white text-xs sm:text-sm text-[#17143F] placeholder:text-[#51607A]/60 focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
                />
                <Mail
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#51607A] pointer-events-none"
                />
              </div>
            </div>

            {sanitizedError && (
              <div
                className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 text-xs font-medium text-[#DC2626] flex items-start gap-2.5"
                role="alert"
              >
                <AlertCircle size={15} className="shrink-0 mt-0.5" />
                <span>{sanitizedError}</span>
              </div>
            )}

            {success && (
              <div className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#10B981]/25 text-xs font-semibold text-[#10B981] flex items-center gap-2.5">
                <CheckCircle2 size={15} className="shrink-0" />
                <span>Account created! Opening your setup...</span>
              </div>
            )}

            <button
              type="submit"
              disabled={success}
              className="w-full py-3 px-4 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer border-none shadow-xs disabled:opacity-50"
            >
              <span>Continue</span>
              <ArrowRight size={15} />
            </button>
          </form>

          <p className="text-[11px] text-[#51607A] text-center leading-relaxed m-0">
            By signing up, you agree to our{" "}
            <Link
              href="/terms"
              className="text-[#6941F5] hover:underline no-underline font-medium"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-[#6941F5] hover:underline no-underline font-medium"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Back */}
          <button
            type="button"
            onClick={() => {
              setStep("initial");
              setLocalError("");
              clearError();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#51607A] hover:text-[#6941F5] transition-colors cursor-pointer bg-transparent border-none p-0"
          >
            <ArrowLeft size={14} />
            <span>Change email</span>
          </button>

          {/* Header */}
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-[#17143F] m-0">
              Complete your account
            </h1>
            <p className="text-xs text-[#51607A] m-0">
              Creating account for{" "}
              <strong className="text-[#17143F]">{email}</strong>
            </p>
          </div>

          <form onSubmit={handleCreateAccount} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#17143F] block">
                  First name <span className="text-[#DC2626]">*</span>
                </label>
                <div className="relative">
                  <input
                    ref={firstNameRef}
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    autoComplete="given-name"
                    required
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E9E2FF] bg-white text-xs sm:text-sm text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
                  />
                  <User
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#51607A] pointer-events-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#17143F] block">
                  Last name
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  autoComplete="family-name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E2FF] bg-white text-xs sm:text-sm text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#17143F] block">
                Create password <span className="text-[#DC2626]">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  autoComplete="new-password"
                  required
                  disabled={loading}
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-[#E9E2FF] bg-white text-xs sm:text-sm text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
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
                <div className="space-y-1 pt-0.5">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((idx) => (
                      <div
                        key={idx}
                        className={`h-1 flex-1 rounded-full ${
                          strength >= idx ? strengthColors[strength] : "bg-[#F0ECFF]"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#51607A] block">
                    Password strength:{" "}
                    <strong className="text-[#17143F]">
                      {strengthLabels[strength]}
                    </strong>
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#17143F] block">
                Confirm password <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                autoComplete="new-password"
                required
                disabled={loading}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E2FF] bg-white text-xs sm:text-sm text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
              />
            </div>

            <label className="flex items-start gap-2 text-xs text-[#51607A] cursor-pointer">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="w-3.5 h-3.5 accent-[#6941F5] mt-0.5 cursor-pointer shrink-0"
              />
              <span>
                I accept Hirevix&apos;s{" "}
                <Link
                  href="/terms"
                  className="text-[#6941F5] font-medium hover:underline no-underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-[#6941F5] font-medium hover:underline no-underline"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            {sanitizedError && (
              <div
                className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 text-xs font-medium text-[#DC2626] flex items-start gap-2.5"
                role="alert"
              >
                <AlertCircle size={15} className="shrink-0 mt-0.5" />
                <span>{sanitizedError}</span>
              </div>
            )}

            {success && (
              <div className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#10B981]/25 text-xs font-semibold text-[#10B981] flex items-center gap-2.5">
                <CheckCircle2 size={15} className="shrink-0" />
                <span>Account created! Redirecting to verification...</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || success}
              className="w-full py-3 px-4 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer border-none shadow-xs disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <span>Create account</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default UnifiedSignUpForm;

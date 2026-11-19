"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import {
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  Lock,
  User as UserIcon,
} from "lucide-react";

export function UnifiedSignUpForm() {
  const router = useRouter();
  const {
    signUpWithEmail,
    signInWithGoogle,
    authError,
    clearError,
  } = useFirebaseAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(true);

  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<"google" | null>(null);
  const [localError, setLocalError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    terms?: string;
  }>({});

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 200);
    return () => clearTimeout(timer);
  }, []);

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

  const validate = (): boolean => {
    const errors: typeof fieldErrors = {};
    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (!cleanName) {
      errors.name = "Please enter your full name.";
    }

    if (!cleanEmail) {
      errors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      errors.email = "Please enter a valid email address format.";
    }

    if (!password) {
      errors.password = "Please enter a password.";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    if (!confirmPassword) {
      errors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    if (!acceptTerms) {
      errors.terms = "You must agree to the Terms of Service and Privacy Policy.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleGoogleSignUp = async () => {
    clearError();
    setLocalError("");
    setFieldErrors({});
    setOauthLoading("google");

    try {
      await signInWithGoogle();
    } catch (err: any) {
      const code = err?.code || "";
      if (code === "auth/popup-closed-by-user") {
        setLocalError("Google sign-in popup was closed before completing.");
      } else if (code === "auth/popup-blocked") {
        setLocalError("Popup was blocked by your browser. Please allow popups for Hirevix.");
      } else {
        setLocalError(err?.message || "Google sign-up could not be completed. Please retry.");
      }
    } finally {
      setOauthLoading(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError("");

    if (!validate()) return;

    setLoading(true);
    try {
      await signUpWithEmail(email.trim(), password, name.trim());
    } catch (err: any) {
      setLocalError(err?.message || "Unable to complete registration. Please check and retry.");
    } finally {
      setLoading(false);
    }
  };

  const activeError = localError || authError;

  return (
    <div className="w-full bg-white rounded-[24px] border border-[#E9E2FF] shadow-xs p-6 sm:p-8 space-y-5 text-left">
      {/* ── HEADER ── */}
      <div className="space-y-1.5 text-center sm:text-left">
        <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#17143F] m-0 font-satoshi">
          Create Your Future with Hirevix.
        </h2>
        <p className="text-xs sm:text-sm text-[#51607A] m-0 leading-relaxed font-sans">
          Start building your career with a connected set of intelligent tools.
        </p>
      </div>

      {/* ── ERROR NOTIFICATION BANNER ── */}
      {activeError && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-[#DC2626] text-xs flex items-start gap-2.5 animate-in fade-in duration-200"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="min-w-0 leading-relaxed">
            <span className="font-semibold">Registration failed: </span>
            {activeError}
          </div>
        </div>
      )}

      {/* ── PRIMARY GOOGLE OAUTH CTA ── */}
      <div>
        <button
          type="button"
          onClick={handleGoogleSignUp}
          disabled={loading || Boolean(oauthLoading)}
          className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#FAF8FF] border border-[#E9E2FF] hover:border-[#6941F5]/40 text-[#17143F] text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-2xs group focus:outline-hidden focus:ring-2 focus:ring-[#6941F5]/30"
          aria-label="Continue with Google"
        >
          {oauthLoading === "google" ? (
            <div className="w-4 h-4 rounded-full border-2 border-[#E9E2FF] border-t-[#6941F5] animate-spin" />
          ) : (
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
          )}
          <span>
            {oauthLoading === "google" ? "Connecting to Google..." : "Continue with Google"}
          </span>
        </button>
      </div>

      {/* ── SUBTLE DIVIDER ── */}
      <div className="relative flex items-center justify-center my-3">
        <div className="border-t border-[#F0ECFF] w-full" />
        <span className="bg-white px-3 text-[10px] sm:text-[11px] font-bold text-[#8E9CB2] tracking-wider uppercase shrink-0 font-mono">
          OR CREATE ACCOUNT WITH EMAIL
        </span>
        <div className="border-t border-[#F0ECFF] w-full" />
      </div>

      {/* ── REGISTRATION FORM ── */}
      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        {/* Full Name */}
        <div className="space-y-1">
          <label
            htmlFor="register-name"
            className="block text-xs font-semibold text-[#17143F]"
          >
            Full Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#51607A]">
              <UserIcon className="w-4 h-4 text-[#8E9CB2]" />
            </div>
            <input
              ref={nameInputRef}
              id="register-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Alex Rivera"
              disabled={loading || Boolean(oauthLoading)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border ${
                fieldErrors.name
                  ? "border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]"
                  : "border-[#E9E2FF] focus:border-[#6941F5] focus:ring-[#6941F5]/20"
              } text-xs sm:text-sm text-[#17143F] placeholder:text-[#8E9CB2] transition-all outline-hidden focus:ring-3`}
            />
          </div>
          {fieldErrors.name && (
            <p className="text-[11px] text-[#DC2626] m-0">{fieldErrors.name}</p>
          )}
        </div>

        {/* Email Address */}
        <div className="space-y-1">
          <label
            htmlFor="register-email"
            className="block text-xs font-semibold text-[#17143F]"
          >
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#51607A]">
              <Mail className="w-4 h-4 text-[#8E9CB2]" />
            </div>
            <input
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="alex.rivera@example.com"
              disabled={loading || Boolean(oauthLoading)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border ${
                fieldErrors.email
                  ? "border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]"
                  : "border-[#E9E2FF] focus:border-[#6941F5] focus:ring-[#6941F5]/20"
              } text-xs sm:text-sm text-[#17143F] placeholder:text-[#8E9CB2] transition-all outline-hidden focus:ring-3`}
            />
          </div>
          {fieldErrors.email && (
            <p className="text-[11px] text-[#DC2626] m-0">{fieldErrors.email}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-1">
          <label
            htmlFor="register-password"
            className="block text-xs font-semibold text-[#17143F]"
          >
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#51607A]">
              <Lock className="w-4 h-4 text-[#8E9CB2]" />
            </div>
            <input
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
              }}
              placeholder="••••••••••••"
              disabled={loading || Boolean(oauthLoading)}
              className={`w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border ${
                fieldErrors.password
                  ? "border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]"
                  : "border-[#E9E2FF] focus:border-[#6941F5] focus:ring-[#6941F5]/20"
              } text-xs sm:text-sm text-[#17143F] placeholder:text-[#8E9CB2] transition-all outline-hidden focus:ring-3`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#8E9CB2] hover:text-[#17143F] transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Real-Time Password Strength Meter */}
          {password && (
            <div className="pt-1.5 space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#51607A]">Strength</span>
                <span className="font-semibold text-[#17143F]">{strengthLabels[strength]}</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 h-1">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-full rounded-full transition-all duration-300 ${
                      strength >= step ? strengthColors[strength] : "bg-[#F0ECFF]"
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
            htmlFor="register-confirm-password"
            className="block text-xs font-semibold text-[#17143F]"
          >
            Confirm Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#51607A]">
              <Lock className="w-4 h-4 text-[#8E9CB2]" />
            </div>
            <input
              id="register-confirm-password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (fieldErrors.confirmPassword) setFieldErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }}
              placeholder="••••••••••••"
              disabled={loading || Boolean(oauthLoading)}
              className={`w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border ${
                fieldErrors.confirmPassword
                  ? "border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]"
                  : "border-[#E9E2FF] focus:border-[#6941F5] focus:ring-[#6941F5]/20"
              } text-xs sm:text-sm text-[#17143F] placeholder:text-[#8E9CB2] transition-all outline-hidden focus:ring-3`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#8E9CB2] hover:text-[#17143F] transition-colors"
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {fieldErrors.confirmPassword && (
            <p className="text-[11px] text-[#DC2626] m-0">{fieldErrors.confirmPassword}</p>
          )}
        </div>

        {/* Terms of Service Checkbox */}
        <div className="pt-1">
          <div className="flex items-start gap-2">
            <input
              id="register-terms"
              name="terms"
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => {
                setAcceptTerms(e.target.checked);
                if (fieldErrors.terms) setFieldErrors((prev) => ({ ...prev, terms: undefined }));
              }}
              className="w-4 h-4 mt-0.5 rounded-md border-[#E9E2FF] text-[#6941F5] focus:ring-[#6941F5]/30 cursor-pointer accent-[#6941F5]"
            />
            <label htmlFor="register-terms" className="text-[11px] text-[#51607A] leading-relaxed cursor-pointer select-none">
              I agree to the{" "}
              <Link href="/terms" target="_blank" className="font-semibold text-[#6941F5] hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" target="_blank" className="font-semibold text-[#6941F5] hover:underline">
                Privacy Policy
              </Link>.
            </label>
          </div>
          {fieldErrors.terms && (
            <p className="text-[11px] text-[#DC2626] m-0 mt-1">{fieldErrors.terms}</p>
          )}
        </div>

        {/* Submit CTA */}
        <button
          type="submit"
          disabled={loading || Boolean(oauthLoading)}
          className="w-full py-2.5 px-4 rounded-xl bg-[#6941F5] hover:bg-[#5B34E6] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md focus:outline-hidden focus:ring-3 focus:ring-[#6941F5]/30"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              <span>Creating Account...</span>
            </>
          ) : (
            <>
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* ── FOOTER: LOGIN LINK ── */}
      <div className="pt-2 text-center text-xs text-[#51607A]">
        <p className="m-0">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#6941F5] hover:text-[#5B34E6] transition-colors no-underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default UnifiedSignUpForm;

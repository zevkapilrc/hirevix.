"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import {
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
} from "firebase/auth";
import { auth } from "@/src/lib/firebase";
import {
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Lock,
  Mail,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";

const KNOWN_ADMIN_EMAILS = [
  "admin@hyrevix.com",
  "finance@hyrevix.com",
  "zevkapilrc@gmail.com",
];

export function UnifiedLoginForm() {
  const router = useRouter();
  const {
    signInWithEmail,
    signInWithGoogle,
    authError,
    clearError,
  } = useFirebaseAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<"google" | null>(null);
  const [localError, setLocalError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      emailInputRef.current?.focus();
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  // Check if entered email is an admin
  const isAdminEmail = email.trim() && KNOWN_ADMIN_EMAILS.includes(email.trim().toLowerCase());

  const validate = (): boolean => {
    const errors: { email?: string; password?: string } = {};
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      errors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      errors.email = "Please enter a valid email address format.";
    }

    if (!password) {
      errors.password = "Please enter your password.";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleGoogleSignIn = async () => {
    clearError();
    setLocalError("");
    setFieldErrors({});
    setOauthLoading("google");

    try {
      if (rememberMe) {
        await setPersistence(auth, browserLocalPersistence).catch(() => {});
      } else {
        await setPersistence(auth, browserSessionPersistence).catch(() => {});
      }
      await signInWithGoogle();
    } catch (err: any) {
      const code = err?.code || "";
      if (code === "auth/popup-closed-by-user") {
        setLocalError("Google sign-in popup was closed before completing.");
      } else if (code === "auth/popup-blocked") {
        setLocalError("Popup was blocked by your browser. Please allow popups for Hyrevix.");
      } else {
        setLocalError(err?.message || "Google sign-in could not be completed. Please retry.");
      }
    } finally {
      setOauthLoading(null);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError("");

    if (!validate()) return;

    setLoading(true);
    try {
      if (rememberMe) {
        await setPersistence(auth, browserLocalPersistence).catch(() => {});
      } else {
        await setPersistence(auth, browserSessionPersistence).catch(() => {});
      }
      await signInWithEmail(email.trim(), password);
    } catch (err: any) {
      setLocalError(err?.message || "Unable to sign in. Please verify your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const activeError = localError || authError;

  return (
    <div className="w-full bg-white rounded-[24px] border border-[#E9E2FF] shadow-xs p-6 sm:p-8 space-y-6 text-left">
      {/* ── HEADER ── */}
      <div className="space-y-1.5 text-center sm:text-left">
        <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#17143F] m-0 font-satoshi">
          Welcome back
        </h2>
        <p className="text-xs sm:text-sm text-[#51607A] m-0 leading-relaxed font-sans">
          Sign in to continue your career journey.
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
            <span className="font-semibold">Sign in failed: </span>
            {activeError}
          </div>
        </div>
      )}

      {/* ── ADMIN DETECTION BANNER ── */}
      {isAdminEmail && (
        <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] text-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldAlert className="w-4 h-4 shrink-0 text-[#6941F5]" />
            <span className="truncate">This email is registered for administrative access.</span>
          </div>
          <Link
            href="/admin/login"
            className="text-[11px] font-bold text-[#6941F5] hover:underline shrink-0"
          >
            Admin Login →
          </Link>
        </div>
      )}

      {/* ── PRIMARY GOOGLE OAUTH CTA ── */}
      <div>
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading || Boolean(oauthLoading)}
          className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#FAF8FF] border border-[#E9E2FF] hover:border-[#6941F5]/40 text-[#17143F] text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-2xs group focus:outline-hidden focus:ring-2 focus:ring-[#6941F5]/30"
          aria-label="Continue with Google"
        >
          {oauthLoading === "google" ? (
            <div className="w-4 h-4 rounded-full border-2 border-[#E9E2FF] border-t-[#6941F5] animate-spin" />
          ) : (
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              {/* Official Google Brand Colors */}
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
      <div className="relative flex items-center justify-center my-4">
        <div className="border-t border-[#F0ECFF] w-full" />
        <span className="bg-white px-3 text-[10px] sm:text-[11px] font-bold text-[#8E9CB2] tracking-wider uppercase shrink-0 font-mono">
          OR CONTINUE WITH EMAIL
        </span>
        <div className="border-t border-[#F0ECFF] w-full" />
      </div>

      {/* ── EMAIL & PASSWORD FORM ── */}
      <form onSubmit={handleEmailSignIn} className="space-y-4" noValidate>
        {/* Email Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="login-email"
            className="block text-xs font-semibold text-[#17143F]"
          >
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#51607A]">
              <Mail className="w-4 h-4 text-[#8E9CB2]" />
            </div>
            <input
              ref={emailInputRef}
              id="login-email"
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

        {/* Password Field */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-[#17143F]"
            >
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-[#6941F5] hover:text-[#5B34E6] transition-colors no-underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#51607A]">
              <Lock className="w-4 h-4 text-[#8E9CB2]" />
            </div>
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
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
          {fieldErrors.password && (
            <p className="text-[11px] text-[#DC2626] m-0">{fieldErrors.password}</p>
          )}
        </div>

        {/* Remember Me Checkbox */}
        <div className="flex items-center gap-2 pt-1">
          <input
            id="remember-me"
            name="remember-me"
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-4 h-4 rounded-md border-[#E9E2FF] text-[#6941F5] focus:ring-[#6941F5]/30 cursor-pointer accent-[#6941F5]"
          />
          <label htmlFor="remember-me" className="text-xs text-[#51607A] cursor-pointer select-none">
            Remember me on this browser
          </label>
        </div>

        {/* Submit Primary CTA */}
        <button
          type="submit"
          disabled={loading || Boolean(oauthLoading)}
          className="w-full py-2.5 px-4 rounded-xl bg-[#6941F5] hover:bg-[#5B34E6] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md focus:outline-hidden focus:ring-3 focus:ring-[#6941F5]/30"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              <span>Signing In...</span>
            </>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* ── FOOTER: REGISTRATION LINK ── */}
      <div className="pt-2 text-center text-xs text-[#51607A] space-y-3">
        <p className="m-0">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-semibold text-[#6941F5] hover:text-[#5B34E6] transition-colors no-underline"
          >
            Create an account.
          </Link>
        </p>

        {/* Additional Workspace Separation Links */}
        <div className="pt-2 border-t border-[#F0ECFF] flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#8E9CB2]">
          <Link
            href="/enterprise"
            className="hover:text-[#6941F5] transition-colors no-underline"
          >
            Enterprise SSO Portal
          </Link>
          <span className="opacity-40">·</span>
          <Link
            href="/admin/login"
            className="hover:text-[#6941F5] transition-colors no-underline"
          >
            Administrator Console
          </Link>
        </div>
      </div>
    </div>
  );
}

export default UnifiedLoginForm;

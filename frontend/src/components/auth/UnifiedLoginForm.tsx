"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import {
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from "firebase/auth";
import { auth } from "@/src/lib/firebase";
import { adminService } from "@/src/lib/services/adminService";
import { LoginOtpVerification } from "./LoginOtpVerification";
import { triggerWelcomeToast } from "./WelcomeToast";
import {
  Eye,
  EyeOff,
  AlertCircle,
  Lock,
  Mail,
  ArrowRight,
  Inbox,
  CheckCircle2,
} from "lucide-react";
import {
  OAuthProviderButtons,
  type OAuthProviderId,
} from "./OAuthProviderButtons";
import { Checkbox } from "@/src/components/ui/Checkbox";

export function UnifiedLoginForm() {
  const router = useRouter();
  const {
    signInWithEmail,
    signInWithGoogle,
    signInWithGithub,
    signInWithMicrosoft,
    authError,
    clearError,
  } = useFirebaseAuth();

  const [authMode, setAuthMode] = useState<"password" | "magic">("password");
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const [magicEmailSentTo, setMagicEmailSentTo] = useState("");
  const [otpChallenge, setOtpChallenge] = useState<{
    challengeId: string;
    email: string;
    displayName: string;
    expiresInSeconds: number;
    resendCooldownSeconds: number;
  } | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [loading, setLoading] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  const [oauthLoading, setOauthLoading] = useState<OAuthProviderId | null>(null);
  const [localError, setLocalError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      emailInputRef.current?.focus();
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  // Complete incoming Firebase magic-link sign-in if the user clicks their emailed link
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!isSignInWithEmailLink(auth, window.location.href)) return;
    let storedEmail = window.localStorage.getItem("hv_magic_link_email") || "";
    if (!storedEmail) {
      storedEmail = window.prompt("Please confirm your email address to complete sign-in:") || "";
    }
    if (!storedEmail) return;
    setLoading(true);
    signInWithEmailLink(auth, storedEmail, window.location.href)
      .then(() => {
        window.localStorage.removeItem("hv_magic_link_email");
        router.push("/");
      })
      .catch((err: any) => {
        setLocalError(err?.message || "This magic link is invalid or expired. Please request a new one.");
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleMagicLinkSend = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError("");
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFieldErrors({ email: "Please enter a valid email address." });
      return;
    }
    setFieldErrors({});
    setLoading(true);
    try {
      await sendSignInLinkToEmail(auth, cleanEmail, {
        url: `${window.location.origin}/login`,
        handleCodeInApp: true,
      });
      window.localStorage.setItem("hv_magic_link_email", cleanEmail);
      setMagicEmailSentTo(cleanEmail);
      setMagicLinkSent(true);
    } catch (err: any) {
      setLocalError(
        err?.code === "auth/operation-not-allowed"
          ? "Email link sign-in is not yet enabled in Firebase Console. Use password or Google sign-in."
          : err?.message || "Could not send magic link right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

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

  const handleOAuthSignIn = async (provider: OAuthProviderId) => {
    clearError();
    setLocalError("");
    setFieldErrors({});
    setOauthLoading(provider);

    try {
      if (rememberMe) {
        await setPersistence(auth, browserLocalPersistence).catch(() => {});
      } else {
        await setPersistence(auth, browserSessionPersistence).catch(() => {});
      }
      if (provider === "google") {
        await signInWithGoogle();
      } else if (provider === "github") {
        await signInWithGithub();
      } else {
        await signInWithMicrosoft();
      }
    } catch (err: any) {
      const code = err?.code || "";
      const label =
        provider === "google" ? "Google" : provider === "github" ? "GitHub" : "Microsoft";
      if (code === "auth/popup-closed-by-user") {
        setLocalError(`${label} sign-in popup was closed before completing.`);
      } else if (code === "auth/popup-blocked") {
        setLocalError("Popup was blocked by your browser. Please allow popups for Hirevix.");
      } else {
        setLocalError(err?.message || `${label} sign-in could not be completed. Please retry.`);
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
      const cleanEmail = email.trim().toLowerCase();

      // Server-side admin check (zero hardcoded admin emails in frontend).
      // If credentials match an active admin account in the trusted backend DB,
      // route straight to the role-scoped Admin Portal (no user welcome toast).
      try {
        const adminRes = await adminService.loginStep1(cleanEmail, password);
        if (adminRes?.access_token) {
          const targetPortal =
            adminRes.redirect_url ||
            (adminRes.role === "FINANCE_ADMIN" || adminRes.admin?.role === "FINANCE_ADMIN"
              ? "/admin/finance/overview"
              : "/admin/overview");
          router.replace(targetPortal);
          return;
        }
        if ((adminRes as any)?.requires_2fa || adminRes?.temp_token) {
          setLocalError("Two-factor verification is required for this account. Contact your administrator.");
          return;
        }
      } catch (adminErr: any) {
        const msg = String(adminErr?.message || "");
        if (msg.toLowerCase().includes("locked")) {
          setLocalError(msg);
          return;
        }
        // Not an admin (or backend unreachable / non-matching backend password) — proceed to Firebase login.
      }

      if (rememberMe) {
        await setPersistence(auth, browserLocalPersistence).catch(() => {});
      } else {
        await setPersistence(auth, browserSessionPersistence).catch(() => {});
      }
      // Step 1: Validate email/password with Firebase
      const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);

      // Check if this Firebase-authenticated account is an active Admin before triggering user OTP
      try {
        const idToken = await cred.user.getIdToken();
        if (idToken) {
          const admRes = await adminService.loginWithGoogle(idToken);
          if (admRes?.access_token && admRes?.redirect_url) {
            router.replace(admRes.redirect_url);
            return;
          }
        }
      } catch {
        // 401/403 means normal user — proceed to normal user 2FA OTP below.
      }

      const userName = cred.user?.displayName || cleanEmail.split("@")[0];

      // Step 2: Request CSPRNG 6-digit OTP challenge delivered via Resend
      const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
      const otpRes = await fetch(`${apiBase}/api/v1/auth/otp/request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: cleanEmail,
          firebase_uid: cred.user?.uid,
          display_name: userName,
        }),
      });
      const otpData = await otpRes.json().catch(() => ({}));
      if (!otpRes.ok || !otpData?.challengeId) {
        // Sign out unverified Firebase session — NEVER allow OTP bypass when email fails
        await firebaseSignOut(auth).catch(() => {});
        setLocalError(
          otpData?.detail || "Unable to send verification code email. Please try again."
        );
        return;
      }

      setOtpChallenge({
        challengeId: otpData.challengeId,
        email: cleanEmail,
        displayName: userName,
        expiresInSeconds: otpData.expiresInSeconds || 300,
        resendCooldownSeconds: otpData.resendCooldownSeconds || 60,
      });
    } catch (err: any) {
      setLocalError(err?.message || "Unable to sign in. Please verify your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const activeError = localError || authError;

  if (otpChallenge) {
    return (
      <LoginOtpVerification
        email={otpChallenge.email}
        challengeId={otpChallenge.challengeId}
        expiresInSeconds={otpChallenge.expiresInSeconds}
        resendCooldownSeconds={otpChallenge.resendCooldownSeconds}
        onVerified={() => {
          triggerWelcomeToast(otpChallenge.displayName);
          router.push("/");
        }}
        onCancel={async () => {
          await firebaseSignOut(auth).catch(() => {});
          setOtpChallenge(null);
          setPassword("");
          setLocalError("");
        }}
        onChallengeUpdated={(newId, exp, cd) =>
          setOtpChallenge((prev) =>
            prev
              ? { ...prev, challengeId: newId, expiresInSeconds: exp, resendCooldownSeconds: cd }
              : null
          )
        }
      />
    );
  }

  if (magicLinkSent) {
    return (
      <div className="w-full bg-[#FFFFFF]/95 backdrop-blur-md rounded-[24px] border border-[#E6E1EC] shadow-[0_24px_64px_-16px_rgba(29,23,38,0.45)] p-7 sm:p-8 space-y-5 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5F4A8B]/10 text-[#5F4A8B] border border-[#CFC7DC]">
          <Inbox className="h-6 w-6" strokeWidth={1.75} />
        </div>
        <div className="space-y-1.5">
          <h2 className="type-page-heading text-2xl font-bold tracking-tight text-[#28252D] m-0">
            Check your inbox
          </h2>
          <p className="text-xs sm:text-sm text-[#575163] m-0 leading-relaxed">
            We sent a secure sign-in link to{" "}
            <span className="font-semibold text-[#28252D]">{magicEmailSentTo}</span>.
          </p>
        </div>
        <div className="flex items-center justify-center gap-2 rounded-xl bg-[#ECF4EF] border border-[#C9DFD2] px-3.5 py-2.5 text-xs text-[#287A55]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Click the link in your email to sign in instantly.</span>
        </div>
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            disabled={loading}
            onClick={(e) => handleMagicLinkSend(e as unknown as React.FormEvent)}
            className="type-button w-full py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer disabled:opacity-50"
          >
            {loading ? "Sending..." : "Resend sign-in link"}
          </button>
          <button
            type="button"
            onClick={() => {
              setMagicLinkSent(false);
              setLocalError("");
            }}
            className="w-full py-2 px-4 rounded-xl border border-[#E6E1EC] text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] text-xs font-medium transition-colors cursor-pointer"
          >
            Use a different email or password
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#FFFFFF]/95 backdrop-blur-md rounded-[24px] border border-[#E6E1EC] shadow-[0_24px_64px_-16px_rgba(29,23,38,0.45)] p-6 sm:p-8 space-y-5 text-left">
      {/* ── HEADER ── */}
      <div className="space-y-1.5 text-center">
        <h2 className="type-page-heading text-2xl sm:text-[26px] font-bold tracking-tight text-[#28252D] m-0">
          Welcome back
        </h2>
        <p className="text-xs sm:text-sm text-[#575163] m-0 leading-relaxed font-sans">
          Continue building your career with Hirevix.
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

      {/* ── PRIMARY OAUTH PROVIDER (GOOGLE ONLY — NO GITHUB / APPLE) ── */}
      <OAuthProviderButtons
        activeProvider={oauthLoading}
        disabled={loading}
        onSelect={handleOAuthSignIn}
      />

      {/* ── SUBTLE DIVIDER ── */}
      <div className="relative flex items-center justify-center my-3">
        <div className="border-t border-[#E6E1EC] w-full" />
        <span className="bg-[#FFFFFF] px-3 text-[10px] sm:text-[11px] font-normal text-[#7E778B] tracking-wider uppercase shrink-0 font-mono">
          OR CONTINUE WITH EMAIL
        </span>
        <div className="border-t border-[#E6E1EC] w-full" />
      </div>

      {/* ── MODE TOGGLE: PASSWORD vs MAGIC LINK ── */}
      <div className="grid grid-cols-2 rounded-xl bg-[#F7F5F2] p-1 border border-[#E6E1EC]">
        <button
          type="button"
          onClick={() => {
            setAuthMode("password");
            setLocalError("");
            setFieldErrors({});
          }}
          className={`rounded-lg py-1.5 text-xs font-medium transition-all cursor-pointer ${
            authMode === "password"
              ? "bg-[#FFFFFF] text-[#28252D] shadow-xs"
              : "text-[#575163] hover:text-[#28252D]"
          }`}
        >
          Password
        </button>
        <button
          type="button"
          onClick={() => {
            setAuthMode("magic");
            setLocalError("");
            setFieldErrors({});
          }}
          className={`rounded-lg py-1.5 text-xs font-medium transition-all cursor-pointer ${
            authMode === "magic"
              ? "bg-[#FFFFFF] text-[#28252D] shadow-xs"
              : "text-[#575163] hover:text-[#28252D]"
          }`}
        >
          Magic Link
        </button>
      </div>

      {/* ── MAGIC LINK OR EMAIL & PASSWORD FORM ── */}
      {authMode === "magic" ? (
        <form onSubmit={handleMagicLinkSend} className="space-y-4" noValidate autoComplete="off">
          <div className="space-y-1.5">
            <label
              htmlFor="magic-email"
              className="block text-xs font-semibold text-[#28252D]"
            >
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Mail className="w-4 h-4 text-[#7E778B]" />
              </div>
              <input
                id="magic-email"
                name="email"
                type="email"
                autoComplete="off"
                inputMode="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="Enter your email"
                disabled={loading || Boolean(oauthLoading)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFFFF] border ${
                  fieldErrors.email
                    ? "border-[#A93F3F] focus:ring-[#A93F3F]/20 focus:border-[#A93F3F]"
                    : "border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-[#5F4A8B]/20"
                } text-xs sm:text-sm text-[#28252D] placeholder:text-[#7E778B] transition-all outline-hidden focus:ring-3`}
              />
            </div>
            {fieldErrors.email && (
              <p className="text-[11px] text-[#A93F3F] m-0">{fieldErrors.email}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={!hydrated || loading || Boolean(oauthLoading)}
            data-typography-role="button"
            className="type-button w-full py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md focus:outline-hidden focus:ring-3 focus:ring-[#5F4A8B]/30"
          >
            <span>{loading ? "Sending sign-in link..." : "Send magic link"}</span>
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>
      ) : (
      <form onSubmit={handleEmailSignIn} className="space-y-4" noValidate autoComplete="off">
        {/* Email Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="login-email"
            className="block text-xs font-semibold text-[#28252D]"
          >
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#575163]">
              <Mail className="w-4 h-4 text-[#7E778B]" />
            </div>
            <input
              ref={emailInputRef}
              id="login-email"
              name="email"
              type="email"
              autoComplete="off"
              inputMode="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="Enter your email"
              disabled={loading || Boolean(oauthLoading)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFFFF] border ${
                fieldErrors.email
                  ? "border-[#A93F3F] focus:ring-[#A93F3F]/20 focus:border-[#A93F3F]"
                  : "border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-[#5F4A8B]/20"
              } text-xs sm:text-sm text-[#28252D] placeholder:text-[#7E778B] transition-all outline-hidden focus:ring-3`}
            />
          </div>
          {fieldErrors.email && (
            <p className="text-[11px] text-[#A93F3F] m-0">{fieldErrors.email}</p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-[#28252D]"
            >
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-[#5F4A8B] hover:text-[#5F4A8B] transition-colors no-underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#575163]">
              <Lock className="w-4 h-4 text-[#7E778B]" />
            </div>
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
              }}
              placeholder="Enter your password"
              disabled={loading || Boolean(oauthLoading)}
              className={`w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#FFFFFF] border ${
                fieldErrors.password
                  ? "border-[#A93F3F] focus:ring-[#A93F3F]/20 focus:border-[#A93F3F]"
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
          {fieldErrors.password && (
            <p className="text-[11px] text-[#DC2626] m-0">{fieldErrors.password}</p>
          )}
        </div>

        {/* Remember Me Checkbox */}
        <div className="pt-1">
          <Checkbox
            id="remember-me"
            name="remember-me"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            label={
              <span className="text-xs font-normal text-[#575163]">
                Remember me on this browser
              </span>
            }
          />
        </div>

        {/* Submit Primary CTA */}
        <button
          type="submit"
          disabled={!hydrated || loading || Boolean(oauthLoading)}
          data-typography-role="button"
          className="type-button w-full py-2.5 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md focus:outline-hidden focus:ring-3 focus:ring-[#5F4A8B]/30"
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
      )}

      {/* ── FOOTER: REGISTRATION LINK ── */}
      <div className="pt-2 text-center text-xs text-[#575163]">
        <p className="m-0">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#5F4A8B] hover:text-[#49376F] transition-colors no-underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default UnifiedLoginForm;

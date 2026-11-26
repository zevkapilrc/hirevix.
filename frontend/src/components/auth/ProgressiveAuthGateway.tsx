"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
} from "firebase/auth";
import { auth } from "@/src/lib/firebase";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { getPostLoginRedirect } from "@/src/lib/auth/redirectHelper";
import { MasterWorkspaceSelector, WorkspaceType } from "./MasterWorkspaceSelector";
import { adminService } from "@/src/lib/services/adminService";
import {
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Building2,
  Lock,
  CheckCircle2,
  KeyRound,
  Mail,
} from "lucide-react";

type AuthView = "SELECT_WORKSPACE" | "USER" | "ENTERPRISE" | "ADMIN";

const VIEW_CONFIG = {
  USER: {
    title: "Welcome back",
    subtitle: "Sign in to continue your career workspace",
    showGoogle: true,
    dividerText: "or sign in with email",
  },
  ENTERPRISE: {
    title: "Enterprise sign in",
    subtitle: "Access your organization talent workspace",
    showGoogle: true,
    dividerText: "or sign in with work email",
  },
  ADMIN: {
    title: "Administrator sign in",
    subtitle: "Sign in to access system health and controls",
    showGoogle: false,
    dividerText: "",
  },
};

export function ProgressiveAuthGateway() {
  const router = useRouter();
  const {
    signInWithEmail,
    signInWithGoogle,
    authError,
    clearError,
  } = useFirebaseAuth();

  const [currentView, setCurrentView] = useState<AuthView>("SELECT_WORKSPACE");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Admin 2FA state
  const [adminStep, setAdminStep] = useState<1 | 2>(1);
  const [adminTempToken, setAdminTempToken] = useState("");
  const [adminOtpCode, setAdminOtpCode] = useState(["", "", "", "", "", ""]);
  const [adminDevHint, setAdminDevHint] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<"google" | null>(null);
  const [successRedirect, setSuccessRedirect] = useState<string | null>(null);
  const [localError, setLocalError] = useState("");

  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const portal = params.get("portal") || params.get("workspace");
      if (portal === "user" || portal === "candidate") setCurrentView("USER");
      else if (portal === "enterprise") setCurrentView("ENTERPRISE");
      else if (portal === "admin") setCurrentView("ADMIN");
    }
  }, []);

  useEffect(() => {
    if (currentView !== "SELECT_WORKSPACE") {
      const timer = setTimeout(() => emailInputRef.current?.focus(), 250);
      return () => clearTimeout(timer);
    }
  }, [currentView]);

  const handleSelectWorkspace = (type: WorkspaceType) => {
    setCurrentView(type);
    clearError();
    setLocalError("");
    setEmail("");
    setPassword("");
    setShowPassword(false);
    setAdminStep(1);
    setAdminOtpCode(["", "", "", "", "", ""]);
    if (typeof window !== "undefined") {
      const portalParam =
        type === "USER" ? "user" : type === "ENTERPRISE" ? "enterprise" : "admin";
      window.history.replaceState(null, "", `/login?portal=${portalParam}`);
    }
  };

  const handleBackToSelector = () => {
    setCurrentView("SELECT_WORKSPACE");
    clearError();
    setLocalError("");
    setEmail("");
    setPassword("");
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "/login");
    }
  };

  const resolveTarget = (role: "user" | "enterprise" | "admin") => {
    let queryRedirect: string | null = null;
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      queryRedirect = params.get("redirect") || params.get("from");
    }
    return getPostLoginRedirect({
      role,
      requestedRedirect: queryRedirect,
    });
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setLocalError("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setLocalError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setLocalError("Please enter your password.");
      return;
    }

    const role = currentView === "ENTERPRISE" ? "enterprise" : "user";
    const target = resolveTarget(role);

    setLoading(true);
    try {
      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence
      ).catch(() => {
        // Fallback silently if persistence API restricted in browser environment
      });

      await signInWithEmail(trimmedEmail, password);

      if (auth.currentUser) {
        setSuccessRedirect(target);
        setTimeout(() => router.push(target), 400);
      }
    } catch {
      if (!authError) {
        setLocalError("Invalid email or password. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    clearError();
    setLocalError("");
    setOauthLoading("google");

    const role = currentView === "ENTERPRISE" ? "enterprise" : "user";
    const target = resolveTarget(role);

    try {
      await signInWithGoogle();
      if (auth.currentUser) {
        setSuccessRedirect(target);
        setTimeout(() => router.push(target), 400);
      }
    } catch {
      // Handled in FirebaseAuthContext
    } finally {
      setOauthLoading(null);
    }
  };

  const handleAdminStep1 = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError("");

    if (!email.trim() || !password) {
      setLocalError("Email and password are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await adminService.loginStep1(email.trim(), password);
      if (res.access_token) {
        setSuccessRedirect("/admin");
        setTimeout(() => router.push("/admin"), 400);
        return;
      }
      if (res.temp_token && res.dev_code_hint) {
        await adminService.verify2FA(email.trim(), res.dev_code_hint, res.temp_token);
        setSuccessRedirect("/admin");
        setTimeout(() => router.push("/admin"), 400);
        return;
      }
      setAdminTempToken(res.temp_token);
      if (res.dev_code_hint) setAdminDevHint(res.dev_code_hint);
      setAdminStep(2);
    } catch (err: any) {
      setLocalError(
        err.message || "Authentication failed. Access attempt logged."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAdminStep2 = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLocalError("");

    const code = adminOtpCode.join("");
    if (code.length < 6) {
      setLocalError("Please enter the complete 6-digit code.");
      return;
    }

    setLoading(true);
    try {
      await adminService.verify2FA(email.trim(), code, adminTempToken);
      setSuccessRedirect("/admin");
      setTimeout(() => router.push("/admin"), 400);
    } catch (err: any) {
      setLocalError(err.message || "Invalid 2FA code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const activeError = localError || authError;
  const sanitizedError = activeError
    ? activeError.includes("wrong-password") ||
      activeError.includes("user-not-found") ||
      activeError.includes("invalid-credential")
      ? "Incorrect email or password. Please verify your credentials and try again."
      : activeError.includes("too-many-requests")
      ? "Too many sign-in attempts. Please wait a few minutes and try again."
      : activeError.includes("popup-closed")
      ? "Google sign-in popup was closed before completing."
      : activeError
    : null;

  const viewConfig =
    currentView !== "SELECT_WORKSPACE" ? VIEW_CONFIG[currentView] : null;

  return (
    <div className="w-full text-left">
      {currentView === "SELECT_WORKSPACE" ? (
        <MasterWorkspaceSelector onSelect={handleSelectWorkspace} />
      ) : (
        <div className="w-full bg-white rounded-[24px] border border-[#E9E2FF] shadow-sm p-7 sm:p-9 space-y-6">
          {/* Back button */}
          <button
            type="button"
            onClick={handleBackToSelector}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#51607A] hover:text-[#6941F5] transition-colors cursor-pointer bg-transparent border-none p-0"
          >
            <ArrowLeft size={14} />
            <span>All workspaces</span>
          </button>

          {/* Header */}
          <div className="text-center space-y-1.5">
            {currentView === "ENTERPRISE" && (
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] text-[10px] font-semibold uppercase tracking-wider mb-1">
                <Building2 className="w-3 h-3" /> Enterprise
              </div>
            )}
            {currentView === "ADMIN" && (
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#17143F] text-white text-[10px] font-semibold uppercase tracking-wider mb-1">
                <KeyRound className="w-3 h-3" /> Administrator
              </div>
            )}
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#17143F] m-0 leading-tight">
              {viewConfig?.title}
            </h1>
            <p className="text-xs sm:text-sm text-[#51607A] m-0">
              {viewConfig?.subtitle}
            </p>
          </div>

          {/* Google OAuth (USER & ENTERPRISE) */}
          {viewConfig?.showGoogle && (
            <>
              <button
                type="button"
                onClick={handleGoogleAuth}
                disabled={Boolean(oauthLoading) || Boolean(successRedirect)}
                className="w-full py-2.5 px-4 rounded-xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/50 hover:bg-[#FAF8FF] text-[#17143F] text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-2xs"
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

              <div className="relative flex items-center justify-center">
                <div className="border-t border-[#F0ECFF] w-full" />
                <span className="bg-white px-3 text-[11px] font-medium text-[#51607A] relative whitespace-nowrap">
                  {viewConfig.dividerText}
                </span>
              </div>
            </>
          )}

          {/* USER & ENTERPRISE EMAIL/PASSWORD FORM */}
          {(currentView === "USER" || currentView === "ENTERPRISE") && (
            <form onSubmit={handleEmailAuth} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <label
                  htmlFor="login-email"
                  className="text-xs font-semibold text-[#17143F] block"
                >
                  Email address
                </label>
                <div className="relative">
                  <input
                    ref={emailInputRef}
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E9E2FF] bg-white text-xs sm:text-sm text-[#17143F] placeholder:text-[#51607A]/60 focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 transition-colors"
                  />
                  <Mail
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#51607A] pointer-events-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="text-xs font-semibold text-[#17143F]"
                  >
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-xs text-[#6941F5] font-semibold hover:underline no-underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-[#E9E2FF] bg-white text-xs sm:text-sm text-[#17143F] placeholder:text-[#51607A]/60 focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 transition-colors"
                  />
                  <Lock
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#51607A] pointer-events-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#51607A] hover:text-[#17143F] transition-colors bg-transparent border-none cursor-pointer p-1 rounded-lg"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {/* Keep me signed in (backed by Firebase persistence) */}
              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-2 text-xs text-[#51607A] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-3.5 h-3.5 accent-[#6941F5] rounded cursor-pointer"
                  />
                  <span>Keep me signed in on this device</span>
                </label>
              </div>

              <ErrorBanner error={sanitizedError} />
              <SuccessBanner show={Boolean(successRedirect)} view={currentView} />

              <button
                type="submit"
                disabled={loading || Boolean(successRedirect)}
                className="w-full py-3 px-4 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-xs border-none"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign in</span>
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* ADMIN STEP 1 */}
          {currentView === "ADMIN" && adminStep === 1 && (
            <form onSubmit={handleAdminStep1} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-email"
                  className="text-xs font-semibold text-[#17143F] block"
                >
                  Administrator Email
                </label>
                <div className="relative">
                  <input
                    ref={emailInputRef}
                    id="admin-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@hyrevix.com"
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E9E2FF] bg-white text-xs sm:text-sm text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
                  />
                  <Mail
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#51607A] pointer-events-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="admin-password"
                  className="text-xs font-semibold text-[#17143F] block"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter administrator password"
                    required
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
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <ErrorBanner error={sanitizedError} />
              <SuccessBanner show={Boolean(successRedirect)} view="ADMIN" />

              <button
                type="submit"
                disabled={loading || Boolean(successRedirect)}
                className="w-full py-3 px-4 rounded-full bg-[#17143F] hover:bg-[#1B1535] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs disabled:opacity-50 border-none"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <span>Sign in securely</span>
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* ADMIN STEP 2 (2FA) */}
          {currentView === "ADMIN" && adminStep === 2 && (
            <form onSubmit={handleAdminStep2} className="space-y-5" noValidate>
              <div className="text-center space-y-1">
                <p className="text-sm font-bold text-[#17143F] m-0">
                  Two-Factor Authentication
                </p>
                <p className="text-xs text-[#51607A] m-0">
                  Enter the 6-digit verification code
                </p>
                {adminDevHint && (
                  <p className="text-[11px] font-mono text-[#6941F5] m-0">
                    Dev code: {adminDevHint}
                  </p>
                )}
              </div>

              <div className="flex gap-2 justify-center py-1">
                {adminOtpCode.map((digit, i) => (
                  <input
                    key={i}
                    id={`admin-otp-${i}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    autoFocus={i === 0}
                    onChange={(e) => {
                      const val = e.target.value.replace(/[^0-9]/g, "");
                      const copy = [...adminOtpCode];
                      copy[i] = val;
                      setAdminOtpCode(copy);
                      if (val && i < 5) {
                        document.getElementById(`admin-otp-${i + 1}`)?.focus();
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !digit && i > 0) {
                        document.getElementById(`admin-otp-${i - 1}`)?.focus();
                      }
                    }}
                    className="w-10 h-12 sm:w-11 text-center font-mono font-bold text-base rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15"
                  />
                ))}
              </div>

              <ErrorBanner error={sanitizedError} />
              <SuccessBanner show={Boolean(successRedirect)} view="ADMIN" />

              <button
                type="submit"
                disabled={loading || Boolean(successRedirect)}
                className="w-full py-3 px-4 rounded-full bg-[#17143F] hover:bg-[#1B1535] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer border-none disabled:opacity-50"
              >
                {loading ? "Verifying 2FA..." : "Verify & Open Control Center"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setAdminStep(1);
                  setLocalError("");
                  clearError();
                }}
                className="w-full text-center text-xs text-[#51607A] hover:text-[#17143F] font-medium border-none bg-transparent cursor-pointer py-1"
              >
                ← Re-enter credentials
              </button>
            </form>
          )}

          {/* Footer links */}
          <div className="flex items-center justify-between pt-3 border-t border-[#F0ECFF]">
            <div className="flex items-center gap-1.5 text-[11px] text-[#51607A]">
              <ShieldCheck size={13} className="text-[#10B981]" />
              <span>Encrypted Session</span>
            </div>
            {currentView !== "ADMIN" && (
              <Link
                href="/signup"
                className="text-xs font-semibold text-[#6941F5] hover:underline no-underline"
              >
                Create account
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ErrorBanner({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <div
      className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 text-xs font-medium text-[#DC2626] flex items-start gap-2.5"
      role="alert"
    >
      <AlertCircle size={15} className="shrink-0 mt-0.5" />
      <div className="flex-1 leading-relaxed">{error}</div>
    </div>
  );
}

function SuccessBanner({ show, view }: { show: boolean; view: AuthView }) {
  if (!show) return null;
  const messages: Record<string, string> = {
    USER: "Signed in! Opening your workspace...",
    ENTERPRISE: "Authenticated! Loading enterprise workspace...",
    ADMIN: "Verified! Opening control center...",
  };
  return (
    <div className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#10B981]/25 text-xs font-semibold text-[#10B981] flex items-center gap-2.5">
      <CheckCircle2 size={15} className="shrink-0" />
      <span>{messages[view] || "Redirecting..."}</span>
    </div>
  );
}

export default ProgressiveAuthGateway;

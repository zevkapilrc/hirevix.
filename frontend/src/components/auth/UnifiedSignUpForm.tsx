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
import {
  OAuthProviderButtons,
  type OAuthProviderId,
} from "./OAuthProviderButtons";
import { StarBorder } from "@/src/components/ui/StarBorder";
import { Checkbox } from "@/src/components/ui/Checkbox";

export function UnifiedSignUpForm() {
  const router = useRouter();
  const {
    signUpWithEmail,
    signInWithGoogle,
    signInWithGithub,
    signInWithMicrosoft,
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
  const [oauthLoading, setOauthLoading] = useState<OAuthProviderId | null>(null);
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
    "bg-[#E8DFF0]",
    "bg-[#DC2626]",
    "bg-[#F59E0B]",
    "bg-[#5F4A8B]",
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

  const handleOAuthSignUp = async (provider: OAuthProviderId) => {
    clearError();
    setLocalError("");
    setFieldErrors({});
    setOauthLoading(provider);

    try {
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
        setLocalError(err?.message || `${label} sign-up could not be completed. Please retry.`);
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
    <div className="w-full bg-[#FFFFFF] rounded-[24px] border border-[#E6E1EC] shadow-xs p-6 sm:p-8 space-y-5 text-left">
      {/* ── HEADER ── */}
      <div className="space-y-1.5 text-center sm:text-left">
        <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#28252D] m-0 font-satoshi">
          Create your Hirevix account
        </h2>
        <p className="text-xs sm:text-sm text-[#575163] m-0 leading-relaxed font-sans">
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

      {/* ── PRIMARY OAUTH PROVIDERS (AUTH 2) ── */}
      <OAuthProviderButtons
        activeProvider={oauthLoading}
        disabled={loading}
        onSelect={handleOAuthSignUp}
      />

      {/* ── SUBTLE DIVIDER ── */}
      <div className="relative flex items-center justify-center my-3">
        <div className="border-t border-[#E8DFF0] w-full" />
        <span className="bg-[#FFFFFF] px-3 text-[10px] sm:text-[11px] font-bold text-[#7E778B] tracking-wider uppercase shrink-0 font-mono">
          OR CREATE ACCOUNT WITH EMAIL
        </span>
        <div className="border-t border-[#E8DFF0] w-full" />
      </div>

      {/* ── REGISTRATION FORM ── */}
      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        {/* Full Name */}
        <div className="space-y-1">
          <label
            htmlFor="register-name"
            className="block text-xs font-semibold text-[#28252D]"
          >
            Full Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#575163]">
              <UserIcon className="w-4 h-4 text-[#7E778B]" />
            </div>
            <input
              ref={nameInputRef}
              id="register-name"
              name="name"
              type="text"
              autoComplete="off"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Enter your full name"
              disabled={loading || Boolean(oauthLoading)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFFFF] border ${
                fieldErrors.name
                  ? "border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]"
                  : "border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-[#5F4A8B]/20"
              } text-xs sm:text-sm text-[#28252D] placeholder:text-[#7E778B] transition-all outline-hidden focus:ring-3`}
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
            className="block text-xs font-semibold text-[#28252D]"
          >
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#575163]">
              <Mail className="w-4 h-4 text-[#7E778B]" />
            </div>
            <input
              id="register-email"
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
                  ? "border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]"
                  : "border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-[#5F4A8B]/20"
              } text-xs sm:text-sm text-[#28252D] placeholder:text-[#7E778B] transition-all outline-hidden focus:ring-3`}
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
            className="block text-xs font-semibold text-[#28252D]"
          >
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#575163]">
              <Lock className="w-4 h-4 text-[#7E778B]" />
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
              placeholder="Create a password"
              disabled={loading || Boolean(oauthLoading)}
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

          {/* Real-Time Password Strength Meter */}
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
            htmlFor="register-confirm-password"
            className="block text-xs font-semibold text-[#28252D]"
          >
            Confirm Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#575163]">
              <Lock className="w-4 h-4 text-[#7E778B]" />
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

        {/* Terms of Service Checkbox */}
        <div className="pt-1">
          <Checkbox
            id="register-terms"
            name="terms"
            checked={acceptTerms}
            onChange={(e) => {
              setAcceptTerms(e.target.checked);
              if (fieldErrors.terms) setFieldErrors((prev) => ({ ...prev, terms: undefined }));
            }}
            label={
              <span className="text-[11px] font-normal text-[#575163] leading-relaxed">
                I agree to the{" "}
                <Link href="/terms" target="_blank" className="font-semibold text-[#5F4A8B] hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" target="_blank" className="font-semibold text-[#5F4A8B] hover:underline">
                  Privacy Policy
                </Link>.
              </span>
            }
          />
          {fieldErrors.terms && (
            <p className="text-[11px] text-[#DC2626] m-0 mt-1">{fieldErrors.terms}</p>
          )}
        </div>

        {/* Submit CTA */}
        <StarBorder
          type="submit"
          disabled={loading || Boolean(oauthLoading)}
          data-typography-role="button"
          theme="dark"
          backgroundColor="#5F4A8B"
          textColor="#FFFFFF"
          borderColor="rgba(255, 255, 255, 0.22)"
          color="#A7F3D0"
          trailColor="#E6C280"
          radius={12}
          thickness={1.25}
          glow={0.6}
          duration={4.2}
          className="type-button w-full py-2.5 px-4 rounded-xl hover:bg-[#49376F] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md focus:outline-hidden focus:ring-3 focus:ring-[#5F4A8B]/30"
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
        </StarBorder>
      </form>

      {/* ── FOOTER: LOGIN LINK ── */}
      <div className="pt-2 text-center text-xs text-[#575163]">
        <p className="m-0">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#5F4A8B] hover:text-[#F2C6CF] transition-colors no-underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default UnifiedSignUpForm;

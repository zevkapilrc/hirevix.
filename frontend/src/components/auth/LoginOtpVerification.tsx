"use client";

import React, { useState, useRef, useEffect } from "react";
import { Mail, AlertCircle, ArrowRight, RotateCw, ArrowLeft } from "lucide-react";

interface LoginOtpVerificationProps {
  email: string;
  challengeId: string;
  expiresInSeconds?: number;
  resendCooldownSeconds?: number;
  onVerified: () => void;
  onCancel: () => void;
  onChallengeUpdated: (newChallengeId: string, expires: number, cooldown: number) => void;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export function LoginOtpVerification({
  email,
  challengeId,
  expiresInSeconds = 300,
  resendCooldownSeconds = 60,
  onVerified,
  onCancel,
  onChallengeUpdated,
}: LoginOtpVerificationProps) {
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [cooldown, setCooldown] = useState(resendCooldownSeconds);
  const [secondsLeft, setSecondsLeft] = useState(expiresInSeconds);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setTimeout(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const handleChange = (index: number, raw: string) => {
    setError("");
    const cleaned = raw.replace(/\D/g, "");
    if (cleaned.length > 1) {
      const next = [...digits];
      cleaned
        .slice(0, 6)
        .split("")
        .forEach((ch, offset) => {
          if (index + offset < 6) next[index + offset] = ch;
        });
      setDigits(next);
      inputRefs.current[Math.min(5, index + cleaned.length - 1)]?.focus();
      return;
    }
    const next = [...digits];
    next[index] = cleaned;
    setDigits(next);
    if (cleaned && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    const next = ["", "", "", "", "", ""];
    pasted.split("").forEach((ch, i) => {
      next[i] = ch;
    });
    setDigits(next);
    inputRefs.current[Math.min(5, pasted.length - 1)]?.focus();
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (verifying) return;
    const code = digits.join("");
    if (code.length !== 6) {
      setError("Please enter the complete 6-digit verification code.");
      return;
    }

    setError("");
    setInfo("");
    setVerifying(true);
    try {
      const res = await fetch(`${API_BASE}/api/v1/auth/otp/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          challenge_id: challengeId,
          email,
          code,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.detail || "Invalid or expired verification code.");
        return;
      }
      onVerified();
    } catch {
      setError("Unable to reach verification service. Please try again.");
    } finally {
      setVerifying(false);
    }
  };

  const handleResend = async () => {
    if (resending || cooldown > 0) return;
    setError("");
    setInfo("");
    setResending(true);
    try {
      const res = await fetch(`${API_BASE}/api/v1/auth/otp/request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.detail || "Could not resend verification code.");
        return;
      }
      setDigits(["", "", "", "", "", ""]);
      setCooldown(data.resendCooldownSeconds || 60);
      setSecondsLeft(data.expiresInSeconds || 300);
      onChallengeUpdated(
        data.challengeId,
        data.expiresInSeconds || 300,
        data.resendCooldownSeconds || 60
      );
      setInfo("A new 6-digit verification code has been sent.");
      inputRefs.current[0]?.focus();
    } catch {
      setError("Network error while resending code. Please try again.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="w-full bg-[#FFFFFF]/95 backdrop-blur-md rounded-[24px] border border-[#E6E1EC] shadow-[0_24px_64px_-16px_rgba(29,23,38,0.45)] p-6 sm:p-8 space-y-5 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#174C3C]/10 text-[#174C3C] border border-[#C9DFD2]">
        <Mail className="h-6 w-6" strokeWidth={1.75} />
      </div>

      <div className="space-y-1.5">
        <h2 className="type-page-heading text-2xl font-bold tracking-tight text-[#28252D] m-0">
          Check your email
        </h2>
        <p className="text-xs sm:text-sm text-[#575163] m-0 leading-relaxed">
          We&apos;ve sent a 6-digit verification code to{" "}
          <span className="font-semibold text-[#28252D] break-all">{email}</span>.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] text-[#DC2626] text-xs flex items-start gap-2 text-left"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {info && (
        <div
          role="status"
          className="p-3 rounded-xl bg-[#ECF4EF] border border-[#C9DFD2] text-[#174C3C] text-xs"
        >
          {info}
        </div>
      )}

      <form onSubmit={handleVerify} className="space-y-5" autoComplete="off">
        <div className="grid grid-cols-6 gap-2 sm:gap-2.5 justify-center">
          {digits.map((digit, i) => (
            <input
              key={i}
              ref={(el) => {
                inputRefs.current[i] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              autoComplete="one-time-code"
              aria-label={`Digit ${i + 1}`}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={handlePaste}
              disabled={verifying}
              className="h-12 w-full rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] text-center font-mono text-lg font-semibold text-[#174C3C] outline-none transition-all focus:border-[#174C3C] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#174C3C]/20 disabled:opacity-50"
            />
          ))}
        </div>

        <p className="text-[11px] text-[#7E778B] m-0 font-mono">
          {secondsLeft > 0 ? `Code expires in ${formatTime(secondsLeft)}` : "Code expired — please resend"}
        </p>

        <button
          type="submit"
          disabled={verifying || digits.join("").length !== 6 || secondsLeft <= 0}
          className="type-button w-full py-2.5 px-4 rounded-xl bg-[#174C3C] hover:bg-[#113A2E] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
        >
          <span>{verifying ? "Verifying..." : "Verify & Sign In"}</span>
          {!verifying && <ArrowRight className="w-4 h-4" />}
        </button>
      </form>

      <div className="pt-2 border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-1 text-[#575163] hover:text-[#28252D] font-medium cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Change email
        </button>

        <button
          type="button"
          onClick={handleResend}
          disabled={resending || cooldown > 0}
          className="inline-flex items-center gap-1 text-[#174C3C] hover:underline font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:no-underline"
        >
          <RotateCw className={`w-3.5 h-3.5 ${resending ? "animate-spin" : ""}`} />
          {cooldown > 0 ? `Resend in ${cooldown}s` : resending ? "Sending..." : "Resend code"}
        </button>
      </div>
    </div>
  );
}

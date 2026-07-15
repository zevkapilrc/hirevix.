"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { HvLoader } from "@/src/components/ui/Loader";
import { Eye, EyeOff, AlertCircle, CheckCircle2, ArrowLeft, Zap } from "lucide-react";

type AuthMode = "login" | "signup" | "forgot";

function PasswordStrength({ password }: { password: string }) {
  const score = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e"];
  const labels = ["Weak", "Fair", "Good", "Strong"];
  if (!password) return null;
  return (
    <div className="flex items-center gap-2 mt-1">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-[3px] rounded-sm flex-1 transition-colors duration-300"
          style={{ background: i < score ? colors[score - 1] : "rgba(255,255,255,0.08)" }}
        />
      ))}
      <span className="text-[10px] min-w-[36px]" style={{ color: score > 0 ? colors[score - 1] : "var(--text-muted)" }}>
        {score > 0 ? labels[score - 1] : ""}
      </span>
    </div>
  );
}

export default function LoginPage() {
  const { signInWithGoogle, signInWithGithub, signInWithEmail, signUpWithEmail, sendResetEmail, authError, clearError, user } = useFirebaseAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [inputFocus, setInputFocus] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { clearError(); setSuccessMsg(""); }, [mode, clearError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    try {
      if (mode === "forgot") {
        await sendResetEmail(email);
        setSuccessMsg("Password reset link sent! Check your inbox.");
      } else if (mode === "login") {
        await signInWithEmail(email, password);
      } else {
        await signUpWithEmail(email, password);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try { await signInWithGoogle(); } finally { setLoading(false); }
  };

  const handleGithub = async () => {
    setLoading(true);
    try { await signInWithGithub(); } finally { setLoading(false); }
  };

  const switchMode = (m: AuthMode) => {
    setMode(m);
    setEmail("");
    setPassword("");
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex bg-surface-0 text-text-primary overflow-hidden">

      {/* ── LEFT EDITORIAL PANEL ── */}
      <div className="hidden lg:flex lg:w-[46%] flex-col justify-between p-14 relative overflow-hidden border-r border-border-dark">
        {/* Layered ambient glows */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 0% 20%, rgba(122,27,62,0.22) 0%, transparent 60%)" }} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 90% 80%, rgba(196,72,110,0.1) 0%, transparent 50%)" }} />
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] grid-overlay" />

        {/* Logo */}
        <Link href="/" className="font-heading font-black text-xl relative z-10 w-fit no-underline text-text-primary">
          <span className="text-gradient">HIRE</span>VIX
        </Link>

        {/* Hero copy */}
        <div className="relative z-10 flex flex-col gap-8">
          {/* Animated career timeline */}
          <div className="flex flex-col gap-0">
            {[
              { year: "2022", role: "Junior Developer", sal: "$72K", active: false },
              { year: "2024", role: "Senior Engineer", sal: "$145K", active: true },
              { year: "2026", role: "Frontend Architect", sal: "$185K", active: false },
              { year: "2028", role: "Engineering Lead", sal: "$240K", active: false },
              { year: "2032", role: "VP Engineering", sal: "$320K", active: false },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group py-2.5 relative">
                {i < 4 && (
                  <div className="absolute left-[2.95rem] top-8 bottom-0 w-px bg-border-dark" style={{ background: item.active ? "rgba(122,27,62,0.5)" : undefined }} />
                )}
                <div className={`text-[10px] font-black font-numbers tracking-widest w-10 text-right flex-shrink-0 ${item.active ? "text-burgundy-light" : "text-text-muted"}`}>
                  {item.year}
                </div>
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0 relative z-10 transition-all duration-300"
                  style={{
                    background: item.active ? "var(--burgundy-light)" : "rgba(255,255,255,0.15)",
                    boxShadow: item.active ? "0 0 12px rgba(122,27,62,0.7), 0 0 24px rgba(122,27,62,0.3)" : "none",
                  }}
                />
                <div className="flex-1 flex justify-between items-center">
                  <span className={`text-sm font-semibold ${item.active ? "text-white" : "text-text-muted"}`}>{item.role}</span>
                  <span className={`text-xs font-black font-numbers ${item.active ? "text-burgundy-light" : "text-text-muted"}`}>{item.sal}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="divider-gradient" />

          <div>
            <h2 className="font-heading font-black leading-none tracking-tight mb-4" style={{ fontSize: "clamp(2rem,4vw,3.25rem)" }}>
              Unlock your <br />
              <span className="text-gradient">professional worth.</span>
            </h2>
            <p className="text-body-sm leading-relaxed text-text-muted max-w-[380px]">
              One resume. One parse. A complete AI ecosystem — from ATS scoring to salary forecasting, interview coaching to job matching.
            </p>
          </div>

          {/* Social proof metrics */}
          <div className="flex gap-8">
            {[
              { val: "48K+", label: "Resumes Parsed" },
              { val: "94%", label: "ATS Match Rate" },
              { val: "3.2×", label: "Salary Boost" },
            ].map((m, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="text-2xl font-black font-numbers text-white">{m.val}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-[10px] relative z-10 text-text-muted">© 2026 Hirevix Technologies · All rights reserved</p>
      </div>

      {/* ── RIGHT AUTH PANEL ── */}
      <div className="flex-1 flex items-center justify-center p-6 relative">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 70% 30%, rgba(122,27,62,0.12) 0%, transparent 60%)" }} />

        {/* Loading overlay */}
        {loading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-6 bg-surface-0/88 backdrop-blur-[10px]">
            <div className="flex items-center gap-6">
              <HvLoader variant="circle" />
              <HvLoader variant="triangle" />
              <HvLoader variant="rect" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-text-muted">
              {mode === "login" ? "Authenticating" : mode === "signup" ? "Initializing workspace" : "Sending reset link"}
            </p>
          </div>
        )}

        <div className="w-full max-w-[440px] relative z-10">
          {/* Mobile logo */}
          <Link href="/" className="lg:hidden font-heading font-black text-lg mb-8 block no-underline text-text-primary">
            <span className="text-gradient">HIRE</span>VIX
          </Link>

          <div className="card-elevated p-8 md:p-10 rounded-2xl">

            {/* Header */}
            <div className="flex flex-col items-center gap-3 mb-8 text-center">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-burgundy-muted border border-burgundy/30 shadow-glow">
                <Zap size={22} className="text-burgundy-light" />
              </div>
              <div>
                <h1 className="font-heading text-2xl font-black text-white">
                  {mode === "login" ? "Welcome back" : mode === "signup" ? "Create account" : "Reset password"}
                </h1>
                <p className="text-xs mt-1.5 text-text-muted">
                  {mode === "login" ? "Sign in to your AI Career Operating System"
                    : mode === "signup" ? "Initialize your career intelligence context"
                    : "We'll send a recovery link to your email"}
                </p>
              </div>
            </div>

            {/* Social auth */}
            {mode !== "forgot" && (
              <div className="flex flex-col gap-2.5 mb-6">
                {[
                  { label: "Continue with Google", handler: handleGoogle, icon: (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                  ) },
                  { label: "Continue with GitHub", handler: handleGithub, icon: (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                  ) },
                ].map((s) => (
                  <button
                    key={s.label}
                    onClick={s.handler}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 py-3 rounded-xl text-xs font-semibold transition-all duration-200 bg-white/[0.04] border border-border-dark text-text-primary hover:bg-white/[0.07] hover:border-border-hover disabled:cursor-not-allowed cursor-pointer"
                  >
                    {s.icon}
                    {s.label}
                  </button>
                ))}

                <div className="flex items-center gap-3 my-1">
                  <div className="flex-1 h-px bg-border-dark" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">or</span>
                  <div className="flex-1 h-px bg-border-dark" />
                </div>
              </div>
            )}

            {/* Error / success banners */}
            {authError && (
              <div className="mb-4 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 bg-red-500/[0.08] border border-red-500/25 text-red-400">
                <AlertCircle size={14} />
                {authError}
              </div>
            )}
            {successMsg && (
              <div className="mb-4 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 bg-green-500/[0.08] border border-green-500/25 text-green-400">
                <CheckCircle2 size={14} />
                {successMsg}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-text-muted">Email address</label>
                <input
                  type="email"
                  placeholder="alex@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setInputFocus("email")}
                  onBlur={() => setInputFocus(null)}
                  required
                  className={`input-premium ${inputFocus === "email" ? "!border-burgundy/60 !shadow-[0_0_0_3px_rgba(122,27,62,0.12)]" : ""}`}
                />
              </div>

              {mode !== "forgot" && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-text-muted">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setInputFocus("password")}
                      onBlur={() => setInputFocus(null)}
                      required
                      className={`input-premium !pr-11 ${inputFocus === "password" ? "!border-burgundy/60 !shadow-[0_0_0_3px_rgba(122,27,62,0.12)]" : ""}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3.5 text-text-muted hover:text-text-primary transition-colors bg-transparent border-none cursor-pointer"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {mode === "signup" && <PasswordStrength password={password} />}
                </div>
              )}

              {mode === "login" && (
                <div className="flex justify-end -mt-1">
                  <button type="button" onClick={() => switchMode("forgot")} className="text-xs font-semibold transition-colors bg-transparent border-none cursor-pointer text-burgundy-light hover:text-burgundy-hover">
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3.5 rounded-xl text-sm font-bold mt-1 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {mode === "login" ? "Sign In →" : mode === "signup" ? "Create Account →" : "Send Reset Link →"}
              </button>
            </form>

            {/* Footer toggle */}
            <div className="mt-6 text-center text-xs text-text-muted">
              {mode === "login" ? (
                <>Don&apos;t have an account?{" "}<button onClick={() => switchMode("signup")} className="font-semibold transition-colors bg-transparent border-none cursor-pointer text-burgundy-light hover:text-burgundy-hover">Sign up free</button></>
              ) : mode === "signup" ? (
                <>Already have an account?{" "}<button onClick={() => switchMode("login")} className="font-semibold transition-colors bg-transparent border-none cursor-pointer text-burgundy-light hover:text-burgundy-hover">Sign in</button></>
              ) : (
                <button onClick={() => switchMode("login")} className="flex items-center justify-center gap-1 mx-auto font-semibold transition-colors bg-transparent border-none cursor-pointer text-burgundy-light hover:text-burgundy-hover">
                  <ArrowLeft size={12} /> Back to sign in
                </button>
              )}
            </div>
          </div>

          <p className="text-center text-[10px] mt-5 text-text-muted">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
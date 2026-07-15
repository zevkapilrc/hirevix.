"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card } from "@/src/components/ui/Card";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";
import { Badge } from "@/src/components/ui/Badge";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);
    // Simulate signup & login
    setTimeout(() => {
      localStorage.setItem("hirevix-authed", "true");
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-surface-0 overflow-hidden relative">
      {/* Tech grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none" 
        style={{
          backgroundImage: `linear-gradient(to right, var(--text) 1px, transparent 1px), linear-gradient(to bottom, var(--text) 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }} 
      />

      {/* Left side: Premium branding context */}
      <div className="hidden lg:flex lg:col-span-7 flex-col justify-between p-12 bg-burgundy-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-bg opacity-30 pointer-events-none" />
        <Link href="/" className="font-heading font-bold text-xl text-text-primary z-10" style={{ textDecoration: "none" }}>
          <span className="text-gradient">HIRE</span>VIX
        </Link>

        <div className="z-10 flex flex-col gap-4 max-w-lg">
          <Badge variant="burgundy" className="w-fit">Start Your Upgrade Loop</Badge>
          <h2 className="text-display font-heading font-bold text-text-primary leading-tight">
            The Career Paradigm Shift
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            Connect your candidate profile to our unified career intelligence ecosystem. One resume powers personalized interview mockups, skill gap diagnostics, and target salary roadmap predictions.
          </p>
        </div>

        <div className="z-10 text-xs text-text-muted">
          © {new Date().getFullYear()} Hirevix. Powered by Google Gemini AI.
        </div>
      </div>

      {/* Right side: Signup form */}
      <div className="lg:col-span-5 flex flex-col justify-center p-6 sm:p-12 z-10">
        <div className="w-full max-w-md mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h1 className="font-heading text-3xl font-bold text-text-primary">
              Create an account
            </h1>
            <p className="text-sm text-text-muted">
              Get started by establishing your candidate profile.
            </p>
          </div>

          <Card className="glass p-6 sm:p-8" hoverEffect={false}>
            <form className="flex flex-col gap-5" onSubmit={handleSignup}>
              <Input
                label="Full Name"
                placeholder="Alex Rivera"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={error && !name ? "Name is required" : ""}
              />
              <Input
                label="Email Address"
                placeholder="alex@gmail.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={error && !email ? "Email is required" : ""}
              />
              <Input
                label="Password"
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={error && !password ? "Password is required" : ""}
              />

              {error && <div className="text-xs text-error font-medium">{error}</div>}

              <Button type="submit" variant="primary" loading={loading} className="w-full mt-2">
                Create Account & Join
              </Button>
            </form>
          </Card>

          <p className="text-sm text-text-muted text-center">
            Already have an account?{" "}
            <Link href="/login" className="text-burgundy-light font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

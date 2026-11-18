"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ArrowRight, Sparkles, FileText, TrendingUp, 
  Briefcase, Zap, Shield, CheckCircle2 
} from "lucide-react";
import { PremiumButton } from "./Button";
import { PremiumCard } from "./Card";
import { fadeInUp, fadeIn, scaleUp, staggerContainer, staggerItem } from "@/src/lib/animations/framer-variants";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

const stats = [
  { value: "50K+", label: "Resumes Analyzed", icon: FileText },
  { value: "85K+", label: "Jobs Matched", icon: Briefcase },
  { value: "95%", label: "Success Rate", icon: TrendingUp },
  { value: "24/7", label: "AI Support", icon: Sparkles },
];

const features = [
  { icon: Zap, title: "Lightning Fast", desc: "AI-powered analysis in seconds" },
  { icon: Shield, title: "Secure & Private", desc: "Enterprise-grade encryption" },
  { icon: CheckCircle2, title: "Proven Results", desc: "Trusted by 10,000+ professionals" },
];

export function PremiumHeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-black)]">
      {/* Calibrated 18% Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} variant="dark" />

      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[var(--color-burgundy)]/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[var(--color-burgundy-dark)]/15 blur-[100px]"
        />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--glass-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--glass-border)_1px,transparent_1px)] bg-[size:60px_60px] opacity-[0.03]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div variants={staggerItem} className="inline-flex">
              <div className="px-4 py-2 rounded-full bg-[var(--color-burgundy)]/10 border border-[var(--color-burgundy)]/20 text-[var(--color-burgundy)] text-sm font-semibold">
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  AI-Powered Career Intelligence
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.div variants={staggerItem} className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-[var(--color-white)] font-display leading-tight">
                Transform Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-burgundy)] to-[var(--color-burgundy-light)]">
                  Career Journey
                </span>
              </h1>
              <p className="text-lg text-[var(--color-white-muted)] leading-relaxed max-w-xl">
                Leverage advanced AI to analyze, optimize, and accelerate your career path. 
                From resume enhancement to interview preparation, we&apos;ve got you covered.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={staggerItem} className="flex flex-wrap gap-4">
              <PremiumButton size="lg" icon={<ArrowRight className="w-4 h-4" />}>
                Get Started Free
              </PremiumButton>
              <PremiumButton variant="outline" size="lg">
                Watch Demo
              </PremiumButton>
            </motion.div>

            {/* Stats */}
            <motion.div variants={staggerItem} className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="space-y-2"
                >
                  <div className="flex items-center gap-2 text-[var(--color-burgundy)]">
                    <stat.icon className="w-5 h-5" />
                    <span className="text-2xl font-bold text-[var(--color-white)]">{stat.value}</span>
                  </div>
                  <p className="text-sm text-[var(--color-white-muted)]">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Interactive Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Floating Cards */}
            <div className="relative space-y-4">
              {/* Main Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <PremiumCard variant="glass" className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-burgundy)] to-[var(--color-burgundy-dark)] flex items-center justify-center">
                          <FileText className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-[var(--color-white)]">Resume Analysis</p>
                          <p className="text-sm text-[var(--color-white-muted)]">AI-powered insights</p>
                        </div>
                      </div>
                      <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
                        95% Match
                      </div>
                    </div>
                    
                    {/* Progress Bars */}
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-[var(--color-white-muted)]">
                          <span>ATS Score</span>
                          <span>92%</span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--color-gray-800)] overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "92%" }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            className="h-full bg-gradient-to-r from-[var(--color-burgundy)] to-[var(--color-burgundy-light)]"
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-[var(--color-white-muted)]">
                          <span>Keyword Match</span>
                          <span>88%</span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--color-gray-800)] overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "88%" }}
                            transition={{ duration: 1.5, delay: 0.7 }}
                            className="h-full bg-gradient-to-r from-[var(--color-burgundy)] to-[var(--color-burgundy-light)]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </PremiumCard>
              </motion.div>

              {/* Secondary Cards */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                  <PremiumCard variant="elevated" className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[var(--color-burgundy)]/10 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-[var(--color-burgundy)]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-white)]">Career Growth</p>
                        <p className="text-xs text-[var(--color-white-muted)]">+45% increase</p>
                      </div>
                    </div>
                  </PremiumCard>
                </motion.div>

                <motion.div
                  animate={{ y: [10, 0, 10] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                >
                  <PremiumCard variant="elevated" className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-white)]">Interview Ready</p>
                        <p className="text-xs text-[var(--color-white-muted)]">3 sessions left</p>
                      </div>
                    </div>
                  </PremiumCard>
                </motion.div>
              </div>

              {/* Feature Pills */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex flex-wrap gap-2"
              >
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className="px-4 py-2 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] text-xs font-medium text-[var(--color-white-muted)] flex items-center gap-2"
                  >
                    <feature.icon className="w-3 h-3 text-[var(--color-burgundy)]" />
                    {feature.title}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

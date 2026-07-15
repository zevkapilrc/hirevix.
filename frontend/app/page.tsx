"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Upload, FileText, Mic, TrendingUp, Target, Dna,
  Briefcase, BookOpen, BarChart3, Sparkles, CheckCircle2,
  ArrowRight, Zap, Shield, Globe, Star, ChevronDown,
  Brain, LayoutDashboard, Play, Trophy, Users, Building2,
} from "lucide-react";
import {
  AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis
} from "recharts";

import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import { AnimatedMeshBackground } from "@/src/components/premium/AnimatedMeshBackground";
import { HeroWorkspacePreview } from "@/src/components/premium/HeroWorkspacePreview";
import { HowItWorksTimeline } from "@/src/components/premium/HowItWorksTimeline";
import { EcosystemOrbit } from "@/src/components/premium/EcosystemOrbit";

/* ══════════════════════════════════════════════════════════
   HELPERS
   ══════════════════════════════════════════════════════════ */

function useCountUp(target: number, duration = 1800, trigger = true) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(t); }
      else setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(t);
  }, [target, duration, trigger]);
  return val;
}

function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const EASING = [0.22, 1, 0.36, 1] as const;

function RevealBlock({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
}) {
  const { ref, visible } = useScrollReveal();
  const initial = {
    opacity: 0,
    y: direction === "up" ? 32 : 0,
    x: direction === "left" ? -32 : direction === "right" ? 32 : 0,
    filter: "blur(4px)",
  };
  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={visible ? { opacity: 1, y: 0, x: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.75, delay, ease: EASING }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════
   SECTION DATA
   ══════════════════════════════════════════════════════════ */

const FEATURES = [
  { icon: FileText,  name: "Resume Intelligence",  desc: "ATS-grade deep scan with inline one-click optimization suggestions.",       href: "/features/resume-intelligence",  color: "#C4486E" },
  { icon: TrendingUp,name: "Career Intelligence",   desc: "AI-projected promotion timelines, salary milestones, and role paths.",     href: "/features/career-path",          color: "#8B5CF6" },
  { icon: Mic,       name: "Interview Arena",       desc: "Voice-enabled mock loops with keyword scoring and WPM analysis.",          href: "/features/interview-arena",       color: "#0EA5E9" },
  { icon: Target,    name: "Skill Gap Analysis",    desc: "Priority matrix of missing skills with curated course recommendations.",   href: "/features/skill-gap",             color: "#10B981" },
  { icon: Dna,       name: "Skill DNA",             desc: "Competency radar mapping leadership, creativity, and problem solving.",    href: "/features/skill-dna",             color: "#EC4899" },
  { icon: TrendingUp,name: "Salary Predictor",      desc: "3 and 5-year salary projections with per-skill impact breakdowns.",       href: "/features/salary-predictor",      color: "#F59E0B" },
  { icon: Briefcase, name: "Job Center",            desc: "AI-curated matching engine with ATS-compatibility and keyword overlap.",   href: "/features/job-center",            color: "#6366F1" },
  { icon: BookOpen,  name: "Learning Hub",          desc: "Personalized weekly course plans targeting your exact skill gaps.",        href: "/features/learning-hub",          color: "#14B8A6" },
  { icon: BarChart3, name: "Analytics",             desc: "Career growth timeline, ATS history, and interview completion charts.",   href: "/features/analytics",             color: "#F97316" },
];

const STATS = [
  { value: 96, suffix: "%",  label: "Average ATS score improvement",   icon: Target },
  { value: 3,  suffix: "×",  label: "More interview callbacks",         icon: Trophy },
  { value: 50, suffix: "K+", label: "Careers accelerated",              icon: Users },
  { value: 24, suffix: "K",  label: "Average salary increase ($)",      icon: TrendingUp },
];

const ASPIRATION_LOGOS = [
  "Google", "Stripe", "Microsoft", "Vercel", "OpenAI",
  "Amazon", "Linear", "Notion", "Meta", "Apple", "Figma", "Shopify",
  "Google", "Stripe", "Microsoft", "Vercel", "OpenAI",
  "Amazon", "Linear", "Notion", "Meta", "Apple", "Figma", "Shopify",
];

const SALARY_DATA = [
  { year: "2020", base: 72,  potential: 80  },
  { year: "2021", base: 80,  potential: 95  },
  { year: "2022", base: 95,  potential: 112 },
  { year: "2023", base: 108, potential: 128 },
  { year: "2024", base: 128, potential: 148 },
  { year: "2025", base: 148, potential: 172 },
];

const TESTIMONIALS = [
  {
    quote: "I uploaded my resume once. Within 48 hours I had 3 interview callbacks from companies I actually wanted. Hirevix is not a tool — it's a career operating system.",
    name: "Aryan Mehta",
    title: "Software Engineer → Staff Engineer at Stripe",
    company: "Stripe",
    rating: 5,
  },
  {
    quote: "The ATS optimization alone was worth it. My application response rate went from 4% to 38% in two weeks. The interview simulator sealed the deal.",
    name: "Sarah Chen",
    title: "Data Analyst → Senior at Google",
    company: "Google",
    rating: 5,
  },
  {
    quote: "Career switched from finance to product after 7 years. Hirevix mapped my exact skill gaps, built my learning path, and predicted my new salary to within 2%. Mind-blowing.",
    name: "Marcus Williams",
    title: "Finance Manager → PM at Vercel",
    company: "Vercel",
    rating: 5,
  },
];

const PRICING_TIERS = [
  {
    name: "Free",
    price: 0,
    desc: "Everything you need to get started",
    features: ["1 resume upload", "ATS score", "Basic skill analysis", "3 interview sessions/mo", "Job matching", "Community access"],
    cta: "Start Free",
    href: "/login",
    highlight: false,
  },
  {
    name: "Pro",
    price: 19,
    desc: "The full AI Career Operating System",
    features: ["Unlimited uploads", "Deep resume optimization", "Full Skill DNA radar", "Unlimited interview sessions", "Priority job matching", "Learning roadmap", "Salary projections", "Career growth tracking", "Analytics dashboard"],
    cta: "Start Pro",
    href: "/login",
    highlight: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: null,
    desc: "For universities, institutes & companies",
    features: ["Everything in Pro", "White-labeling", "Bulk resume processing", "API access", "Custom integrations", "Dedicated account manager", "SLA guarantee", "GDPR-compliant infrastructure"],
    cta: "Contact Sales",
    href: "/enterprise",
    highlight: false,
  },
];

const FAQ_ITEMS = [
  {
    q: "How does the single-parse ecosystem work?",
    a: "You upload your resume once. Hirevix runs a Gemini OCR pass, extracts structured JSON, and persists it globally. Every module — interviews, salary, roadmap — reads from this shared context. No re-uploads. No re-analysis.",
  },
  {
    q: "What file formats are supported?",
    a: "We accept PDF, DOCX, TXT, RTF, and Markdown (.md) files. Our parser normalizes them all into a single canonical career profile JSON object.",
  },
  {
    q: "Is my resume data private?",
    a: "Yes. Your profile is stored encrypted at rest and in transit with per-user isolation. We never share parsed data with third parties. You can delete your account and all associated data at any time.",
  },
  {
    q: "How accurate is the salary prediction?",
    a: "Our model uses real-time market signals from tech job boards and adjusts for location, years of experience, specific skill stack, company type (startup vs enterprise), and industry vertical. Predictions are within ±8% for 80% of verified users.",
  },
  {
    q: "Can I use Hirevix for multiple career paths?",
    a: "Absolutely. The Career Intelligence Engine supports parallel career path analysis. You can explore adjacent roles, industry pivots, and skill-based transitions simultaneously.",
  },
  {
    q: "How does the Interview Arena work?",
    a: "You start a mock interview session with voice input. The AI conducts a realistic behavioral and technical interview, analyzes your answers for keyword density, speaking rate, clarity, and confidence — then gives detailed feedback per answer.",
  },
  {
    q: "What makes Hirevix different from ATS checkers?",
    a: "ATS checkers give you a score. Hirevix gives you an operating system. Resume analysis is one of nine deeply interconnected modules all powered by the same career intelligence object. It's the difference between a thermometer and a doctor.",
  },
  {
    q: "Do you offer a student discount?",
    a: "Yes. Students with a .edu email address get Pro access at 70% off. Visit /solutions/students to verify your student status.",
  },
];

/* ══════════════════════════════════════════════════════════
   PAGE COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function HomePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [billingAnnual, setBillingAnnual] = useState(true);

  const { ref: statsRef, visible: statsVisible } = useScrollReveal();
  const ats  = useCountUp(96, 1800, statsVisible);
  const resp = useCountUp(3,  1400, statsVisible);
  const accs = useCountUp(50, 1600, statsVisible);
  const sal  = useCountUp(24, 1500, statsVisible);
  const counters = [ats, resp, accs, sal];

  const processFile = async (f: File) => {
    router.push("/features/resume-intelligence");
  };
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) processFile(e.target.files[0]);
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="bg-surface-0 min-h-screen text-text-primary relative overflow-x-hidden">
      <Navbar />

      {/* ════════════════════════════════════════════════════
          HERO
          ════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen pt-28 pb-40 flex flex-col justify-center overflow-hidden">
        <AnimatedMeshBackground intensity="medium" tint="burgundy" showGrid showNoise showParticles particleCount={22} />

        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 xl:gap-20 items-center">

            {/* ── Left Column ── */}
            <div className="lg:col-span-6 flex flex-col gap-8">
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASING }}
              >
                <div
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full"
                  style={{ background: "rgba(122,27,62,0.12)", border: "1px solid rgba(196,72,110,0.25)" }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles size={12} className="text-burgundy-light" />
                  </motion.div>
                  <span className="text-[11px] font-black uppercase tracking-[0.12em] text-burgundy-light">
                    AI Career Operating System
                  </span>
                  <span className="text-[9px] text-text-faint border-l border-white/10 pl-2.5">
                    Powered by Gemini
                  </span>
                </div>
              </motion.div>

              {/* Headline */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: EASING }}
              >
                <h1
                  className="font-display font-bold tracking-tight leading-[0.93] text-text-primary"
                  style={{ fontSize: "clamp(3rem, 6.5vw, 5.5rem)" }}
                >
                  Your career,
                  <br />
                  <span className="text-gradient">orchestrated</span>
                  <br />
                  by AI.
                </h1>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: EASING }}
                className="text-body-lg text-text-secondary max-w-[520px] leading-relaxed"
              >
                Upload your resume once. Watch nine AI modules activate — analyzing, optimizing, and guiding every dimension of your career in real time.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34, ease: EASING }}
                className="flex flex-wrap gap-3"
              >
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-primary flex items-center gap-2.5 !text-[14px] !px-7 !py-4"
                >
                  <Upload size={15} />
                  Upload Resume — Free
                </motion.button>
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept=".pdf,.docx,.doc,.txt,.rtf,.md"
                  onChange={handleUpload}
                />
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-secondary flex items-center gap-2.5 !text-[14px] !px-7 !py-4"
                  onClick={() => router.push("/features")}
                >
                  <Play size={13} className="fill-current" />
                  Watch Demo
                </motion.button>
              </motion.div>

              {/* Trust signals */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex items-center gap-4"
              >
                <div className="flex -space-x-2">
                  {["SA", "MC", "RK", "LP", "TN"].map((init, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full border-2 border-surface-0 flex items-center justify-center text-[8px] font-black text-white"
                      style={{ background: `hsl(${340 + i * 15}, 60%, ${38 + i * 5}%)`, zIndex: 5 - i }}
                    >
                      {init}
                    </div>
                  ))}
                </div>
                <div className="text-[11px] text-text-muted">
                  <span className="text-text-primary font-bold">50,000+</span> professionals trust Hirevix
                </div>
                <div className="flex items-center gap-0.5">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={10} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
              </motion.div>

              {/* Stats strip */}
              <motion.div
                ref={statsRef as React.RefObject<HTMLDivElement>}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55, ease: EASING }}
                className="grid grid-cols-4 gap-4 pt-7 mt-1"
                style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
              >
                {STATS.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <div key={i} className="flex flex-col gap-1">
                      <div className="flex items-baseline gap-0.5">
                        <span className="font-display font-black text-white leading-none" style={{ fontSize: "1.6rem" }}>
                          {counters[i]}
                        </span>
                        <span className="font-black text-burgundy-light text-[1rem]">{s.suffix}</span>
                      </div>
                      <span className="text-[9px] text-text-faint leading-tight">{s.label}</span>
                    </div>
                  );
                })}
              </motion.div>
            </div>

            {/* ── Right Column: Live Workspace Preview ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: EASING }}
              className="lg:col-span-6 relative"
            >
              <div className="relative px-10 pb-24 pt-6">
                <HeroWorkspacePreview />
              </div>
            </motion.div>
          </div>

          {/* ── Scroll indicator ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="absolute bottom-[-60px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-[9px] uppercase tracking-[0.16em] text-text-faint">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown size={14} className="text-text-faint" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          TRUSTED BY (ASPIRATIONAL LOGOS + STATS)
          ════════════════════════════════════════════════════ */}
      <section className="py-10 relative" style={{ borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)", background: "rgba(14,14,19,0.5)" }}>
        <div className="section-container mb-6">
          <RevealBlock>
            <p className="text-center text-[10px] font-black uppercase tracking-[0.18em] text-text-faint">
              Hirevix users get hired at
            </p>
          </RevealBlock>
        </div>
        <div className="overflow-hidden relative">
          <div className="flex gap-16 animate-marquee whitespace-nowrap" style={{ willChange: "transform" }}>
            {ASPIRATION_LOGOS.map((b, i) => (
              <span
                key={i}
                className="text-[13px] font-black tracking-[0.25em] uppercase text-text-faint hover:text-text-muted transition-colors cursor-default"
              >
                {b}
              </span>
            ))}
          </div>
          {/* Fade edges */}
          <div className="absolute inset-y-0 left-0 w-24 pointer-events-none" style={{ background: "linear-gradient(to right, rgba(14,14,19,0.9), transparent)" }} />
          <div className="absolute inset-y-0 right-0 w-24 pointer-events-none" style={{ background: "linear-gradient(to left, rgba(14,14,19,0.9), transparent)" }} />
        </div>

        {/* Achievement stats */}
        <div className="section-container mt-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Average ATS improvement",  value: "+68%",  sub: "across all uploads",          color: "#C4486E" },
              { label: "Interview success rate",    value: "3×",   sub: "more callbacks on average",    color: "#10B981" },
              { label: "Salary negotiation wins",   value: "91%",  sub: "of Pro users negotiate up",    color: "#F59E0B" },
              { label: "Time to first interview",   value: "11d",  sub: "median from upload to offer",  color: "#0EA5E9" },
            ].map((stat, i) => (
              <RevealBlock key={i} delay={i * 0.08}>
                <div
                  className="card-glass rounded-2xl p-5 flex flex-col gap-1.5 hover-lift"
                  style={{ border: "1px solid rgba(255,255,255,0.055)" }}
                >
                  <div className="font-display font-black leading-none" style={{ fontSize: "2rem", color: stat.color }}>
                    {stat.value}
                  </div>
                  <div className="text-[12px] font-semibold text-text-primary">{stat.label}</div>
                  <div className="text-[10px] text-text-faint">{stat.sub}</div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          HOW HIREVIX WORKS
          ════════════════════════════════════════════════════ */}
      <section className="relative py-28 lg:py-40 overflow-hidden" style={{ background: "#0B0B0F" }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(122,27,62,0.10) 0%, transparent 60%)" }}
        />
        <div className="section-container relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <RevealBlock>
              <div className="eyebrow eyebrow-burgundy mb-4">
                <span className="w-4 h-px bg-burgundy-light inline-block mr-2" />
                Workflow
                <span className="w-4 h-px bg-burgundy-light inline-block ml-2" />
              </div>
            </RevealBlock>
            <RevealBlock delay={0.08}>
              <h2
                className="font-display font-bold text-text-primary mb-5 leading-tight"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
              >
                From upload to{" "}
                <span className="text-gradient">full intelligence</span>{" "}
                in seconds.
              </h2>
            </RevealBlock>
            <RevealBlock delay={0.14}>
              <p className="text-body text-text-muted">
                One resume upload activates an entire AI operating system. Every module reads from the same parsed career object — zero redundant work.
              </p>
            </RevealBlock>
          </div>
          <HowItWorksTimeline />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          CAREER INTELLIGENCE (NARRATIVE SECTION)
          ════════════════════════════════════════════════════ */}
      <section className="relative py-28 lg:py-40 overflow-hidden">
        <AnimatedMeshBackground intensity="subtle" tint="burgundy" showGrid={false} showNoise showParticles={false} />
        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <RevealBlock>
                <div className="eyebrow eyebrow-burgundy mb-6">
                  <span className="w-4 h-px bg-burgundy-light inline-block mr-2" />
                  Career Intelligence Object
                </div>
              </RevealBlock>
              <RevealBlock delay={0.08}>
                <h2
                  className="font-display font-bold text-text-primary mb-6 leading-tight"
                  style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
                >
                  One AI brain.
                  <br />
                  <span className="text-gradient">Everything connected.</span>
                </h2>
              </RevealBlock>
              <RevealBlock delay={0.14}>
                <p className="text-body-lg text-text-muted leading-relaxed mb-8">
                  Hirevix doesn&apos;t analyze your resume — it creates a living Career Intelligence Object from it. This canonical JSON object becomes the single source of truth that powers every module automatically.
                </p>
              </RevealBlock>
              <RevealBlock delay={0.20}>
                <div className="flex flex-col gap-4">
                  {[
                    { label: "Single Parse Architecture", desc: "Zero redundant AI calls. Upload once, power everything.", icon: Zap,     color: "#C4486E" },
                    { label: "Real-time Updates",          desc: "Every edit to your profile ripples across all modules.", icon: Brain,   color: "#8B5CF6" },
                    { label: "Cross-module Intelligence",  desc: "Interview feedback improves job matches. Skills update courses.", icon: Sparkles, color: "#0EA5E9" },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div key={i} className="flex items-start gap-4">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                          style={{ background: item.color + "15", border: `1px solid ${item.color}28` }}
                        >
                          <Icon size={18} style={{ color: item.color }} />
                        </div>
                        <div>
                          <div className="text-[13px] font-bold text-text-primary mb-0.5">{item.label}</div>
                          <div className="text-body-sm text-text-muted">{item.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </RevealBlock>
            </div>

            {/* Right: Career Object JSON mock */}
            <RevealBlock delay={0.12} direction="right">
              <div
                className="card-premium rounded-3xl p-6 font-mono text-[11px] leading-relaxed relative overflow-hidden"
                style={{
                  boxShadow: "0 0 80px rgba(122,27,62,0.12), 0 8px 40px rgba(0,0,0,0.4)",
                  border: "1px solid rgba(196,72,110,0.18)",
                }}
              >
                {/* Terminal header */}
                <div className="flex items-center gap-2 mb-5 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  <span className="ml-3 text-[9px] text-text-faint uppercase tracking-widest">career_intelligence.json</span>
                </div>
                <pre className="text-text-muted overflow-hidden" style={{ whiteSpace: "pre-wrap" }}>
                  {"{\n"}
                  {"  "}<span className="text-burgundy-light">&quot;profile&quot;</span>{": {\n"}
                  {"    "}<span className="text-text-secondary">&quot;name&quot;</span>{": "}<span className="text-emerald-400">&quot;Alex Johnson&quot;</span>{",\n"}
                  {"    "}<span className="text-text-secondary">&quot;role&quot;</span>{": "}<span className="text-emerald-400">&quot;Senior Engineer&quot;</span>{",\n"}
                  {"    "}<span className="text-text-secondary">&quot;yoe&quot;</span>{": "}<span className="text-amber-400">6</span>{",\n"}
                  {"    "}<span className="text-text-secondary">&quot;location&quot;</span>{": "}<span className="text-emerald-400">&quot;San Francisco&quot;</span>{"\n"}
                  {"  },\n"}
                  {"  "}<span className="text-burgundy-light">&quot;intelligence&quot;</span>{": {\n"}
                  {"    "}<span className="text-text-secondary">&quot;ats_score&quot;</span>{": "}<span className="text-amber-400">96</span>{",\n"}
                  {"    "}<span className="text-text-secondary">&quot;career_score&quot;</span>{": "}<span className="text-amber-400">87</span>{",\n"}
                  {"    "}<span className="text-text-secondary">&quot;salary_now&quot;</span>{": "}<span className="text-amber-400">128000</span>{",\n"}
                  {"    "}<span className="text-text-secondary">&quot;salary_3yr&quot;</span>{": "}<span className="text-amber-400">172000</span>{"\n"}
                  {"  },\n"}
                  {"  "}<span className="text-burgundy-light">&quot;modules_active&quot;</span>{": "}<span className="text-sky-400">[</span>{"\n"}
                  {"    "}<span className="text-emerald-400">&quot;resume&quot;</span>{", "}<span className="text-emerald-400">&quot;career&quot;</span>{", "}<span className="text-emerald-400">&quot;interview&quot;</span>{",\n"}
                  {"    "}<span className="text-emerald-400">&quot;jobs&quot;</span>{", "}<span className="text-emerald-400">&quot;learning&quot;</span>{", "}<span className="text-emerald-400">&quot;analytics&quot;</span>{"\n"}
                  {"  "}<span className="text-sky-400">]</span>{"\n"}
                  {"}"}
                </pre>
                {/* Animated scanning line */}
                <motion.div
                  className="absolute left-0 right-0 h-px pointer-events-none"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(196,72,110,0.5), transparent)" }}
                  animate={{ top: ["10%", "90%", "10%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          PLATFORM ECOSYSTEM
          ════════════════════════════════════════════════════ */}
      <section className="relative py-28 lg:py-40 overflow-hidden" style={{ background: "#08080A" }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(122,27,62,0.08) 0%, transparent 70%)" }}
        />
        <div className="section-container relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <RevealBlock>
              <div className="eyebrow eyebrow-burgundy mb-4">
                <span className="w-4 h-px bg-burgundy-light inline-block mr-2" />
                Platform Ecosystem
                <span className="w-4 h-px bg-burgundy-light inline-block ml-2" />
              </div>
            </RevealBlock>
            <RevealBlock delay={0.08}>
              <h2
                className="font-display font-bold text-text-primary mb-5"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
              >
                Nine modules.{" "}
                <span className="text-gradient">One pipeline.</span>
              </h2>
            </RevealBlock>
            <RevealBlock delay={0.14}>
              <p className="text-body text-text-muted">
                Every module reads the same parsed career object. Hover any node to see how it connects.
              </p>
            </RevealBlock>
          </div>
          <RevealBlock delay={0.1}>
            <EcosystemOrbit className="max-w-[560px] mx-auto" />
          </RevealBlock>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          9 FEATURES GRID
          ════════════════════════════════════════════════════ */}
      <section className="relative py-28 lg:py-40 overflow-hidden">
        <div className="section-container relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <RevealBlock>
              <h2
                className="font-display font-bold text-text-primary mb-5"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
              >
                Everything your career
                <br />
                <span className="text-gradient">needs to accelerate.</span>
              </h2>
            </RevealBlock>
            <RevealBlock delay={0.08}>
              <p className="text-body text-text-muted">
                Upload once. Every module activates automatically — powered by the same AI brain.
              </p>
            </RevealBlock>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <RevealBlock key={i} delay={i * 0.055} direction="up">
                  <Link href={f.href} className="no-underline group block h-full">
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.28, ease: EASING }}
                      className="card-glass rounded-3xl p-7 flex flex-col gap-4 h-full relative overflow-hidden"
                      style={{ border: "1px solid rgba(255,255,255,0.055)" }}
                    >
                      {/* Accent glow */}
                      <div
                        className="absolute -top-10 -right-10 w-28 h-28 rounded-full blur-[60px] transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                        style={{ background: f.color + "30" }}
                      />
                      <div
                        className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full blur-[50px] transition-opacity duration-500 opacity-0 group-hover:opacity-60"
                        style={{ background: f.color + "20" }}
                      />

                      {/* Content */}
                      <div className="relative z-10 flex items-start gap-4">
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300"
                          style={{
                            background: f.color + "16",
                            border: `1px solid ${f.color}30`,
                          }}
                        >
                          <Icon size={20} style={{ color: f.color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-heading font-bold text-[14px] text-text-primary mb-1.5 leading-tight">
                            {f.name}
                          </h3>
                          <p className="text-[12px] text-text-muted leading-relaxed">{f.desc}</p>
                        </div>
                      </div>
                      <div className="relative z-10 flex items-center gap-1 text-[10px] font-bold mt-auto" style={{ color: f.color }}>
                        Explore module{" "}
                        <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform duration-200" />
                      </div>
                    </motion.div>
                  </Link>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          CAREER GROWTH (SALARY CHART)
          ════════════════════════════════════════════════════ */}
      <section className="relative py-28 lg:py-40 overflow-hidden" style={{ background: "#0B0B0F" }}>
        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <RevealBlock>
                <div className="eyebrow eyebrow-burgundy mb-6">
                  <span className="w-4 h-px bg-burgundy-light inline-block mr-2" />
                  Salary Intelligence
                </div>
              </RevealBlock>
              <RevealBlock delay={0.08}>
                <h2
                  className="font-display font-bold text-text-primary mb-5 leading-tight"
                  style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
                >
                  See your salary
                  <br />
                  <span className="text-gradient">trajectory unfold.</span>
                </h2>
              </RevealBlock>
              <RevealBlock delay={0.14}>
                <p className="text-body-lg text-text-muted mb-8">
                  AI models 3 and 5-year salary projections from your skill stack, location, experience, and industry. See exactly which skills unlock the biggest salary jumps.
                </p>
              </RevealBlock>
              <RevealBlock delay={0.2}>
                <div className="flex flex-col gap-4">
                  {[
                    { val: "$148K", label: "Projected 2025 salary",    color: "#C4486E" },
                    { val: "+24K",  label: "Salary boost from Pro skills", color: "#10B981" },
                    { val: "±8%",   label: "Prediction accuracy",      color: "#F59E0B" },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="font-display font-black text-[1.5rem]" style={{ color: s.color }}>{s.val}</div>
                      <div className="text-[12px] text-text-muted">{s.label}</div>
                    </div>
                  ))}
                </div>
              </RevealBlock>
            </div>

            {/* Chart */}
            <RevealBlock delay={0.15} direction="right">
              <div
                className="card-glass rounded-3xl p-7"
                style={{
                  border: "1px solid rgba(255,255,255,0.06)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-[12px] font-bold text-text-primary">Salary Trajectory</div>
                    <div className="text-[10px] text-text-muted">With Hirevix skill optimization</div>
                  </div>
                  <div className="flex items-center gap-4 text-[9px]">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-px bg-text-muted" />
                      <span className="text-text-faint">Market</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-px bg-burgundy-light" />
                      <span className="text-burgundy-light">Optimized</span>
                    </div>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={SALARY_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="potGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C4486E" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#C4486E" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="baseGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.08)" stopOpacity={1} />
                        <stop offset="100%" stopColor="rgba(255,255,255,0)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="year" tick={{ fill: "#44444E", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#44444E", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}K`} />
                    <Tooltip
                      contentStyle={{ background: "rgba(14,14,19,0.95)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, fontSize: 11, color: "#F5F5F7" }}
                      formatter={(value: number) => [`$${value}K`, ""]}
                    />
                    <Area type="monotone" dataKey="base"      stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} fill="url(#baseGrad)" />
                    <Area type="monotone" dataKey="potential" stroke="#C4486E"               strokeWidth={2}   fill="url(#potGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          INTERVIEW ARENA
          ════════════════════════════════════════════════════ */}
      <section className="relative py-28 lg:py-40 overflow-hidden">
        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Visual */}
            <RevealBlock delay={0.06} direction="left">
              <div
                className="card-glass rounded-3xl p-8 relative overflow-hidden"
                style={{ border: "1px solid rgba(14,165,233,0.18)", boxShadow: "0 0 60px rgba(14,165,233,0.08)" }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(14,165,233,0.14)", border: "1px solid rgba(14,165,233,0.24)" }}
                  >
                    <Mic size={18} className="text-sky-400" />
                  </div>
                  <div>
                    <div className="text-[12px] font-bold text-text-primary">Interview Arena — Live Session</div>
                    <div className="text-[10px] text-text-muted">Behavioral round · 14:32 elapsed</div>
                  </div>
                  <div
                    className="ml-auto w-2 h-2 rounded-full bg-red-400"
                    style={{ boxShadow: "0 0 8px rgba(248,113,113,0.7)", animation: "breathe 2s ease-in-out infinite" }}
                  />
                </div>

                {/* Waveform */}
                <div className="flex items-center justify-center gap-[3px] h-16 mb-6">
                  {Array.from({ length: 40 }).map((_, i) => {
                    const h = 8 + Math.sin(i * 0.7) * 18 + Math.random() * 8;
                    return (
                      <motion.div
                        key={i}
                        className="rounded-full"
                        style={{
                          width: 3,
                          background: i > 15 && i < 30 ? "#38BDF8" : "rgba(56,189,248,0.25)",
                        }}
                        animate={{ height: [h, h * 0.4, h] }}
                        transition={{ duration: 0.5 + Math.random() * 0.5, delay: i * 0.04, repeat: Infinity, repeatType: "mirror" }}
                      />
                    );
                  })}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: "Clarity",    val: 88, color: "#38BDF8" },
                    { label: "Keywords",   val: 76, color: "#10B981" },
                    { label: "Confidence", val: 92, color: "#C4486E" },
                  ].map((m, i) => (
                    <div key={i} className="flex flex-col gap-1.5">
                      <div className="flex justify-between text-[9px]">
                        <span className="text-text-muted">{m.label}</span>
                        <span className="font-bold" style={{ color: m.color }}>{m.val}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${m.val}%`, background: m.color }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className="rounded-xl p-3 text-[10px] text-text-muted"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <span className="text-sky-400 font-bold">AI Feedback:</span> Strong STAR structure. Consider quantifying the business impact in your outcome statement — increases answer score by ~15%.
                </div>
              </div>
            </RevealBlock>

            {/* Text */}
            <div>
              <RevealBlock>
                <div className="eyebrow eyebrow-burgundy mb-6">
                  <span className="w-4 h-px bg-burgundy-light inline-block mr-2" />
                  Interview Arena
                </div>
              </RevealBlock>
              <RevealBlock delay={0.08}>
                <h2
                  className="font-display font-bold text-text-primary mb-5 leading-tight"
                  style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
                >
                  Practice until the{" "}
                  <span className="text-gradient">real thing feels easy.</span>
                </h2>
              </RevealBlock>
              <RevealBlock delay={0.14}>
                <p className="text-body-lg text-text-muted mb-8">
                  Voice-enabled mock interview loops with real-time AI feedback. The AI conducts behavioral and technical rounds, scores keyword density, speaking rate, confidence, and STAR framework adherence.
                </p>
              </RevealBlock>
              <RevealBlock delay={0.2}>
                <div className="flex flex-col gap-3">
                  {[
                    "Voice-enabled live sessions with transcription",
                    "Per-answer scoring and detailed improvement suggestions",
                    "Industry-specific question banks (50K+ questions)",
                    "Interview history tracking and performance trends",
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={15} className="text-emerald-400 mt-0.5 shrink-0" />
                      <span className="text-body-sm text-text-muted">{point}</span>
                    </div>
                  ))}
                </div>
              </RevealBlock>
              <RevealBlock delay={0.26}>
                <div className="mt-8">
                  <Link href="/features/interview-arena" className="btn-primary inline-flex items-center gap-2 no-underline !text-[13px]">
                    <Mic size={14} />
                    Start Interview Practice
                  </Link>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          TRUST PILLARS
          ════════════════════════════════════════════════════ */}
      <section className="relative py-20 overflow-hidden" style={{ background: "#0B0B0F", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="section-container">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "Enterprise-grade privacy", desc: "All resume data is encrypted at rest and in transit. Per-user Firestore isolation. GDPR-compliant. You can delete everything at any time.", color: "#C4486E" },
              { icon: Zap,    title: "Real-time intelligence",   desc: "Analysis results update live as you edit. ATS scores, salary estimates, and skill gaps reflect every change instantly — no refresh needed.", color: "#10B981" },
              { icon: Globe,  title: "Global market signals",    desc: "Salary and job match data from 40+ countries and 200+ cities. Location-aware projections built directly into your career intelligence object.", color: "#0EA5E9" },
            ].map((p, i) => {
              const Icon = p.icon;
              return (
                <RevealBlock key={i} delay={i * 0.08}>
                  <div
                    className="card-glass rounded-3xl p-8 flex flex-col gap-5 hover-lift group"
                    style={{ border: "1px solid rgba(255,255,255,0.055)" }}
                  >
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center"
                      style={{ background: p.color + "14", border: `1px solid ${p.color}28` }}
                    >
                      <Icon size={22} style={{ color: p.color }} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-[15px] text-text-primary mb-2">{p.title}</h3>
                      <p className="text-body-sm text-text-muted leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          TESTIMONIALS
          ════════════════════════════════════════════════════ */}
      <section className="relative py-28 lg:py-40 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(122,27,62,0.06) 0%, transparent 70%)" }}
        />
        <div className="section-container relative z-10">
          <div className="text-center max-w-xl mx-auto mb-16">
            <RevealBlock>
              <h2
                className="font-display font-bold text-text-primary mb-4"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Real careers.{" "}
                <span className="text-gradient">Real results.</span>
              </h2>
            </RevealBlock>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <RevealBlock key={i} delay={i * 0.09}>
                <div
                  className="card-glass rounded-3xl p-8 flex flex-col gap-5 h-full hover-lift"
                  style={{ border: "1px solid rgba(255,255,255,0.055)" }}
                >
                  {/* Stars */}
                  <div className="flex gap-1">
                    {Array(t.rating).fill(0).map((_, j) => (
                      <Star key={j} size={12} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-body-sm text-text-secondary leading-relaxed flex-1">&quot;{t.quote}&quot;</p>
                  <div className="flex items-center gap-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1.25rem" }}>
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-[11px] text-white shrink-0"
                      style={{ background: "linear-gradient(135deg, #7A1B3E, #C4486E)" }}
                    >
                      {t.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <div className="text-[12px] font-bold text-text-primary">{t.name}</div>
                      <div className="text-[10px] text-text-muted">{t.title}</div>
                    </div>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          PRICING
          ════════════════════════════════════════════════════ */}
      <section id="pricing" className="relative py-28 lg:py-40 overflow-hidden" style={{ background: "#0B0B0F" }}>
        <div className="section-container relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <RevealBlock>
              <h2
                className="font-display font-bold text-text-primary mb-5"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
              >
                Simple, transparent{" "}
                <span className="text-gradient">pricing.</span>
              </h2>
            </RevealBlock>
            {/* Annual toggle */}
            <RevealBlock delay={0.08}>
              <div className="flex items-center justify-center gap-3 mt-6">
                <span className={`text-[12px] font-medium transition-colors ${!billingAnnual ? "text-text-primary" : "text-text-faint"}`}>Monthly</span>
                <button
                  onClick={() => setBillingAnnual(!billingAnnual)}
                  className="relative w-11 h-6 rounded-full transition-colors duration-300"
                  style={{ background: billingAnnual ? "rgba(122,27,62,0.70)" : "rgba(255,255,255,0.10)" }}
                >
                  <motion.div
                    animate={{ x: billingAnnual ? 20 : 2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="absolute top-1 w-4 h-4 rounded-full bg-white"
                  />
                </button>
                <span className={`text-[12px] font-medium transition-colors ${billingAnnual ? "text-text-primary" : "text-text-faint"}`}>
                  Annual <span className="text-emerald-400 font-bold">−30%</span>
                </span>
              </div>
            </RevealBlock>
          </div>

          <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {PRICING_TIERS.map((tier, i) => (
              <RevealBlock key={i} delay={i * 0.08}>
                <div
                  className={`rounded-3xl p-8 flex flex-col gap-6 h-full relative overflow-hidden ${tier.highlight ? "" : "card-glass"}`}
                  style={{
                    background: tier.highlight
                      ? "linear-gradient(145deg, rgba(122,27,62,0.22) 0%, rgba(90,18,48,0.14) 100%)"
                      : undefined,
                    border: tier.highlight ? "1px solid rgba(196,72,110,0.35)" : "1px solid rgba(255,255,255,0.055)",
                    boxShadow: tier.highlight ? "0 0 60px rgba(122,27,62,0.18), 0 8px 40px rgba(0,0,0,0.4)" : undefined,
                  }}
                >
                  {tier.badge && (
                    <div className="absolute top-5 right-5">
                      <span className="tag text-[9px]">{tier.badge}</span>
                    </div>
                  )}
                  {tier.highlight && (
                    <div
                      className="absolute top-0 left-10 right-10 h-px"
                      style={{ background: "linear-gradient(90deg, transparent, rgba(196,72,110,0.8), transparent)" }}
                    />
                  )}
                  <div>
                    <div className="text-[11px] font-black uppercase tracking-[0.12em] text-text-muted mb-2">{tier.name}</div>
                    <div className="flex items-baseline gap-1 mb-1">
                      {tier.price !== null ? (
                        <>
                          <span className="font-display font-black text-white" style={{ fontSize: "2.5rem" }}>
                            ${billingAnnual ? Math.round(tier.price * 0.7) : tier.price}
                          </span>
                          <span className="text-text-muted text-[12px]">/mo</span>
                        </>
                      ) : (
                        <span className="font-display font-black text-white" style={{ fontSize: "2rem" }}>Custom</span>
                      )}
                    </div>
                    <p className="text-[12px] text-text-muted">{tier.desc}</p>
                  </div>

                  <ul className="flex flex-col gap-2.5 flex-1">
                    {tier.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2.5">
                        <CheckCircle2 size={13} className={tier.highlight ? "text-burgundy-light" : "text-emerald-400"} />
                        <span className="text-[12px] text-text-secondary">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={tier.href}
                    className={`${tier.highlight ? "btn-primary" : "btn-secondary"} text-center no-underline !text-[13px] !py-3`}
                  >
                    {tier.cta}
                  </Link>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FAQ
          ════════════════════════════════════════════════════ */}
      <section className="relative py-28 lg:py-40 overflow-hidden">
        <div className="section-container relative z-10 max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <RevealBlock>
              <h2
                className="font-display font-bold text-text-primary mb-4"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Common questions
              </h2>
            </RevealBlock>
          </div>
          <div className="flex flex-col gap-2">
            {FAQ_ITEMS.map((item, i) => (
              <RevealBlock key={i} delay={i * 0.04}>
                <motion.div
                  className="card-glass rounded-2xl overflow-hidden"
                  style={{ border: "1px solid rgba(255,255,255,0.055)" }}
                  animate={{ borderColor: openFaq === i ? "rgba(196,72,110,0.28)" : "rgba(255,255,255,0.055)" }}
                  transition={{ duration: 0.3 }}
                >
                  <button
                    className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="text-[13px] font-semibold text-text-primary pr-6">{item.q}</span>
                    <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0">
                      <ChevronDown size={16} className="text-text-muted" />
                    </motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASING }}
                        style={{ overflow: "hidden" }}
                      >
                        <div className="px-5 pb-5 text-body-sm text-text-muted leading-relaxed" style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1rem" }}>
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FINAL CTA
          ════════════════════════════════════════════════════ */}
      <section className="relative py-28 lg:py-40 overflow-hidden text-center" style={{ background: "#0B0B0F" }}>
        <AnimatedMeshBackground intensity="strong" tint="burgundy" showGrid={false} showNoise showParticles particleCount={30} />
        <div className="section-container relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-8">
          <RevealBlock>
            <div className="tag">Start today — it&apos;s free</div>
          </RevealBlock>
          <RevealBlock delay={0.08}>
            <h2
              className="font-display font-bold text-text-primary leading-tight"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
            >
              Your next role starts with{" "}
              <span className="text-gradient">one upload.</span>
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.14}>
            <p className="text-body-lg text-text-muted max-w-[480px]">
              Join 50,000+ professionals who use Hirevix to turn their resume into an AI-powered career strategy.
            </p>
          </RevealBlock>
          <RevealBlock delay={0.20}>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => fileInputRef.current?.click()}
                className="btn-primary flex items-center gap-2.5 !text-[15px] !px-8 !py-4"
              >
                <Upload size={16} />
                Upload Resume — Free
              </motion.button>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link href="/pricing" className="btn-secondary flex items-center gap-2 no-underline !text-[15px] !px-8 !py-4">
                  View Pricing
                  <ArrowRight size={14} />
                </Link>
              </motion.div>
            </div>
          </RevealBlock>
        </div>
      </section>

      <Footer />
    </div>
  );
}
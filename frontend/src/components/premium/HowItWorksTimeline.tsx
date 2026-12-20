"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Upload, Scan, Zap, Brain, LayoutDashboard, TrendingUp
} from "lucide-react";

const STEPS = [
  {
    step: "01",
    icon: Upload,
    title: "Upload Resume",
    subtitle: "One file. Any format.",
    desc: "Drop a PDF, DOCX, TXT, or Markdown file. Our ingestion layer normalizes everything to a canonical career object instantly.",
    color: "#5F4A8B",
    bg: "rgba(196,72,110,0.10)",
    border: "rgba(196,72,110,0.22)",
  },
  {
    step: "02",
    icon: Scan,
    title: "OCR & Parsing",
    subtitle: "Hirevix. AI extracts everything.",
    desc: "Hirevix. Vision Engine performs deep OCR, extracting every skill, role, metric, and achievement into structured JSON with 99.2% accuracy.",
    color: "#5F4A8B",
    bg: "rgba(139,92,246,0.10)",
    border: "rgba(139,92,246,0.22)",
  },
  {
    step: "03",
    icon: Brain,
    title: "AI Analysis",
    subtitle: "Deep intelligence layer.",
    desc: "The Career Intelligence Engine runs 23 parallel analysis threads - ATS scoring, skill mapping, gap detection, salary modeling, and industry benchmarking.",
    color: "#0EA5E9",
    bg: "rgba(14,165,233,0.10)",
    border: "rgba(14,165,233,0.22)",
  },
  {
    step: "04",
    icon: LayoutDashboard,
    title: "Career Intelligence",
    subtitle: "Your AI operating system activates.",
    desc: "A unified Career Intelligence Object is created. This single source of truth powers every module - no re-uploads, no redundant AI calls.",
    color: "#C9A96E",
    bg: "rgba(201,169,110,0.10)",
    border: "rgba(201,169,110,0.22)",
  },
  {
    step: "05",
    icon: Zap,
    title: "All Modules Unlock",
    subtitle: "Nine workspaces, instantly ready.",
    desc: "Resume Intelligence, Interview Arena, Job Center, Skill DNA, Learning Hub, Analytics, Career Path, Salary Predictor, and Growth Tracker all come online.",
    color: "#10B981",
    bg: "rgba(16,185,129,0.10)",
    border: "rgba(16,185,129,0.22)",
  },
  {
    step: "06",
    icon: TrendingUp,
    title: "Continuous Growth",
    subtitle: "AI that evolves with you.",
    desc: "As your career progresses, the system re-analyzes, updates projections, surfaces new opportunities, and adapts every recommendation to your trajectory.",
    color: "#F97316",
    bg: "rgba(249,115,22,0.10)",
    border: "rgba(249,115,22,0.22)",
  },
];

function useIntersectionObserver(ref: React.RefObject<Element>, threshold = 0.2) {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return isVisible;
}

function StepNode({
  step, index, isLast
}: {
  step: typeof STEPS[number];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useIntersectionObserver(ref as React.RefObject<Element>, 0.25);
  const Icon = step.icon;
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative grid lg:grid-cols-[1fr_80px_1fr] gap-0 items-center ${!isEven ? "lg:[direction:rtl]" : ""}`}
    >
      {/* ── Content Card ── */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -40 : 40 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="lg:[direction:ltr]"
      >
        <div
          className="card-glass rounded-3xl p-7 group hover-lift"
          style={{
            border: `1px solid ${visible ? step.border : "rgba(255,255,255,0.055)"}`,
            boxShadow: visible ? `0 0 40px ${step.bg}, 0 4px 24px rgba(0,0,0,0.3)` : "0 4px 24px rgba(0,0,0,0.3)",
            transition: "border 0.6s ease, box-shadow 0.6s ease",
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center"
              style={{ background: step.bg, border: `1px solid ${step.border}` }}
            >
              <Icon size={20} style={{ color: step.color }} />
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.12em]" style={{ color: step.color }}>
                Step {step.step}
              </div>
              <div className="text-[11px] font-semibold text-text-muted">{step.subtitle}</div>
            </div>
          </div>
          <h3 className="font-heading font-bold text-[1.25rem] text-text-primary mb-2 leading-tight">
            {step.title}
          </h3>
          <p className="text-body-sm text-text-muted leading-relaxed">{step.desc}</p>
        </div>
      </motion.div>

      {/* ── Center Node ── */}
      <div className="hidden lg:flex flex-col items-center relative lg:[direction:ltr]">
        {/* Connector line above */}
        {index > 0 && (
          <div
            className="w-px flex-1 min-h-[40px]"
            style={{ background: `linear-gradient(to bottom, rgba(255,255,255,0.06), ${step.border})` }}
          />
        )}

        {/* Node circle */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={visible ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative z-10 my-2"
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center font-black text-sm font-numbers"
            style={{
              background: step.bg,
              border: `2px solid ${step.color}`,
              color: step.color,
              boxShadow: `0 0 24px ${step.bg}, 0 0 48px ${step.bg}`,
            }}
          >
            {step.step}
          </div>
          {/* Outer pulse ring */}
          {visible && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: `1px solid ${step.color}` }}
              animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
          )}
        </motion.div>

        {/* Connector line below */}
        {!isLast && (
          <div
            className="w-px flex-1 min-h-[40px]"
            style={{ background: `linear-gradient(to bottom, ${step.border}, rgba(255,255,255,0.06))` }}
          />
        )}
      </div>

      {/* ── Right spacer / decorative mini visual ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="hidden lg:flex items-center justify-center lg:[direction:ltr]"
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: step.bg, border: `1px solid ${step.border}` }}
        >
          <Icon size={28} style={{ color: step.color, opacity: 0.6 }} />
        </div>
      </motion.div>
    </div>
  );
}

export function HowItWorksTimeline() {
  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="flex flex-col gap-8">
        {STEPS.map((step, i) => (
          <StepNode key={step.step} step={step} index={i} isLast={i === STEPS.length - 1} />
        ))}
      </div>
    </div>
  );
}

export default HowItWorksTimeline;

"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  FileText, Brain, TrendingUp, Briefcase, Mic,
  BookOpen, BarChart3, CheckCircle2, Sparkles, Zap
} from "lucide-react";

/* ── Radar Chart ─────────────────────────────────────────── */
const RADAR_SKILLS = [
  { label: "Technical", value: 0.88 },
  { label: "Leadership", value: 0.72 },
  { label: "Communication", value: 0.81 },
  { label: "Problem Solving", value: 0.92 },
  { label: "Collaboration", value: 0.78 },
  { label: "Creativity", value: 0.65 },
];

function polarToCartesian(
  cx: number, cy: number, r: number, angleRad: number
) {
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}

function SkillRadar() {
  const size = 140;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size * 0.40;
  const n = RADAR_SKILLS.length;
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 800);
    return () => clearTimeout(t);
  }, []);

  const angles = RADAR_SKILLS.map((_, i) => -Math.PI / 2 + (2 * Math.PI * i) / n);

  const gridLevels = [0.33, 0.66, 1.0];
  const gridPolygons = gridLevels.map((level) =>
    angles.map((a) => polarToCartesian(cx, cy, maxR * level, a))
  );

  const dataPoints = angles.map((a, i) =>
    polarToCartesian(cx, cy, maxR * (animated ? RADAR_SKILLS[i].value : 0), a)
  );
  const dataPath = dataPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") + "Z";

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="text-[9px] font-bold uppercase tracking-widest text-text-muted mb-1">Skill DNA</div>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Grid */}
        {gridPolygons.map((pts, gi) => (
          <polygon
            key={gi}
            points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1"
          />
        ))}
        {/* Axes */}
        {angles.map((a, i) => {
          const outer = polarToCartesian(cx, cy, maxR, a);
          return (
            <line
              key={i}
              x1={cx} y1={cy} x2={outer.x} y2={outer.y}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          );
        })}
        {/* Data polygon */}
        <path
          d={dataPath}
          fill="rgba(16, 40, 68,0.22)"
          stroke="rgba(196,72,110,0.7)"
          strokeWidth="1.5"
          style={{ transition: "d 1.2s cubic-bezier(0.22,1,0.36,1)" }}
        />
        {/* Data points */}
        {dataPoints.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={2.5}
            fill="#3D66A8"
            stroke="rgba(196,72,110,0.4)"
            strokeWidth="3"
          />
        ))}
        {/* Labels */}
        {angles.map((a, i) => {
          const labelPt = polarToCartesian(cx, cy, maxR + 13, a);
          return (
            <text
              key={i}
              x={labelPt.x}
              y={labelPt.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="6"
              fill="rgba(255,255,255,0.40)"
              fontFamily="var(--font-general-sans), sans-serif"
            >
              {RADAR_SKILLS[i].label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

/* ── Career Score Ring ──────────────────────────────────── */
function CareerScoreRing({ score = 87 }: { score?: number }) {
  const r = 32;
  const circ = 2 * Math.PI * r;
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 600); return () => clearTimeout(t); }, []);
  const dash = animated ? circ * (score / 100) : 0;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative w-[88px] h-[88px] flex items-center justify-center">
        <svg className="absolute inset-0 -rotate-90" width="88" height="88" viewBox="0 0 88 88">
          <circle cx="44" cy="44" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
          <circle
            cx="44" cy="44" r={r}
            fill="none"
            stroke="url(#scoreGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ - dash}
            style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.22,1,0.36,1)" }}
          />
          <defs>
            <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#102844" />
              <stop offset="100%" stopColor="#3D66A8" />
            </linearGradient>
          </defs>
        </svg>
        <div className="flex flex-col items-center">
          <span className="text-xl font-black text-white font-numbers leading-none">{score}</span>
          <span className="text-[7px] font-bold uppercase tracking-wider text-text-muted">Career</span>
          <span className="text-[7px] font-bold uppercase tracking-wider text-text-muted">Score</span>
        </div>
      </div>
    </div>
  );
}

/* ── AI Thinking Indicator ──────────────────────────────── */
function AIThinking() {
  return (
    <motion.div
      className="flex items-center gap-2 px-3 py-2 rounded-xl"
      style={{ background: "rgba(16, 40, 68,0.10)", border: "1px solid rgba(16, 40, 68,0.20)" }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.6 }}
    >
      <div className="flex items-center gap-[3px]">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-burgundy-light"
            animate={{ scale: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.2, delay: i * 0.22, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>
      <span className="text-[9px] font-semibold text-burgundy-light whitespace-nowrap">AI analyzing profile…</span>
    </motion.div>
  );
}

/* ── ATS Progress Bar ──────────────────────────────────── */
function ATSBar({ label, value, delay = 0 }: { label: string; value: number; delay?: number }) {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 700 + delay); return () => clearTimeout(t); }, [delay]);
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <span className="text-[8px] font-medium text-text-muted">{label}</span>
        <span className="text-[8px] font-bold text-text-secondary">{value}%</span>
      </div>
      <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-burgundy to-burgundy-light"
          style={{
            width: animated ? `${value}%` : "0%",
            transition: `width 1.2s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

/* ── Job Match Cards ─────────────────────────────────────── */
const JOBS = [
  { company: "Stripe",   role: "Senior Engineer",      match: 96, color: "#635BFF" },
  { company: "Linear",   role: "Frontend Engineer",     match: 91, color: "#5E6AD2" },
  { company: "Vercel",   role: "Staff Engineer",        match: 88, color: "#F5F5F5" },
];

/* ── SVG Connection Lines ───────────────────────────────── */
function ConnectionLine({
  x1, y1, x2, y2, delay = 0
}: { x1: number; y1: number; x2: number; y2: number; delay?: number }) {
  return (
    <motion.line
      x1={x1} y1={y1} x2={x2} y2={y2}
      stroke="rgba(196,72,110,0.22)"
      strokeWidth="1"
      strokeDasharray="4 4"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.5, delay, ease: "easeInOut" }}
    />
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════════════════════ */
export function HeroWorkspacePreview({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 80, damping: 18, mass: 0.6 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Parallax transforms at different depths
  const layer1X = useTransform(springX, [-1, 1], [-8, 8]);
  const layer1Y = useTransform(springY, [-1, 1], [-5, 5]);
  const layer2X = useTransform(springX, [-1, 1], [-14, 14]);
  const layer2Y = useTransform(springY, [-1, 1], [-9, 9]);
  const layer3X = useTransform(springX, [-1, 1], [-4, 4]);
  const layer3Y = useTransform(springY, [-1, 1], [-3, 3]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(((e.clientX - rect.left) / rect.width  - 0.5) * 2);
    mouseY.set(((e.clientY - rect.top)  / rect.height - 0.5) * 2);
  };
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

  return (
    <div
      ref={containerRef}
      className={`relative w-full select-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1200px" }}
    >
      {/* ── SVG Connection lines (layer 0) ── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        viewBox="0 0 500 640"
        preserveAspectRatio="xMidYMid meet"
      >
        <ConnectionLine x1={250} y1={160} x2={120} y2={290} delay={1.2} />
        <ConnectionLine x1={250} y1={160} x2={390} y2={270} delay={1.4} />
        <ConnectionLine x1={250} y1={160} x2={250} y2={400} delay={1.6} />
        <ConnectionLine x1={120} y1={290} x2={250} y2={400} delay={1.8} />
        <ConnectionLine x1={390} y1={270} x2={250} y2={400} delay={2.0} />
      </svg>

      {/* ── Main Resume Card (layer 1) ── */}
      <motion.div
        style={{ x: layer1X, y: layer1Y }}
        className="relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="card-glass rounded-3xl p-5 mx-auto"
          style={{ maxWidth: 380, boxShadow: "0 8px 40px rgba(0,0,0,0.5), 0 0 80px rgba(16, 40, 68,0.08)" }}
        >
          {/* Card header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(16, 40, 68,0.20)", border: "1px solid rgba(16, 40, 68,0.30)" }}
              >
                <FileText size={16} className="text-burgundy-light" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-text-primary">Resume Analysis</div>
                <div className="text-[9px] text-text-muted">Powered by Hirevix AI</div>
              </div>
            </div>
            <div
              className="px-2.5 py-1 rounded-full text-[9px] font-bold"
              style={{ background: "rgba(16,185,129,0.12)", color: "#10B981", border: "1px solid rgba(16,185,129,0.25)" }}
            >
              Live
            </div>
          </div>

          {/* ATS Score bars */}
          <div className="flex flex-col gap-2.5 mb-4">
            <ATSBar label="ATS Compatibility"     value={96} delay={0}   />
            <ATSBar label="Keyword Match"          value={88} delay={100} />
            <ATSBar label="Impact Score"           value={91} delay={200} />
            <ATSBar label="Readability"            value={84} delay={300} />
          </div>

          <AIThinking />

          {/* Bottom row: Radar + Score */}
          <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <SkillRadar />
            <CareerScoreRing score={87} />
          </div>
        </motion.div>
      </motion.div>

      {/* ── Floating Salary Widget (layer 2, top-right) ── */}
      <motion.div
        style={{ x: layer2X, y: layer2Y }}
        className="absolute -top-4 -right-4 z-20"
      >
        <motion.div
          initial={{ opacity: 0, x: 20, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="card-glass rounded-2xl p-3.5 min-w-[148px]"
          style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.4)" }}
        >
          <div className="flex items-center gap-1.5 mb-1.5">
            <TrendingUp size={9} className="text-emerald-400" />
            <span className="text-[8px] font-bold uppercase tracking-wider text-text-muted">Salary Forecast</span>
          </div>
          <div className="text-[22px] font-black font-numbers text-white leading-none">$148K</div>
          <div className="text-[8px] text-emerald-400 font-semibold mt-0.5">↑ 24% growth projected</div>
          {/* Mini sparkline */}
          <svg className="mt-2 w-full" height="28" viewBox="0 0 120 28">
            <polyline
              points="0,24 20,20 40,16 60,14 80,10 100,8 120,4"
              fill="none"
              stroke="rgba(16,185,129,0.5)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="0,24 20,20 40,16 60,14 80,10 100,8 120,4 120,28 0,28"
              fill="url(#salaryGrad)"
              strokeWidth="0"
            />
            <defs>
              <linearGradient id="salaryGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(16,185,129,0.18)" />
                <stop offset="100%" stopColor="rgba(16,185,129,0)" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </motion.div>

      {/* ── Job Matches Widget (layer 2, bottom-left) ── */}
      <motion.div
        style={{ x: layer2X, y: layer2Y }}
        className="absolute -bottom-6 -left-4 z-20"
      >
        <motion.div
          initial={{ opacity: 0, x: -20, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="card-glass rounded-2xl p-3 min-w-[176px]"
          style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.4)" }}
        >
          <div className="flex items-center gap-1.5 mb-2.5">
            <Briefcase size={9} className="text-burgundy-light" />
            <span className="text-[8px] font-bold uppercase tracking-wider text-text-muted">AI Job Matches</span>
          </div>
          {JOBS.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-between py-1.5"
              style={{ borderBottom: i < JOBS.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}
            >
              <div>
                <div className="text-[9px] font-bold text-text-primary">{job.company}</div>
                <div className="text-[8px] text-text-muted">{job.role}</div>
              </div>
              <div
                className="px-1.5 py-0.5 rounded-full text-[8px] font-bold"
                style={{ background: "rgba(16, 40, 68,0.15)", color: "#3D66A8" }}
              >
                {job.match}%
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Learning Path Widget (layer 3, top-left) ── */}
      <motion.div
        style={{ x: layer3X, y: layer3Y }}
        className="absolute top-8 -left-8 z-20"
      >
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="card-glass rounded-2xl p-3 min-w-[140px]"
          style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.4)" }}
        >
          <div className="flex items-center gap-1.5 mb-2">
            <BookOpen size={9} className="text-amber-400" />
            <span className="text-[8px] font-bold uppercase tracking-wider text-text-muted">Learning Path</span>
          </div>
          {[
            { skill: "System Design", done: true },
            { skill: "Kubernetes", done: true },
            { skill: "Go Lang", done: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 py-1">
              <div
                className={`w-3 h-3 rounded-full flex items-center justify-center shrink-0 ${
                  item.done ? "bg-emerald-500/20" : "bg-white/[0.06]"
                }`}
              >
                {item.done && <CheckCircle2 size={7} className="text-emerald-400" />}
              </div>
              <span className={`text-[8px] ${item.done ? "text-text-muted line-through" : "text-text-secondary"}`}>
                {item.skill}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Interview Score Widget (layer 3, bottom-right) ── */}
      <motion.div
        style={{ x: layer3X, y: layer3Y }}
        className="absolute bottom-10 -right-6 z-20"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="card-glass rounded-2xl p-3 min-w-[128px]"
          style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.4)" }}
        >
          <div className="flex items-center gap-1.5 mb-1.5">
            <Mic size={9} className="text-burgundy-400" />
            <span className="text-[8px] font-bold uppercase tracking-wider text-text-muted">Interview</span>
          </div>
          <div className="text-[22px] font-black font-numbers text-white leading-none">8.4<span className="text-[11px] font-bold text-text-muted">/10</span></div>
          <div className="text-[8px] text-burgundy-400 font-semibold mt-0.5">Strong performance</div>
          <div className="flex items-end gap-[2px] mt-2 h-5">
            {[4, 7, 5, 9, 6, 8, 7, 10, 8].map((h, i) => (
              <div
                key={i}
                className="w-full rounded-sm"
                style={{
                  height: `${h * 2}px`,
                  background: i === 7 ? "#1B1535" : "rgba(150,52,82,0.25)",
                  maxWidth: 6,
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* ── Analytics Widget (layer 1, very bottom) ── */}
      <motion.div
        style={{ x: layer1X, y: layer1Y }}
        className="absolute -bottom-16 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="card-glass rounded-2xl px-5 py-3 flex items-center gap-5"
          style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.4)" }}
        >
          {[
            { icon: Sparkles, label: "AI Modules",  value: "9",    color: "#3D66A8" },
            { icon: BarChart3, label: "Analytics",   value: "Live", color: "#10B981" },
            { icon: Zap,      label: "Processing",  value: "0.8s", color: "#F59E0B" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className={`flex items-center gap-2 ${i > 0 ? "pl-5 border-l border-white/[0.06]" : ""}`}>
                <Icon size={10} style={{ color: stat.color }} />
                <div>
                  <div className="text-[11px] font-black font-numbers text-white leading-none">{stat.value}</div>
                  <div className="text-[7px] text-text-muted font-medium">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* ── Ambient glow behind main card ── */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none -z-10"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(16, 40, 68,0.14), transparent 70%)",
          filter: "blur(40px)",
          transform: "scale(1.2)",
        }}
      />
    </div>
  );
}

export default HeroWorkspacePreview;

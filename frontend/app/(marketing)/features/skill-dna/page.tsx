"use client";
import React, { useState, useRef, useEffect } from "react";
import { useResume } from "@/src/context/ResumeContext";
import { Dna, Zap, ArrowRight, ShieldCheck, Sparkles, ScanLine } from "lucide-react";
import Link from "next/link";
import SkillDNAVisual from "@/src/components/visuals/SkillDNAVisual";

const dnaTraits = [
  { label: "Systems Architecture", value: 88, color: "#000000" },
  { label: "Algorithmic Speed", value: 82, color: "#245FA8" },
  { label: "Execution & Shipping", value: 94, color: "#18794E" },
  { label: "Distributed Ops", value: 76, color: "#D97706" },
  { label: "Technical Agency", value: 90, color: "#5F4A8B" },
  { label: "Mentorship & Lead", value: 70, color: "#28252D" },
];

const personalities = [
  { type: "Builder", icon: "⚡", score: 88, desc: "You thrive on creating things from scratch. You prefer hands-on, shipping-focused work over theoretical exploration.", match: true },
  { type: "Innovator", icon: "💡", score: 74, desc: "You challenge existing solutions and seek better approaches. You're drawn to frontier technology and unexplored problems.", match: false },
  { type: "Researcher", icon: "🔬", score: 61, desc: "You prefer deep, systematic investigation. You're methodical, data-driven, and patient with complex problems.", match: false },
  { type: "Leader", icon: "🎯", score: 72, desc: "You naturally take ownership and drive teams forward. You think in systems and motivate others through vision.", match: false },
  { type: "Architect", icon: "🏛️", score: 79, desc: "You design elegant, scalable systems. You think in abstractions, long-term stability, and technical excellence.", match: true },
];

function RadarChart({ traits }: { traits: typeof dnaTraits }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const r = 100;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, size, size);
    const n = traits.length;
    const angles = traits.map((_, i) => (i * 2 * Math.PI) / n - Math.PI / 2);

    // Grid rings
    [0.25, 0.5, 0.75, 1].forEach((frac) => {
      ctx.beginPath();
      angles.forEach((a, i) => {
        const x = cx + Math.cos(a) * r * frac;
        const y = cy + Math.sin(a) * r * frac;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.strokeStyle = "#E6E1EC";
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Spokes
    angles.forEach((a) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.strokeStyle = "#E6E1EC";
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Filled Area with Navy Tint
    ctx.beginPath();
    traits.forEach((t, i) => {
      const frac = t.value / 100;
      const x = cx + Math.cos(angles[i]) * r * frac;
      const y = cy + Math.sin(angles[i]) * r * frac;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, "rgba(16, 40, 68, 0.35)");
    grad.addColorStop(1, "rgba(16, 40, 68, 0.08)");
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Data points & labels
    traits.forEach((t, i) => {
      const frac = t.value / 100;
      const x = cx + Math.cos(angles[i]) * r * frac;
      const y = cy + Math.sin(angles[i]) * r * frac;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fillStyle = t.color;
      ctx.fill();

      const lx = cx + Math.cos(angles[i]) * (r + 18);
      const ly = cy + Math.sin(angles[i]) * (r + 18);
      ctx.fillStyle = "#000000";
      ctx.font = "bold 9px 'General Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t.label, lx, ly);
    });
  }, [traits, size, cx, cy, r]);

  return <canvas ref={canvasRef} width={size} height={size} className="block mx-auto" />;
}

export default function SkillDNAPage() {
  const { isAnalyzed } = useResume();
  const [activePersonality, setActivePersonality] = useState(0);

  if (!isAnalyzed) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center mb-6 text-[#28252D] shadow-xs">
          <Dna className="w-8 h-8 text-[#28252D]" />
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
          <span>COGNITIVE BLUEPRINT RADAR</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight m-0 mb-3">
          Upload your resume first
        </h2>
        <p className="font-sans text-sm text-[#536174] leading-relaxed mb-6 m-0">
          Skill DNA is generated from your verified resume text, project accomplishments, and technical claims.
        </p>
        <Link
          href="/resume/analyze"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white no-underline shadow-xs transition-colors"
        >
          <ScanLine className="w-4 h-4" />
          <span>Start Free Resume Analysis</span>
        </Link>
      </div>
    );
  }

  const top = personalities[activePersonality];

  return (
    <div className="space-y-8 max-w-5xl mx-auto text-left">
      {/* Header */}
      <div className="grid lg:grid-cols-2 gap-8 items-center pb-6 border-b border-[#E6E1EC]">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
            <Dna className="w-3.5 h-3.5 text-[#28252D]" />
            <span>COGNITIVE SKILL BLUEPRINT</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#28252D] tracking-tight leading-tight m-0 mb-2">
            Your <span className="text-[#28252D] italic font-serif">cognitive blueprint</span>
          </h1>
          <p className="font-sans text-sm text-[#536174] leading-relaxed m-0">
            Multi-dimensional analysis of your engineering personality, cognitive strengths, and career archetype.
          </p>
        </div>
        <div className="flex justify-center">
          <SkillDNAVisual className="w-full max-w-[360px]" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Radar Chart Container */}
        <div className="rounded-2xl p-6 bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#758196] mb-4 pb-2 border-b border-[#E6E1EC]">
            Cognitive Competency Polygon
          </div>
          <div className="flex justify-center py-2">
            <RadarChart traits={dnaTraits} />
          </div>
        </div>

        {/* Trait Bars Container */}
        <div className="rounded-2xl p-6 bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#758196] pb-2 border-b border-[#E6E1EC]">
            Archetype Trait Indices
          </div>
          {dnaTraits.map((t, i) => (
            <div key={i} className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#28252D]">{t.label}</span>
                <span className="font-mono font-bold" style={{ color: t.color }}>
                  {t.value}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#FFFFFF] overflow-hidden">
                <div
                  className="h-2 rounded-full transition-all duration-700"
                  style={{ width: `${t.value}%`, background: t.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Career Personality Archetypes */}
      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E6E1EC]">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#758196]">
            Career Personality Archetypes
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 border-b border-[#E6E1EC]">
          {personalities.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActivePersonality(i)}
              className={`flex flex-col items-center gap-1.5 py-4 px-2 transition-colors border-none cursor-pointer ${
                activePersonality === i
                  ? "bg-[#FFFFFF] border-b-2 border-b-[#000000]"
                  : "bg-[#FFFFFF] hover:bg-[#F7F5F2]"
              }`}
            >
              <span className="text-xl">{p.icon}</span>
              <span className={`text-xs font-bold ${activePersonality === i ? "text-[#28252D]" : "text-[#536174]"}`}>
                {p.type}
              </span>
              <div
                className={`text-xs font-mono font-bold ${
                  activePersonality === i ? "text-[#28252D]" : "text-[#758196]"
                }`}
              >
                {p.score}%
              </div>
              {p.match && (
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-[#18794E]/10 text-[#18794E] border border-[#18794E]/20">
                  Primary Fit
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="p-6">
          <div className="flex items-start gap-4">
            <span className="text-3xl">{top.icon}</span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-xl font-bold text-[#28252D] m-0">{top.type}</h3>
                <span className="text-xs font-mono font-bold text-[#28252D] bg-[#FFFFFF] px-2 py-0.5 rounded-md">
                  {top.score}% Alignment
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#536174] leading-relaxed mt-2 m-0">{top.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

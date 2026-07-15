"use client";
import React, { useEffect, useRef, useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import { Dna, Zap } from "lucide-react";
import Link from "next/link";
import SkillDNAVisual from "@/src/components/visuals/SkillDNAVisual";

const dnaTraits = [
  { label: "Leadership", value: 72, color: "#A22C5A" },
  { label: "Communication", value: 85, color: "#7C3AED" },
  { label: "Analytical", value: 90, color: "#0EA5E9" },
  { label: "Problem Solving", value: 88, color: "#10B981" },
  { label: "Creativity", value: 65, color: "#F59E0B" },
  { label: "Team Work", value: 80, color: "#EC4899" },
  { label: "Adaptability", value: 76, color: "#6366F1" },
  { label: "Critical Thinking", value: 84, color: "#14B8A6" },
  { label: "Coding Ability", value: 91, color: "#22C55E" },
  { label: "Confidence", value: 70, color: "#F97316" },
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
  const r = 110;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, size, size);
    const n = traits.length;
    const angles = traits.map((_, i) => (i * 2 * Math.PI) / n - Math.PI / 2);

    // Draw grid rings
    [0.25, 0.5, 0.75, 1].forEach(frac => {
      ctx.beginPath();
      angles.forEach((a, i) => {
        const x = cx + Math.cos(a) * r * frac;
        const y = cy + Math.sin(a) * r * frac;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Draw spokes
    angles.forEach(a => {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Draw filled area with gradient
    ctx.beginPath();
    traits.forEach((t, i) => {
      const frac = t.value / 100;
      const x = cx + Math.cos(angles[i]) * r * frac;
      const y = cy + Math.sin(angles[i]) * r * frac;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, "rgba(162,44,90,0.5)");
    grad.addColorStop(1, "rgba(107,18,56,0.15)");
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = "#A22C5A";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw nodes
    traits.forEach((t, i) => {
      const frac = t.value / 100;
      const x = cx + Math.cos(angles[i]) * r * frac;
      const y = cy + Math.sin(angles[i]) * r * frac;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fillStyle = t.color;
      ctx.fill();

      // Labels
      const lx = cx + Math.cos(angles[i]) * (r + 20);
      const ly = cy + Math.sin(angles[i]) * (r + 20);
      ctx.fillStyle = "rgba(200,200,200,0.7)";
      ctx.font = "9px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t.label, lx, ly);
    });
  }, [traits, size, cx, cy, r]);

  return <canvas ref={canvasRef} width={size} height={size} style={{ display: "block" }} />;
}

export default function SkillDNAPage() {
  const { isAnalyzed } = useResume();
  const [activePersonality, setActivePersonality] = useState(0);

  if (!isAnalyzed) return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
        <Dna size={28} style={{ color: "var(--burgundy-light)" }} />
      </div>
      <h2 className="font-heading text-2xl font-black text-white mb-3">Upload your resume first</h2>
      <p className="text-sm mb-6" style={{ color: "var(--text-muted)", maxWidth: "400px" }}>Skill DNA is generated from your resume and experience data.</p>
      <Link href="/features/resume-intelligence" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold" style={{ background: "var(--burgundy)", color: "#fff", textDecoration: "none" }}>
        <Zap size={14} /> Upload Resume
      </Link>
    </div>
  );

  const top = personalities[activePersonality];

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
            <Dna size={12} style={{ color: "var(--burgundy-light)" }} />
            <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--burgundy-light)" }}>Skill DNA</span>
          </div>
          <h1 className="font-heading font-black text-4xl leading-none mb-3">
            Your <span className="text-gradient">cognitive blueprint</span>
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "15px" }}>Multi-dimensional analysis of your professional personality, cognitive strengths, and career archetype.</p>
        </div>
        <div className="flex justify-center">
          <SkillDNAVisual className="w-full max-w-[360px]" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Radar Chart */}
        <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="text-[10px] font-black uppercase tracking-widest mb-4" style={{ color: "var(--text-faint)" }}>Cognitive Map</div>
          <div className="flex justify-center">
            <RadarChart traits={dnaTraits} />
          </div>
        </div>

        {/* Trait Bars */}
        <div className="rounded-2xl p-6 space-y-3" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="text-[10px] font-black uppercase tracking-widest mb-4" style={{ color: "var(--text-faint)" }}>Trait Scores</div>
          {dnaTraits.map((t, i) => (
            <div key={i}>
              <div className="flex justify-between text-[10px] font-bold mb-1" style={{ color: "var(--text-muted)" }}>
                <span>{t.label}</span>
                <span style={{ color: t.color, fontFamily: "monospace" }}>{t.value}</span>
              </div>
              <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                <div className="h-1.5 rounded-full transition-all duration-1000" style={{ width: `${t.value}%`, background: t.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Career Personality */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="px-6 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <div className="text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--text-faint)" }}>Career Personality Archetypes</div>
        </div>
        <div className="grid grid-cols-5 gap-0 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          {personalities.map((p, i) => (
            <button
              key={i}
              onClick={() => setActivePersonality(i)}
              className="flex flex-col items-center gap-2 py-4 px-2 transition-all"
              style={{
                background: activePersonality === i ? "rgba(107,18,56,0.12)" : "transparent",
                borderBottom: activePersonality === i ? "2px solid var(--burgundy-light)" : "2px solid transparent",
                cursor: "pointer", border: "none",
              }}
            >
              <span className="text-xl">{p.icon}</span>
              <span className="text-[10px] font-black" style={{ color: activePersonality === i ? "#fff" : "var(--text-muted)" }}>{p.type}</span>
              <div className="text-xs font-black font-numbers" style={{ color: activePersonality === i ? "var(--burgundy-light)" : "var(--text-faint)" }}>{p.score}%</div>
              {p.match && <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: "rgba(34,197,94,0.1)", color: "#22c55e", border: "1px solid rgba(34,197,94,0.2)" }}>Match</span>}
            </button>
          ))}
        </div>
        <div className="p-6">
          <div className="flex items-start gap-4">
            <span className="text-3xl">{top.icon}</span>
            <div>
              <h3 className="font-heading text-xl font-black text-white mb-1">{top.type}</h3>
              <div className="text-xs font-black font-numbers mb-3" style={{ color: "var(--burgundy-light)" }}>{top.score}% match</div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{top.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

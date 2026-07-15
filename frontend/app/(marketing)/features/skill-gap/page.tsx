"use client";
import React, { useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import { Target, Zap, BookOpen, ChevronRight, BarChart3, TrendingUp } from "lucide-react";
import Link from "next/link";

const gapData = [
  { skill: "Machine Learning", current: 30, required: 90, priority: "Critical", hours: 120, difficulty: "Hard", category: "AI/ML" },
  { skill: "MLOps & Deployment", current: 20, required: 80, priority: "High", hours: 80, difficulty: "Hard", category: "AI/ML" },
  { skill: "LLM Fine-tuning", current: 10, required: 75, priority: "High", hours: 60, difficulty: "Hard", category: "AI/ML" },
  { skill: "System Design", current: 65, required: 90, priority: "Medium", hours: 40, difficulty: "Medium", category: "Architecture" },
  { skill: "Leadership", current: 50, required: 80, priority: "Medium", hours: 30, difficulty: "Medium", category: "Soft Skills" },
  { skill: "Cloud Architecture", current: 70, required: 85, priority: "Low", hours: 25, difficulty: "Easy", category: "Cloud" },
];

const weeklyPlan = [
  { week: "Week 1-2", focus: "Python for ML", tasks: ["NumPy & Pandas", "scikit-learn basics", "Kaggle titanic dataset"], platform: "Coursera" },
  { week: "Week 3-4", focus: "Neural Networks", tasks: ["Deep Learning basics", "TensorFlow fundamentals", "Build first neural net"], platform: "Fast.ai" },
  { week: "Week 5-6", focus: "LLM Foundations", tasks: ["Transformer architecture", "Hugging Face intro", "Fine-tuning BERT"], platform: "Hugging Face" },
  { week: "Week 7-8", focus: "MLOps", tasks: ["Docker for ML", "MLflow tracking", "CI/CD for models"], platform: "AWS" },
];

function PriorityBadge({ priority }: { priority: string }) {
  const colors: Record<string, { bg: string; text: string; border: string }> = {
    Critical: { bg: "rgba(239,68,68,0.1)", text: "#f87171", border: "rgba(239,68,68,0.2)" },
    High: { bg: "rgba(245,158,11,0.1)", text: "#fbbf24", border: "rgba(245,158,11,0.2)" },
    Medium: { bg: "rgba(59,130,246,0.1)", text: "#60a5fa", border: "rgba(59,130,246,0.2)" },
    Low: { bg: "rgba(34,197,94,0.1)", text: "#4ade80", border: "rgba(34,197,94,0.2)" },
  };
  const c = colors[priority] ?? colors.Low;
  return (
    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider" style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}>{priority}</span>
  );
}

function GapBar({ skill, current, required, priority, hours, difficulty }: typeof gapData[0]) {
  const gap = required - current;
  return (
    <div className="space-y-2 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-white">{skill}</span>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold" style={{ color: "var(--text-faint)" }}>{hours}h</span>
          <PriorityBadge priority={priority} />
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-[9px]" style={{ color: "var(--text-faint)" }}>
          <span>Current</span><span>{current}%</span>
        </div>
        <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
          <div className="h-1.5 rounded-full transition-all duration-1000" style={{ width: `${current}%`, background: "rgba(34,197,94,0.6)" }} />
        </div>
        <div className="flex justify-between text-[9px]" style={{ color: "var(--text-faint)" }}>
          <span>Required</span><span>{required}%</span>
        </div>
        <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
          <div className="h-1.5 rounded-full" style={{ width: `${required}%`, background: "rgba(107,18,56,0.5)" }} />
        </div>
        <div className="flex justify-between text-[9px]" style={{ color: "var(--text-faint)" }}>
          <span>Gap</span><span style={{ color: "#f59e0b" }}>−{gap}%</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
          <div className="h-1.5" style={{ width: `${gap}%`, background: "linear-gradient(90deg, #f59e0b, #ef4444)", marginLeft: `${current}%` }} />
        </div>
      </div>
      <div className="text-[9px] font-medium" style={{ color: "var(--text-faint)" }}>Difficulty: {difficulty}</div>
    </div>
  );
}

export default function SkillGapPage() {
  const { isAnalyzed, resumeData } = useResume();
  const [activeTab, setActiveTab] = useState<"gap" | "plan">("gap");

  if (!isAnalyzed) return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
        <Target size={28} style={{ color: "var(--burgundy-light)" }} />
      </div>
      <h2 className="font-heading text-2xl font-black text-white mb-3">Upload your resume first</h2>
      <p className="text-sm mb-6" style={{ color: "var(--text-muted)", maxWidth: "400px" }}>Skill Gap analysis auto-generates from your resume data.</p>
      <Link href="/features/resume-intelligence" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold" style={{ background: "var(--burgundy)", color: "#fff", textDecoration: "none" }}>
        <Zap size={14} /> Upload Resume
      </Link>
    </div>
  );

  const totalHours = gapData.reduce((a, b) => a + b.hours, 0);

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
          <Target size={12} style={{ color: "var(--burgundy-light)" }} />
          <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--burgundy-light)" }}>Skill Gap Analysis</span>
        </div>
        <h1 className="font-heading font-black text-4xl leading-none mb-3">
          Close your <span className="text-gradient">skill gaps</span>
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "15px" }}>
          AI-identified gaps between your current skills and target role requirements.
        </p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Skills Analyzed", val: `${gapData.length}`, color: "#A22C5A" },
          { label: "Critical Gaps", val: `${gapData.filter(g => g.priority === "Critical").length}`, color: "#ef4444" },
          { label: "Learning Hours", val: `${totalHours}h`, color: "#f59e0b" },
          { label: "Est. Timeline", val: "8 wks", color: "#22c55e" },
        ].map(s => (
          <div key={s.label} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="text-2xl font-black font-numbers mb-1" style={{ color: s.color }}>{s.val}</div>
            <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", width: "fit-content" }}>
        {(["gap", "plan"] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="px-5 py-2 rounded-lg text-xs font-bold capitalize transition-all"
            style={{
              background: activeTab === tab ? "rgba(107,18,56,0.2)" : "transparent",
              color: activeTab === tab ? "#fff" : "var(--text-muted)",
              border: activeTab === tab ? "1px solid rgba(107,18,56,0.3)" : "1px solid transparent",
              cursor: "pointer",
            }}
          >
            {tab === "gap" ? "Skill Gaps" : "Weekly Plan"}
          </button>
        ))}
      </div>

      {activeTab === "gap" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {gapData.map((g, i) => <GapBar key={i} {...g} />)}
        </div>
      )}

      {activeTab === "plan" && (
        <div className="space-y-4">
          {weeklyPlan.map((w, i) => (
            <div key={i} className="p-5 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest mb-1" style={{ color: "var(--burgundy-light)" }}>{w.week}</div>
                  <div className="text-base font-bold text-white">{w.focus}</div>
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-bold" style={{ background: "rgba(107,18,56,0.1)", color: "var(--burgundy-light)", border: "1px solid rgba(107,18,56,0.2)" }}>{w.platform}</span>
              </div>
              <div className="space-y-1.5">
                {w.tasks.map((t, j) => (
                  <div key={j} className="flex items-center gap-2 text-xs" style={{ color: "var(--text-secondary)" }}>
                    <ChevronRight size={10} style={{ color: "var(--burgundy-light)" }} />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="p-4 rounded-xl" style={{ background: "rgba(107,18,56,0.08)", border: "1px solid rgba(107,18,56,0.15)" }}>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={12} style={{ color: "var(--burgundy-light)" }} />
              <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--burgundy-light)" }}>AI Recommendation</span>
            </div>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>Based on your {resumeData?.personalInfo?.name ? `${resumeData.personalInfo.name}'s` : "your"} background, start with the Machine Learning path on Coursera. Your strong programming foundation means you can accelerate past Week 1-2 quickly.</p>
          </div>
        </div>
      )}
    </div>
  );
}

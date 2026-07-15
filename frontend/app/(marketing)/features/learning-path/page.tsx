"use client";
import React, { useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import { BookOpen, Zap, CheckCircle, Circle, ExternalLink, Lock, ChevronRight } from "lucide-react";
import Link from "next/link";
import LearningPathVisual from "@/src/components/visuals/LearningPathVisual";

const learningPath = [
  { id: 1, week: "Week 1", title: "Python for AI", type: "Foundation", platform: "Coursera", url: "#", duration: "8h", status: "in-progress", topics: ["NumPy", "Pandas", "Matplotlib"] },
  { id: 2, week: "Week 2", title: "Machine Learning Basics", type: "Core", platform: "Fast.ai", url: "#", duration: "12h", status: "locked", topics: ["Supervised Learning", "scikit-learn", "Model Evaluation"] },
  { id: 3, week: "Week 3", title: "Deep Learning with PyTorch", type: "Core", platform: "Udemy", url: "#", duration: "15h", status: "locked", topics: ["Neural Networks", "CNNs", "RNNs"] },
  { id: 4, week: "Mini Project", title: "Build Image Classifier", type: "Project", platform: "GitHub", url: "#", duration: "6h", status: "locked", topics: ["Apply CNN", "Deploy to HF Spaces", "Write README"] },
  { id: 5, week: "Week 5", title: "LLM & Transformers", type: "Advanced", platform: "Hugging Face", url: "#", duration: "10h", status: "locked", topics: ["Attention Mechanism", "BERT", "GPT Architecture"] },
  { id: 6, week: "Certification", title: "AWS ML Specialty", type: "Certification", platform: "AWS", url: "#", duration: "40h", status: "locked", topics: ["Exam Prep", "Practice Tests", "Labs"] },
  { id: 7, week: "Week 8", title: "Mock AI Interview", type: "Interview", platform: "Hirevix", url: "/features/interview-arena", duration: "3h", status: "locked", topics: ["ML Theory", "Coding", "System Design"] },
  { id: 8, week: "Final", title: "Job Ready", type: "Milestone", platform: "Job Center", url: "/features/job-center", duration: "—", status: "locked", topics: ["Portfolio ready", "Resume updated", "Apply to 10 roles"] },
];

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  Foundation: { bg: "rgba(34,197,94,0.08)", text: "#22c55e", border: "rgba(34,197,94,0.2)" },
  Core: { bg: "rgba(59,130,246,0.08)", text: "#60a5fa", border: "rgba(59,130,246,0.2)" },
  Advanced: { bg: "rgba(139,92,246,0.08)", text: "#a78bfa", border: "rgba(139,92,246,0.2)" },
  Project: { bg: "rgba(245,158,11,0.08)", text: "#fbbf24", border: "rgba(245,158,11,0.2)" },
  Certification: { bg: "rgba(236,72,153,0.08)", text: "#f472b6", border: "rgba(236,72,153,0.2)" },
  Interview: { bg: "rgba(107,18,56,0.1)", text: "#A22C5A", border: "rgba(107,18,56,0.2)" },
  Milestone: { bg: "rgba(107,18,56,0.15)", text: "#fff", border: "rgba(107,18,56,0.3)" },
};

export default function LearningPathPage() {
  const { isAnalyzed } = useResume();
  const [selected, setSelected] = useState<number | null>(1);

  if (!isAnalyzed) return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
        <BookOpen size={28} style={{ color: "var(--burgundy-light)" }} />
      </div>
      <h2 className="font-heading text-2xl font-black text-white mb-3">Upload your resume first</h2>
      <p className="text-sm mb-6" style={{ color: "var(--text-muted)", maxWidth: "400px" }}>Your personalized Learning Path is generated from your skill gaps and career goals.</p>
      <Link href="/features/resume-intelligence" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold" style={{ background: "var(--burgundy)", color: "#fff", textDecoration: "none" }}>
        <Zap size={14} /> Upload Resume
      </Link>
    </div>
  );

  const selNode = learningPath.find(n => n.id === selected);

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
            <BookOpen size={12} style={{ color: "var(--burgundy-light)" }} />
            <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--burgundy-light)" }}>Learning Path</span>
          </div>
          <h1 className="font-heading font-black text-4xl leading-none mb-3">
            Your <span className="text-gradient">AI-curated</span> roadmap
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "15px" }}>Week-by-week plan integrating Coursera, Udemy, AWS, and more — auto-built from your skill gaps.</p>
        </div>
        <div className="flex justify-center">
          <LearningPathVisual className="w-full max-w-[380px]" />
        </div>
      </div>

      {/* Progress bar */}
      <div className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex justify-between text-[10px] font-bold mb-2" style={{ color: "var(--text-muted)" }}>
          <span>Overall Progress</span>
          <span style={{ color: "var(--burgundy-light)" }}>1 / {learningPath.length} completed</span>
        </div>
        <div className="h-2 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
          <div className="h-2 rounded-full" style={{ width: "12.5%", background: "linear-gradient(90deg, var(--burgundy), var(--burgundy-light))" }} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline nodes */}
        <div className="lg:col-span-2 space-y-0 relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-5 bottom-5 w-px" style={{ background: "rgba(255,255,255,0.06)", zIndex: 0 }} />

          {learningPath.map((node, i) => {
            const tc = typeColors[node.type] ?? typeColors.Foundation;
            const isActive = selected === node.id;
            const isDone = node.status === "completed";
            const isLocked = node.status === "locked";
            return (
              <div key={node.id} className="relative flex gap-4 cursor-pointer group" style={{ paddingLeft: "0", marginBottom: i < learningPath.length - 1 ? "0" : "0" }} onClick={() => setSelected(node.id)}>
                {/* Node dot */}
                <div className="relative z-10 flex-shrink-0 mt-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200" style={{
                    background: isActive ? "rgba(107,18,56,0.3)" : isDone ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.04)",
                    border: `2px solid ${isActive ? "var(--burgundy-light)" : isDone ? "#22c55e" : "rgba(255,255,255,0.1)"}`,
                    boxShadow: isActive ? "0 0 16px rgba(107,18,56,0.3)" : "none",
                  }}>
                    {isDone ? <CheckCircle size={14} style={{ color: "#22c55e" }} /> :
                      isLocked ? <Lock size={12} style={{ color: "var(--text-faint)" }} /> :
                      <Circle size={12} style={{ color: "var(--burgundy-light)" }} className="animate-pulse" />}
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 py-3 px-4 rounded-xl mb-2 transition-all duration-200" style={{
                  background: isActive ? "rgba(107,18,56,0.08)" : "rgba(255,255,255,0.02)",
                  border: `1px solid ${isActive ? "rgba(107,18,56,0.25)" : "rgba(255,255,255,0.04)"}`,
                }}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[9px] font-black uppercase tracking-widest mb-0.5" style={{ color: "var(--text-faint)" }}>{node.week}</div>
                      <div className="text-sm font-bold" style={{ color: isActive ? "#fff" : "var(--text-secondary)" }}>{node.title}</div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-[9px] font-bold" style={{ color: "var(--text-faint)" }}>{node.duration}</span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold" style={{ background: tc.bg, color: tc.text, border: `1px solid ${tc.border}` }}>{node.type}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail panel */}
        <div>
          {selNode && (
            <div className="rounded-2xl p-5 sticky top-24" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="text-[9px] font-black uppercase tracking-widest mb-3" style={{ color: "var(--text-faint)" }}>{selNode.week}</div>
              <h3 className="font-heading text-lg font-black text-white mb-1">{selNode.title}</h3>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>{selNode.platform}</span>
                <span className="text-[10px]" style={{ color: "var(--text-faint)" }}>· {selNode.duration}</span>
              </div>
              <div className="space-y-1.5 mb-5">
                {selNode.topics.map(t => (
                  <div key={t} className="flex items-center gap-2 text-xs" style={{ color: "var(--text-secondary)" }}>
                    <ChevronRight size={10} style={{ color: "var(--burgundy-light)" }} />
                    {t}
                  </div>
                ))}
              </div>
              {selNode.status !== "locked" ? (
                <a href={selNode.url} className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-bold" style={{ background: "var(--burgundy)", color: "#fff", textDecoration: "none", boxShadow: "0 0 16px rgba(107,18,56,0.3)" }}>
                  <ExternalLink size={12} /> Open on {selNode.platform}
                </a>
              ) : (
                <div className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-bold" style={{ background: "rgba(255,255,255,0.04)", color: "var(--text-faint)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <Lock size={11} /> Complete previous step
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

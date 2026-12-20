"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  FileText,
  Cpu,
  Zap,
  CheckCircle2,
  Brain,
  Layers,
  Bot,
  Eye,
  Activity,
  Award,
  Upload,
  CheckSquare,
  FileCode,
  Briefcase,
  TrendingUp,
  Target,
  BarChart,
} from "lucide-react";

interface CinematicAILoaderProps {
  fileName?: string;
  onComplete?: () => void;
}

const PIPELINE_11_STAGES = [
  { id: 1, title: "Uploading Resume", desc: "Encrypting & streaming binary file data", icon: Upload },
  { id: 2, title: "Document Validation", desc: "Checking PDF/DOCX structure & security signatures", icon: CheckSquare },
  { id: 3, title: "Resume Extraction", desc: "Extracting raw text streams & font glyph vectors", icon: FileText },
  { id: 4, title: "OCR Engine Scan", desc: "Running optical character recognition on embedded images", icon: Eye },
  { id: 5, title: "Layout Understanding", desc: "Segmenting headers, experience blocks & project grids", icon: Layers },
  { id: 6, title: "Structured Resume JSON", desc: "Mapping bullet points into high-dimensional schema", icon: FileCode },
  { id: 7, title: "Hirevix. ATS Intelligence", desc: "Simulating Workday, Taleo & Greenhouse 28-point audit", icon: Cpu },
  { id: 8, title: "Hirevix. Recruiter Review", desc: "Simulating 6-second recruiter visual eye-tracking scan", icon: Bot },
  { id: 9, title: "Hirevix. Trajectory Engine", desc: "Evaluating 3-year & 5-year promotion trajectory", icon: TrendingUp },
  { id: 10, title: "Hirevix. Job Match Engine", desc: "Matching profile against global FAANG & Unicorn job feeds", icon: Target },
  { id: 11, title: "Executive Report Generation", desc: "Compiling multi-agent JSON metrics into executive dashboard", icon: BarChart },
];

export function CinematicAILoader({ fileName = "Resume.pdf", onComplete }: CinematicAILoaderProps) {
  const [progress, setProgress] = useState(0);
  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Dynamic Counter & Stage Progression
  useEffect(() => {
    const duration = 5500; // 5.5 seconds
    const intervalTime = 40;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          if (onComplete) setTimeout(onComplete, 400);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Sync stage index based on progress across 11 stages
  useEffect(() => {
    const idx = Math.min(10, Math.floor((progress / 100) * 11));
    setCurrentStageIdx(idx);
  }, [progress]);

  // Particle Neural Canvas Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Nodes setup
    const nodeCount = 38;
    const nodes: Array<{ x: number; y: number; vx: number; vy: number; radius: number }> = [];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        radius: Math.random() * 2 + 1,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.35;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(178, 31, 69, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes & update positions
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#5F4A8B";
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const currentStage = PIPELINE_11_STAGES[currentStageIdx];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] text-white font-sans overflow-hidden">
      {/* Background Neural Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-40" />

      {/* Controlled Ambient Burgundy Glow */}
      <div className="absolute w-[650px] h-[650px] rounded-full bg-gradient-to-tr from-[#5F4A8B]/30 via-[#5F4A8B]/15 to-transparent blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-3xl w-full mx-4 p-8 sm:p-10 rounded-3xl bg-[#121212]/90 border border-white/[0.12] backdrop-blur-2xl shadow-[0_0_80px_rgba(45, 7, 21,0.35)] space-y-6 text-center">
        
        {/* Recruiter AI Avatar & Pulse Dial */}
        <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#5F4A8B]/60 animate-spin" style={{ animationDuration: "10s" }} />
          <div className="absolute -inset-3 rounded-full bg-[#5F4A8B]/20 animate-pulse blur-md" />
          
          <div className="w-18 h-18 rounded-2xl bg-gradient-to-br from-[#5F4A8B] to-[#5F4A8B] p-0.5 shadow-xl flex items-center justify-center">
            <div className="w-full h-full rounded-[14px] bg-[#0D0D0D] flex flex-col items-center justify-center gap-1">
              <Bot size={26} className="text-rose-400 animate-bounce" />
              <span className="text-[8px] font-mono font-bold text-rose-300 uppercase">Gemini AI</span>
            </div>
          </div>
        </div>

        {/* Dynamic Percentage Counter & Stage Title */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-center gap-2">
            <Sparkles size={15} className="text-amber-300 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-rose-300">
              Hirevix. Gemini Multi-Agent Workflow
            </span>
          </div>

          <div className="text-5xl font-black font-mono tracking-tight text-white flex items-baseline justify-center gap-1">
            <span>{Math.round(progress)}</span>
            <span className="text-2xl text-rose-400 font-bold">%</span>
          </div>

          <h2 className="text-lg sm:text-xl font-bold font-display text-white transition-all">
            {currentStage.title}
          </h2>

          <p className="text-xs text-[#7E778B] font-normal max-w-md mx-auto leading-relaxed">
            {currentStage.desc}
          </p>
        </div>

        {/* Progress Bar Container */}
        <div className="space-y-1.5">
          <div className="h-2 w-full bg-white/[0.08] rounded-full overflow-hidden p-0.5 border border-white/[0.06]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#5F4A8B] via-[#5F4A8B] to-rose-400 shadow-[0_0_20px_rgba(225,29,72,0.8)]"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#7E778B] px-1">
            <span>File: {fileName}</span>
            <span className="text-rose-300 font-bold">Stage {currentStageIdx + 1} / 11</span>
          </div>
        </div>

        {/* Live 11-Stage Pipeline Visualization Grid */}
        <div className="grid grid-cols-6 sm:grid-cols-11 gap-1.5 pt-2 border-t border-white/[0.08]">
          {PIPELINE_11_STAGES.map((stg, idx) => {
            const isCompleted = idx < currentStageIdx;
            const isCurrent = idx === currentStageIdx;
            const Icon = stg.icon;

            return (
              <div
                key={stg.id}
                title={`${stg.id}. ${stg.title}`}
                className={`p-1.5 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                  isCurrent
                    ? "bg-[#5F4A8B]/40 border-rose-500/70 shadow-[0_0_15px_rgba(178,31,69,0.4)] text-white scale-105"
                    : isCompleted
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                    : "bg-white/[0.03] border-white/[0.06] text-[#7E778B]"
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 size={13} className="text-emerald-400" />
                ) : (
                  <Icon size={13} className={isCurrent ? "animate-pulse text-amber-300" : ""} />
                )}
                <span className="text-[8px] font-mono font-bold leading-none truncate w-full text-center">
                  S{stg.id}
                </span>
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <div className="text-[11px] text-[#7E778B] font-mono flex items-center justify-center gap-1.5 pt-1">
          <Activity size={13} className="text-emerald-400 animate-pulse" />
          <span>Multi-Agent Gemini 2.0 Flash Execution Engine</span>
        </div>

      </div>
    </div>
  );
}

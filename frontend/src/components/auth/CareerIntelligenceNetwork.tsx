"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FileText,
  Compass,
  Target,
  Mic,
  TrendingUp,
  Cpu,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

interface NodeData {
  id: string;
  label: string;
  sublabel: string;
  icon: React.ElementType;
  x: number; // Percentage
  y: number; // Percentage
  color: string;
  delay: number;
}

const NODES: NodeData[] = [
  {
    id: "resume",
    label: "Resume Forge",
    sublabel: "28-pt ATS Audit",
    icon: FileText,
    x: 20,
    y: 24,
    color: "#120D2B",
    delay: 0.1,
  },
  {
    id: "skills",
    label: "Skill DNA Matrix",
    sublabel: "Verified Taxonomy",
    icon: Cpu,
    x: 80,
    y: 20,
    color: "#0D9488",
    delay: 0.2,
  },
  {
    id: "radar",
    label: "Career Radar",
    sublabel: "90-Day Milestones",
    icon: Compass,
    x: 82,
    y: 76,
    color: "#D97706",
    delay: 0.3,
  },
  {
    id: "jobs",
    label: "Job Radar",
    sublabel: "Semantic Matching",
    icon: Target,
    x: 18,
    y: 80,
    color: "#10B981",
    delay: 0.4,
  },
  {
    id: "interview",
    label: "Interview Arena",
    sublabel: "AI Voice Prep",
    icon: Mic,
    x: 50,
    y: 92,
    color: "#7C3AED",
    delay: 0.5,
  },
];

export function CareerIntelligenceNetwork() {
  const prefersReducedMotion = useReducedMotion();

  // Center node position
  const centerX = 50;
  const centerY = 46;

  return (
    <div className="relative w-full aspect-[4/3] max-h-[380px] rounded-3xl bg-gradient-to-b from-white to-slate-50/80 border border-slate-200/80 p-4 shadow-sm overflow-hidden select-none font-sans">
      
      {/* Background Soft Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#120D2B_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.04] pointer-events-none" />

      {/* Ambient Core Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#120D2B]/5 rounded-full blur-3xl pointer-events-none" />

      {/* ── SVG CONNECTOR NETWORK & PULSE STREAMS ── */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="streamGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#120D2B" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#DC2626" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#120D2B" stopOpacity="0.1" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Base Static Connection Lines */}
        {NODES.map((node) => (
          <line
            key={`line-${node.id}`}
            x1={centerX}
            y1={centerY}
            x2={node.x}
            y2={node.y}
            stroke="#E9E2FF"
            strokeWidth="0.8"
            strokeDasharray="2 2"
          />
        ))}

        {/* Inter-node connecting perimeter arcs */}
        <path
          d="M 20 24 Q 50 10 80 20 Q 90 50 82 76 Q 50 95 18 80 Q 10 50 20 24"
          fill="none"
          stroke="#E7E3F5"
          strokeWidth="0.6"
        />

        {/* Animated Traveling Data Pulses */}
        {!prefersReducedMotion && (
          <>
            {NODES.map((node, i) => (
              <motion.line
                key={`stream-${node.id}`}
                x1={centerX}
                y1={centerY}
                x2={node.x}
                y2={node.y}
                stroke="url(#streamGradient)"
                strokeWidth="1.2"
                strokeDasharray="4 8"
                initial={{ strokeDashoffset: 24 }}
                animate={{ strokeDashoffset: -24 }}
                transition={{
                  duration: 2.8 + i * 0.4,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}
          </>
        )}
      </svg>

      {/* ── CENTRAL INTELLIGENCE ENGINE CORE ── */}
      <motion.div
        initial={prefersReducedMotion ? {} : { scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
      >
        <div className="relative group cursor-pointer">
          {/* Core Outer Aura */}
          <div className="absolute -inset-2.5 rounded-2xl bg-gradient-to-r from-[#120D2B]/20 via-rose-500/20 to-[#120D2B]/20 blur-md group-hover:blur-lg transition-all" />

          {/* Core Card */}
          <div className="relative px-4 py-3 rounded-2xl bg-white border-2 border-[#120D2B]/30 shadow-lg shadow-[#120D2B]/10 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#120D2B] to-[#B42318] text-white flex items-center justify-center shadow-xs">
              <Sparkles size={16} className="animate-pulse" />
            </div>
            <div>
              <span className="text-[9px] font-mono font-bold tracking-wider text-[#120D2B] uppercase flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Active Core
              </span>
              <div className="text-xs font-black text-slate-900 tracking-tight">Hyrevix AI Engine</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── ORBITING CAPABILITY NODES ── */}
      {NODES.map((node) => {
        const Icon = node.icon;
        return (
          <motion.div
            key={node.id}
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: node.delay }}
            style={{
              top: `${node.y}%`,
              left: `${node.x}%`,
              transform: "translate(-50%, -50%)",
            }}
            className="absolute z-10"
          >
            <div className="p-2 sm:px-3 sm:py-2 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-200 shadow-xs hover:border-[#120D2B]/40 hover:shadow-md transition-all flex items-center gap-2 cursor-pointer group">
              <div
                className="w-6 h-6 rounded-lg flex items-center justify-center text-white shrink-0 shadow-2xs"
                style={{ backgroundColor: node.color }}
              >
                <Icon size={12} />
              </div>
              <div className="hidden sm:block">
                <div className="text-[11px] font-bold text-slate-900 leading-none group-hover:text-[#120D2B] transition-colors">
                  {node.label}
                </div>
                <div className="text-[9px] text-slate-400 font-mono mt-0.5">{node.sublabel}</div>
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* Bottom Telemetry Status Pill */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-slate-100 pt-2 bg-white/50 backdrop-blur-xs">
        <span className="flex items-center gap-1.5 text-slate-600">
          <ShieldCheck size={11} className="text-emerald-600" />
          <span>Zero Model Training · Isolated Session</span>
        </span>
        <span className="text-emerald-700 font-bold">100% Deterministic</span>
      </div>
    </div>
  );
}

"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText, Brain, BookOpen, Briefcase, Mic,
  BarChart3, TrendingUp, Dna, Sparkles
} from "lucide-react";

const MODULES = [
  { id: "resume",    label: "Resume Intelligence", icon: FileText,   color: "#3D66A8", desc: "ATS scoring, keyword analysis, inline optimization",          angle: -90,  radius: 190 },
  { id: "career",    label: "Career Intelligence",  icon: TrendingUp, color: "#8B5CF6", desc: "Promotion timelines, salary milestones, role projections",    angle: -30,  radius: 190 },
  { id: "interview", label: "Interview Arena",      icon: Mic,        color: "#0EA5E9", desc: "Voice mock interviews, keyword scoring, feedback loops",      angle:  30,  radius: 190 },
  { id: "jobs",      label: "Job Center",           icon: Briefcase,  color: "#10B981", desc: "AI-curated matches, ATS-compatibility scoring",              angle:  90,  radius: 190 },
  { id: "learning",  label: "Learning Hub",         icon: BookOpen,   color: "#F59E0B", desc: "Personalized weekly learning plans targeting skill gaps",     angle: 150,  radius: 190 },
  { id: "analytics", label: "Analytics",            icon: BarChart3,  color: "#F97316", desc: "Career growth timeline, ATS history, interview metrics",     angle: -150, radius: 190 },
  { id: "skilldna",  label: "Skill DNA",            icon: Dna,        color: "#EC4899", desc: "Competency radar mapping across 12 dimensions",              angle: -60,  radius: 120 },
  { id: "builder",   label: "Resume Builder",       icon: FileText,   color: "#14B8A6", desc: "ATS-optimized templates driven by your career profile",     angle:  60,  radius: 120 },
];

function toRad(deg: number) { return (deg * Math.PI) / 180; }

function getPos(angle: number, radius: number, cx = 0, cy = 0) {
  return {
    x: cx + radius * Math.cos(toRad(angle)),
    y: cy + radius * Math.sin(toRad(angle)),
  };
}

export function EcosystemOrbit({ className = "" }: { className?: string }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const svgSize = 520;
  const cx = svgSize / 2;
  const cy = svgSize / 2;

  const hoveredModule = MODULES.find((m) => m.id === hovered);

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* ── Info tooltip for hovered module ── */}
      <div className="h-16 mb-4 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {hoveredModule ? (
            <motion.div
              key={hoveredModule.id}
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="card-glass rounded-2xl px-6 py-3 text-center"
              style={{ border: `1px solid ${hoveredModule.color}30`, boxShadow: `0 0 32px ${hoveredModule.color}18` }}
            >
              <div className="text-[11px] font-black text-text-primary mb-0.5">{hoveredModule.label}</div>
              <div className="text-[10px] text-text-muted max-w-[320px]">{hoveredModule.desc}</div>
            </motion.div>
          ) : (
            <motion.div
              key="default"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[11px] text-text-faint"
            >
              Hover any module to see how it connects
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── SVG Orbit ── */}
      <div className="relative" style={{ width: svgSize, height: svgSize, maxWidth: "100%" }}>
        <svg
          viewBox={`0 0 ${svgSize} ${svgSize}`}
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {/* Orbit ring (outer) */}
          <circle cx={cx} cy={cy} r={190} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="4 8" />
          {/* Orbit ring (inner) */}
          <circle cx={cx} cy={cy} r={120} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="3 6" />

          {/* Connection lines from center to each module */}
          {MODULES.map((mod) => {
            const pos = getPos(mod.angle, mod.radius, cx, cy);
            const isActive = hovered === mod.id;
            return (
              <motion.line
                key={mod.id}
                x1={cx} y1={cy} x2={pos.x} y2={pos.y}
                stroke={isActive ? mod.color : "rgba(255,255,255,0.05)"}
                strokeWidth={isActive ? 1.5 : 0.8}
                strokeDasharray={isActive ? "none" : "3 5"}
                style={{ transition: "stroke 0.3s ease, stroke-width 0.3s ease" }}
              />
            );
          })}

          {/* Cross-connections for active module */}
          {hovered && MODULES.map((mod) => {
            if (mod.id === hovered) return null;
            const activePos = getPos(MODULES.find(m => m.id === hovered)!.angle, MODULES.find(m => m.id === hovered)!.radius, cx, cy);
            const modPos = getPos(mod.angle, mod.radius, cx, cy);
            return (
              <motion.line
                key={`cross-${mod.id}`}
                x1={activePos.x} y1={activePos.y} x2={modPos.x} y2={modPos.y}
                stroke="rgba(196,72,110,0.10)"
                strokeWidth="0.8"
                strokeDasharray="2 4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              />
            );
          })}
        </svg>

        {/* ── Center Node ── */}
        <motion.div
          className="absolute rounded-full flex items-center justify-center"
          style={{
            width: 96, height: 96,
            left: cx - 48, top: cy - 48,
            background: "radial-gradient(circle, rgba(16, 40, 68,0.28), rgba(90,18,48,0.18))",
            border: "1px solid rgba(196,72,110,0.30)",
            boxShadow: "0 0 40px rgba(16, 40, 68,0.22), 0 0 80px rgba(16, 40, 68,0.10)",
          }}
          animate={{ boxShadow: hovered
            ? "0 0 60px rgba(16, 40, 68,0.38), 0 0 100px rgba(16, 40, 68,0.18)"
            : "0 0 40px rgba(16, 40, 68,0.22), 0 0 80px rgba(16, 40, 68,0.10)"
          }}
          transition={{ duration: 0.5 }}
        >
          {/* Outer pulse ring */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ border: "1px solid rgba(196,72,110,0.25)" }}
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
          />
          <div className="flex flex-col items-center text-center px-2">
            <Sparkles size={20} className="text-burgundy-light mb-1" />
            <div className="text-[9px] font-black uppercase tracking-wider text-burgundy-light leading-tight">
              Career<br />Intelligence
            </div>
          </div>
        </motion.div>

        {/* ── Module Nodes ── */}
        {MODULES.map((mod) => {
          const pos = getPos(mod.angle, mod.radius, cx, cy);
          const Icon = mod.icon;
          const isActive = hovered === mod.id;
          const nodeSize = 52;

          return (
            <motion.button
              key={mod.id}
              className="absolute flex flex-col items-center gap-1.5 group cursor-pointer"
              style={{
                left: pos.x - nodeSize / 2,
                top: pos.y - nodeSize / 2,
                width: nodeSize,
                height: nodeSize,
              }}
              onMouseEnter={() => setHovered(mod.id)}
              onMouseLeave={() => setHovered(null)}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.95 }}
            >
              <div
                className="w-full h-full rounded-2xl flex items-center justify-center"
                style={{
                  background: isActive ? mod.color + "22" : "rgba(14,14,19,0.90)",
                  border: `1.5px solid ${isActive ? mod.color + "60" : "rgba(255,255,255,0.08)"}`,
                  boxShadow: isActive ? `0 0 24px ${mod.color}30` : "none",
                  backdropFilter: "blur(12px)",
                  transition: "all 0.3s ease",
                }}
              >
                <Icon size={20} style={{ color: isActive ? mod.color : "rgba(255,255,255,0.45)" }} />
              </div>

              {/* Label */}
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 4 }}
                className="absolute text-center pointer-events-none"
                style={{
                  top: "100%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  marginTop: 6,
                  width: 100,
                }}
              >
                <span
                  className="text-[8px] font-bold leading-tight"
                  style={{ color: mod.color }}
                >
                  {mod.label}
                </span>
              </motion.div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export default EcosystemOrbit;

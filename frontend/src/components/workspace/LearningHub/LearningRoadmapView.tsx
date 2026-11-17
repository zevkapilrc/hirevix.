"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play, ExternalLink, Clock, Eye, Zap, RefreshCw,
  BookOpen, ChevronRight, AlertTriangle, Wifi
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import { getLearningResources } from "@/src/lib/services/learningService";
import type { LearningResource, SkillGap } from "@/src/lib/services/types";

// ── Skill Gap badge ───────────────────────────────────────────────
function GapBadge({ gap }: { gap: SkillGap }) {
  const color =
    gap.importance === "critical" ? "#EF4444" :
    gap.importance === "high" ? "#F59E0B" :
    "#1B1535";

  const statusBg =
    gap.status === "missing" ? "rgba(239,68,68,0.1)" :
    gap.status === "partial" ? "rgba(245,158,11,0.1)" :
    "rgba(5,150,105,0.1)";

  return (
    <div
      className="flex items-center justify-between p-3 rounded-xl transition-all"
      style={{ background: statusBg, border: `1px solid ${color}20` }}
    >
      <div className="flex items-center gap-2 min-w-0">
        <div
          className="w-2 h-2 rounded-full shrink-0"
          style={{ background: color }}
        />
        <span className="text-[12px] font-semibold truncate" style={{ color: "var(--text)" }}>
          {gap.skill}
        </span>
      </div>
      <div className="flex items-center gap-2 shrink-0 ml-2">
        <div className="flex items-center gap-1">
          <div
            className="h-1.5 rounded-full overflow-hidden"
            style={{ width: 48, background: "var(--border)" }}
          >
            <div
              className="h-full rounded-full"
              style={{ width: `${gap.yourLevel}%`, background: color }}
            />
          </div>
          <span className="text-[9px] font-mono" style={{ color: "var(--text-faint)" }}>
            {gap.yourLevel}%
          </span>
        </div>
        <span
          className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
          style={{ background: `${color}20`, color }}
        >
          {gap.importance}
        </span>
      </div>
    </div>
  );
}

// ── Resource Card ─────────────────────────────────────────────────
function ResourceCard({ resource }: { resource: LearningResource }) {
  return (
    <motion.a
      href={resource.videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-2xl overflow-hidden no-underline transition-all duration-200 group"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow-card)",
      }}
      whileHover={{ y: -2, boxShadow: "var(--shadow-md)" }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
        {resource.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={resource.thumbnailUrl}
            alt={resource.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: "var(--bg-elevated)" }}
          >
            <Play size={24} style={{ color: "var(--text-faint)" }} />
          </div>
        )}
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ background: "rgba(0,0,0,0.4)" }}>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "rgba(16, 40, 68,0.9)" }}
          >
            <Play size={16} className="text-white" fill="white" />
          </div>
        </div>
        {/* Duration badge */}
        {resource.duration && (
          <div
            className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[9px] font-bold font-mono"
            style={{ background: "rgba(0,0,0,0.75)", color: "#fff" }}
          >
            {resource.duration}
          </div>
        )}
        {/* Skill tag */}
        <div
          className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-bold"
          style={{ background: "var(--burgundy)", color: "#fff" }}
        >
          {resource.skill}
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <h4
          className="text-[12px] font-bold leading-snug mb-1 line-clamp-2 group-hover:text-burgundy-light transition-colors"
          style={{ color: "var(--text)" }}
        >
          {resource.title}
        </h4>
        <div className="flex items-center justify-between mt-2">
          <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
            {resource.channelName}
          </span>
          <span
            className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded"
            style={{
              background:
                resource.difficulty === "beginner" ? "rgba(5,150,105,0.1)" :
                resource.difficulty === "advanced" ? "rgba(239,68,68,0.1)" :
                "rgba(150,52,82,0.1)",
              color:
                resource.difficulty === "beginner" ? "#10B981" :
                resource.difficulty === "advanced" ? "#EF4444" :
                "#1B1535",
            }}
          >
            {resource.difficulty}
          </span>
        </div>
      </div>
    </motion.a>
  );
}

// ── Main Learning Roadmap View ────────────────────────────────────
export function LearningRoadmapView() {
  const { resumeAnalysis, skillGaps } = useResume();

  const [resources, setResources] = useState<LearningResource[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadResources = useCallback(async () => {
    if (skillGaps.length === 0) return;
    setLoading(true);
    setError("");
    try {
      const result = await getLearningResources(skillGaps);
      setResources(result);
    } catch (err) {
      console.error("[LearningRoadmapView] error:", err);
      setError("Failed to load resources.");
    } finally {
      setLoading(false);
    }
  }, [skillGaps]);

  // Load whenever skill gaps change (e.g. new resume analyzed)
  useEffect(() => {
    loadResources();
  }, [loadResources]);

  if (!resumeAnalysis) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-20 text-center px-8">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
          style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}
        >
          <BookOpen size={26} style={{ color: "var(--text-faint)" }} />
        </div>
        <h3 className="font-bold text-lg mb-2" style={{ color: "var(--text)" }}>
          Analyze your resume first
        </h3>
        <p className="text-sm max-w-sm" style={{ color: "var(--text-muted)" }}>
          Learning Path is powered by your Skill Gap list. Upload and analyze your resume to get
          personalized YouTube resources for every gap.
        </p>
      </div>
    );
  }

  const missingGaps = skillGaps.filter((g) => g.status !== "present");

  return (
    <div className="p-6 flex flex-col gap-6">
      {/* Skill gaps section */}
      <div
        className="rounded-2xl p-5"
        style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-[14px]" style={{ color: "var(--text)" }}>
              Your Skill Gaps
            </h3>
            <p className="text-[11px] mt-0.5" style={{ color: "var(--text-muted)" }}>
              {missingGaps.length} skills to develop for{" "}
              <span style={{ color: "var(--burgundy-light)", fontWeight: 600 }}>
                {resumeAnalysis.detectedRole}
              </span>
            </p>
          </div>
          <button
            onClick={loadResources}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold cursor-pointer transition-all border-none"
            style={{ background: "var(--bg-card)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
          >
            <RefreshCw size={11} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {skillGaps.map((gap) => (
            <GapBadge key={gap.skill} gap={gap} />
          ))}
        </div>
      </div>

      {/* Learning resources */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-[14px]" style={{ color: "var(--text)" }}>
            Curated Resources
          </h3>
          <div className="flex items-center gap-1 text-[10px]" style={{ color: "var(--text-muted)" }}>
            <Wifi size={9} className="text-green-500" />
            YouTube · Auto-updated
          </div>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden animate-pulse" style={{ background: "var(--bg-elevated)" }}>
                <div className="aspect-video" style={{ background: "var(--border)" }} />
                <div className="p-3 space-y-2">
                  <div className="h-3 rounded" style={{ background: "var(--border)", width: "80%" }} />
                  <div className="h-2 rounded" style={{ background: "var(--border)", width: "50%" }} />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div
            className="flex items-center gap-2 p-4 rounded-xl text-sm"
            style={{ background: "rgba(239,68,68,0.1)", color: "#EF4444", border: "1px solid rgba(239,68,68,0.2)" }}
          >
            <AlertTriangle size={14} />
            {error}
          </div>
        ) : resources.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-center">
            <BookOpen size={28} style={{ color: "var(--text-faint)" }} className="mb-3" />
            <p style={{ color: "var(--text-muted)" }} className="text-sm font-medium">
              No resources found
            </p>
            <p style={{ color: "var(--text-faint)" }} className="text-xs mt-1">
              All your skills are present, or no resources available for these gaps.
            </p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {resources.map((r) => (
                <ResourceCard key={r.id} resource={r} />
              ))}
            </div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

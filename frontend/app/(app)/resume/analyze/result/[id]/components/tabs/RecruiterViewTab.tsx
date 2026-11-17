"use client";

import React from "react";
import {
  Eye,
  CheckCircle2,
  XCircle,
  Minus,
  AlertTriangle,
  Clock,
  BarChart3,
  FileText,
  Info,
} from "lucide-react";

interface AttentionArea {
  area: string;
  visibility: "high" | "medium" | "low";
  note: string;
}

interface Readability {
  wordCount: number;
  density: "low" | "medium" | "high";
  whiteSpaceScore: number;
  avgBulletLength: number;
}

interface FirstImpressionCheck {
  check: string;
  passed: boolean;
  note: string;
}

interface RedFlag {
  flag: string;
  detail: string;
  severity: "neutral" | "minor" | "major";
}

interface RecruiterViewTabProps {
  scanSimulation: { attentionAreas: AttentionArea[] };
  readability: Readability;
  firstImpression: FirstImpressionCheck[];
  redFlags: RedFlag[];
}

const VISIBILITY_CONFIG = {
  high: { color: "bg-emerald-500", text: "text-emerald-700", label: "High", width: "w-full" },
  medium: { color: "bg-amber-400", text: "text-amber-700", label: "Medium", width: "w-2/3" },
  low: { color: "bg-red-400", text: "text-red-700", label: "Low", width: "w-1/3" },
};

const FLAG_SEVERITY_CONFIG = {
  neutral: { icon: <Info size={14} className="text-slate-500" />, bg: "bg-slate-50", border: "border-slate-200" },
  minor: { icon: <AlertTriangle size={14} className="text-amber-600" />, bg: "bg-amber-50", border: "border-amber-200" },
  major: { icon: <AlertTriangle size={14} className="text-red-600" />, bg: "bg-red-50", border: "border-red-200" },
};

export function RecruiterViewTab({
  scanSimulation,
  readability,
  firstImpression,
  redFlags,
}: RecruiterViewTabProps) {
  return (
    <div className="space-y-6" role="tabpanel" id="tabpanel-recruiter-view">
      {/* 6-Second Scan Simulation */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 m-0 mb-1 flex items-center gap-2">
          <Eye size={16} className="text-[var(--hx-primary)]" />
          6-Second Scan Simulation
        </h3>
        <p className="text-[11px] text-slate-500 m-0 mb-4">
          What a recruiter notices in the first 6 seconds of reviewing your resume.
        </p>

        <div className="space-y-3">
          {scanSimulation.attentionAreas.map((area) => {
            const config = VISIBILITY_CONFIG[area.visibility];
            return (
              <div key={area.area} className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 w-[130px] shrink-0">
                  {area.area}
                </span>
                <div className="flex-1 flex items-center gap-2">
                  <div className="flex-1 h-2.5 rounded-full bg-slate-100 max-w-[200px]">
                    <div className={`h-full rounded-full ${config.color} ${config.width} transition-all`} />
                  </div>
                  <span className={`text-[10px] font-bold ${config.text} w-[50px]`}>
                    {config.label}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 hidden sm:inline">{area.note}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Readability Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          icon={<FileText size={16} className="text-blue-600" />}
          label="Word Count"
          value={readability.wordCount.toString()}
          subtitle="words total"
        />
        <StatCard
          icon={<BarChart3 size={16} className="text-purple-600" />}
          label="Density"
          value={readability.density.charAt(0).toUpperCase() + readability.density.slice(1)}
          subtitle="content density"
        />
        <StatCard
          icon={<Eye size={16} className="text-emerald-600" />}
          label="White Space"
          value={`${readability.whiteSpaceScore}%`}
          subtitle="readability score"
        />
        <StatCard
          icon={<Clock size={16} className="text-amber-600" />}
          label="Avg Bullet"
          value={`${readability.avgBulletLength}`}
          subtitle="words per bullet"
        />
      </div>

      {/* First Impression Checklist */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 m-0 mb-4 flex items-center gap-2">
          <CheckCircle2 size={16} className="text-emerald-600" />
          First Impression Checklist
        </h3>
        <div className="space-y-2.5">
          {firstImpression.map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
              {item.passed ? (
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <span className="text-sm font-semibold text-slate-900">{item.check}</span>
                <p className="text-[11px] text-slate-500 m-0 mt-0.5">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Red Flags */}
      {redFlags.length > 0 && (
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 m-0 mb-1 flex items-center gap-2">
            <AlertTriangle size={16} className="text-amber-600" />
            Potential Concerns
          </h3>
          <p className="text-[11px] text-slate-500 m-0 mb-4">
            These are flagged neutrally as patterns recruiters sometimes notice, not automatic disqualifiers.
          </p>
          <div className="space-y-2.5">
            {redFlags.map((flag, i) => {
              const config = FLAG_SEVERITY_CONFIG[flag.severity];
              return (
                <div key={i} className={`flex items-start gap-3 p-3.5 rounded-xl ${config.bg} border ${config.border}`}>
                  <span className="shrink-0 mt-0.5">{config.icon}</span>
                  <div>
                    <span className="text-sm font-semibold text-slate-900">{flag.flag}</span>
                    <p className="text-[11px] text-slate-600 m-0 mt-0.5">{flag.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  subtitle,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtitle: string;
}) {
  return (
    <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
      <div className="flex items-center gap-2 mb-1.5">
        {icon}
        <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
          {label}
        </span>
      </div>
      <div className="text-xl font-black text-slate-900 tracking-tight">{value}</div>
      <span className="text-[11px] text-slate-500">{subtitle}</span>
    </div>
  );
}

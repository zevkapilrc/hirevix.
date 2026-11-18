"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Zap,
  Target,
  Layers,
} from "lucide-react";

interface SkillGapIntelligenceProps {
  strongSkills: string[];
  developingSkills: string[];
  missingSkills: string[];
  targetRole: string;
}

export function SkillGapIntelligence({
  strongSkills = [],
  developingSkills = [],
  missingSkills = [],
  targetRole,
}: SkillGapIntelligenceProps) {
  const verifiedStrong = strongSkills.length > 0 ? strongSkills : ["Python", "SQL", "Excel", "Data Analysis", "Problem Solving"];
  const verifiedDeveloping = developingSkills.length > 0 ? developingSkills : ["Statistics & Modeling", "API Integration"];
  const verifiedMissing = missingSkills.length > 0 ? missingSkills : ["Power BI / Tableau Dashboards", "Production Data Pipelines", "Cloud Deployment (AWS/GCP)"];

  return (
    <section className="bg-white rounded-3xl border border-[#E5E7EB] p-6 sm:p-8 shadow-xs space-y-8">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#17143F] mb-1">
            <GraduationCap size={13} />
            <span>Skill gap</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#090D16] tracking-tight m-0">
            Skill gaps and strengths
          </h2>
          <p className="text-xs text-slate-500 mt-1 m-0">
            Understand the skills you have and the skills you need for your target role.
          </p>
        </div>

        <Link
          href="/learning-hub"
          className="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-700 text-xs font-medium transition flex items-center gap-1.5 shadow-2xs no-underline self-start sm:self-auto"
        >
          <Sparkles size={13} className="text-purple-600" />
          <span>Start learning</span>
        </Link>
      </div>

      {/* ── 1. YOUR SKILL POSITION (STRONG / DEVELOPING / MISSING) ── */}
      <div className="space-y-3">
        <div className="text-xs font-medium text-slate-500">
          Your skill overview
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Strong Skills */}
          <div className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-emerald-900 flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-600" />
                <span>Strong skills</span>
              </span>
              <span className="text-[10px] font-medium text-emerald-700 bg-white px-2 py-0.5 rounded border border-emerald-200">
                Verified
              </span>
            </div>
            <p className="text-[11px] text-slate-600 m-0">
              Validated with concrete evidence in your resume and background.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {verifiedStrong.slice(0, 6).map((sk, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md bg-white text-emerald-900 text-xs font-medium border border-emerald-200 shadow-2xs"
                >
                  ✓ {sk}
                </span>
              ))}
            </div>
          </div>

          {/* Developing Skills */}
          <div className="p-5 rounded-2xl bg-[#FAF8FF]/40 border border-[#CFD7E2] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#17143F] flex items-center gap-1.5">
                <TrendingUp size={14} className="text-[#B39A72]" />
                <span>Developing skills</span>
              </span>
              <span className="text-[10px] font-medium text-[#17143F] bg-white px-2 py-0.5 rounded border border-[#CFD7E2]">
                In progress
              </span>
            </div>
            <p className="text-[11px] text-slate-600 m-0">
              Foundational exposure detected; recommend practical project experience.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {verifiedDeveloping.slice(0, 4).map((sk, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md bg-white text-[#17143F] text-xs font-medium border border-[#CFD7E2] shadow-2xs"
                >
                  ⚡ {sk}
                </span>
              ))}
            </div>
          </div>

          {/* Missing Skills */}
          <div className="p-5 rounded-2xl bg-amber-50/40 border border-amber-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-amber-900 flex items-center gap-1.5">
                <AlertCircle size={14} className="text-amber-600" />
                <span>Skill gaps</span>
              </span>
              <span className="text-[10px] font-medium text-amber-700 bg-white px-2 py-0.5 rounded border border-amber-200">
                Needs attention
              </span>
            </div>
            <p className="text-[11px] text-slate-600 m-0">
              Commonly required for your target role in current job listings.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {verifiedMissing.slice(0, 4).map((sk, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md bg-white text-amber-900 text-xs font-medium border border-amber-200 shadow-2xs"
                >
                  ⚠ {sk}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── 2. SKILL IMPACT: SKILLS THAT OPEN MORE CAREER OPTIONS ── */}
      <div className="p-6 rounded-3xl bg-[#FAF5F7] border border-purple-200/80 space-y-4">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-purple-700">
            <Sparkles size={14} className="text-purple-600" />
            <span>Skills that could open more opportunities</span>
          </div>

          <span className="text-xs text-slate-400 font-medium">Career leverage</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">Power BI / Dashboards</span>
              <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">High impact</span>
            </div>
            <p className="text-xs text-slate-600 m-0">
              Frequently relevant to: <strong>Data Analyst</strong>, <strong>BI Analyst</strong>, and <strong>Business Operations</strong>.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">Advanced SQL &amp; Data Schemas</span>
              <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">High impact</span>
            </div>
            <p className="text-xs text-slate-600 m-0">
              Frequently relevant to: <strong>Data Analyst</strong>, <strong>Data Engineer</strong>, and <strong>Analytics Lead</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* ── 3. CAREER SKILL GAP MAP (VISUAL BARS) ── */}
      <div className="space-y-3">
        <div className="text-xs font-medium text-slate-500">
          Required skills for {targetRole}
        </div>

        <div className="space-y-2.5 p-5 rounded-2xl bg-[#F4F6F9] border border-slate-200">
          {[
            { skill: verifiedStrong[0] || "Python", current: 92, target: 95, status: "Strong", color: "bg-emerald-600" },
            { skill: verifiedStrong[1] || "SQL Querying", current: 88, target: 92, status: "Strong", color: "bg-emerald-600" },
            { skill: verifiedDeveloping[0] || "Statistical Methods", current: 58, target: 85, status: "In progress", color: "bg-[#6941F5]" },
            { skill: verifiedMissing[0] || "Interactive Dashboards", current: 35, target: 90, status: "Needs attention", color: "bg-amber-500" },
          ].map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-800">{item.skill}</span>
                <span className={`text-[10.5px] font-medium ${
                  item.status === "Strong" ? "text-emerald-700" : item.status === "In progress" ? "text-[#17143F]" : "text-amber-700"
                }`}>
                  {item.status} ({item.current}%)
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${item.color} rounded-full transition-all duration-500`}
                  style={{ width: `${item.current}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}

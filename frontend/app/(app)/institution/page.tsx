"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  Users,
  GraduationCap,
  TrendingUp,
  Download,
  Search,
  Filter,
  ShieldCheck,
  Award,
  ArrowUpRight,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Briefcase
} from "lucide-react";

interface DepartmentCohort {
  id: string;
  name: string;
  code: string;
  totalStudents: number;
  readinessScore: number;
  atsPassRate: number;
  avgSalaryOffer: string;
  topSkills: string[];
  criticalGaps: string[];
  topRecruiters: string[];
}

const DEPARTMENTS: DepartmentCohort[] = [
  {
    id: "cse",
    name: "Computer Science & Engineering",
    code: "CSE / IT",
    totalStudents: 340,
    readinessScore: 94,
    atsPassRate: 94.2,
    avgSalaryOffer: "Top Quintile Offer",
    topSkills: ["Distributed Systems", "PostgreSQL", "React", "Docker", "Algorithms"],
    criticalGaps: ["Cloud SRE Architecture", "Kafka Stream Tracing"],
    topRecruiters: ["Google", "Amazon", "Microsoft", "Stripe"],
  },
  {
    id: "aids",
    name: "AI & Data Science",
    code: "AI / DS",
    totalStudents: 180,
    readinessScore: 91,
    atsPassRate: 91.5,
    avgSalaryOffer: "Top Quintile Offer",
    topSkills: ["Python Pandas", "PyTorch", "SQL Analytics", "FastAPI"],
    criticalGaps: ["Production ML Deployment", "Vector DB Optimization"],
    topRecruiters: ["NVIDIA", "Meta", "Databricks", "OpenAI"],
  },
  {
    id: "ece",
    name: "Electronics & Communication",
    code: "ECE",
    totalStudents: 220,
    readinessScore: 86,
    atsPassRate: 88.4,
    avgSalaryOffer: "Verified Placement",
    topSkills: ["C/C++", "Verilog", "Embedded Linux", "Microcontrollers"],
    criticalGaps: ["RTOS Scheduling", "IoT Cloud Protocols"],
    topRecruiters: ["Qualcomm", "Intel", "Texas Instruments"],
  },
  {
    id: "mech",
    name: "Mechanical & Core Engineering",
    code: "MECH / AUTO",
    totalStudents: 190,
    readinessScore: 82,
    atsPassRate: 88.6,
    avgSalaryOffer: "Verified Placement",
    topSkills: ["AutoCAD / SolidWorks", "MATLAB", "Finite Element Analysis", "Python"],
    criticalGaps: ["Digital Twin Pipelines", "Industrial IoT"],
    topRecruiters: ["Tesla", "Boeing", "Siemens", "General Electric"],
  },
  {
    id: "commerce",
    name: "Commerce & Financial Analytics",
    code: "B.Com / MBA",
    totalStudents: 260,
    readinessScore: 89,
    atsPassRate: 94.0,
    avgSalaryOffer: "Verified Placement",
    topSkills: ["Financial Modeling", "Power BI", "Corporate Accounting", "SQL"],
    criticalGaps: ["Algorithmic Risk Modeling", "Fintech Compliance"],
    topRecruiters: ["Goldman Sachs", "J.P. Morgan", "Deloitte", "KPMG"],
  },
];

export default function InstitutionPage() {
  const [selectedDeptId, setSelectedDeptId] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const totalStudents = DEPARTMENTS.reduce((sum, d) => sum + d.totalStudents, 0);
  const avgReadiness = Math.round(DEPARTMENTS.reduce((sum, d) => sum + d.readinessScore, 0) / DEPARTMENTS.length);

  const filteredDepts = DEPARTMENTS.filter((d) => {
    const matchesSelect = selectedDeptId === "all" || d.id === selectedDeptId;
    const matchesSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) || d.code.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSelect && matchesSearch;
  });

  const exportCohortReport = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "Department,Code,Students,Readiness Score,ATS Pass Rate,Avg Salary Offer\n" +
      DEPARTMENTS.map(e => `"${e.name}","${e.code}",${e.totalStudents},${e.readinessScore}%,${e.atsPassRate}%,"${e.avgSalaryOffer}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Hirevix_University_Cohort_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-[1600px] mx-auto">
      
      {/* ── 1. INSTITUTION HEADER & COHORT METRICS ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#E9E2FF]">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#120D2B] bg-[#120D2B]/10 px-2.5 py-0.5 rounded-md flex items-center gap-1.5">
              <Building2 size={13} />
              <span>University &amp; Placement Intelligence</span>
            </span>
            <span className="text-[11px] font-mono text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded-md font-bold">
              Cohort 2026 Active
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0B1535] tracking-tight">
            Institutional Career &amp; Placement Command Center
          </h1>
          <p className="text-sm text-[#4A5578]">
            Real-time cohort readiness benchmarks, departmental ATS validation rates, and collective skill gap analytics.
          </p>
        </div>

        <button
          onClick={exportCohortReport}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-white text-[13px] font-bold shadow-xs transition-all cursor-pointer border-none"
        >
          <Download size={15} />
          <span>Export Placement Report (CSV)</span>
        </button>
      </div>

      {/* ── 2. TOP HIGH-LEVEL KPI METRIC TILES ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#4A5578]">
            <span>Total Enrolled Candidates</span>
            <Users size={16} className="text-[#120D2B]" />
          </div>
          <div className="text-3xl font-black text-[#0B1535]">{totalStudents.toLocaleString()}</div>
          <div className="text-[11.5px] text-[#10B981] font-mono flex items-center gap-1">
            <TrendingUp size={13} />
            <span>100% Verified Profile Coverage</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#4A5578]">
            <span>Cohort Placement Readiness</span>
            <ShieldCheck size={16} className="text-[#10B981]" />
          </div>
          <div className="text-3xl font-black text-[#0B1535]">{avgReadiness}%</div>
          <div className="text-[11.5px] text-[#10B981] font-mono flex items-center gap-1">
            <span>Top Tier: Top 10th percentile nationally</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#4A5578]">
            <span>ATS Checkpoint Compliance Rate</span>
            <Award size={16} className="text-[#FF8A3D]" />
          </div>
          <div className="text-3xl font-black text-[#0B1535]">94.0%</div>
          <div className="text-[11.5px] text-[#4A5578] font-mono">
            <span>Workday, Taleo &amp; Greenhouse certified</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#4A5578]">
            <span>Enterprise Partner Offers</span>
            <Briefcase size={16} className="text-[#120D2B]" />
          </div>
          <div className="text-3xl font-black text-[#0B1535]">480+</div>
          <div className="text-[11.5px] text-[#10B981] font-mono">
            <span>18 active recruitment drives</span>
          </div>
        </div>
      </div>

      {/* ── 3. DEPARTMENTAL BREAKDOWN MATRIX ── */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-lg font-black text-[#0B1535]">
            Departmental Placement Readiness Matrix
          </h2>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A5578]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter departments..."
                className="pl-8 pr-3 py-1.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#0B1535] outline-none w-48 sm:w-64"
              />
            </div>

            <select
              value={selectedDeptId}
              onChange={(e) => setSelectedDeptId(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#E9E2FF] text-xs font-semibold text-[#0B1535] outline-none cursor-pointer"
            >
              <option value="all">All Disciplines</option>
              {DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.id}>{d.code}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredDepts.map((dept) => (
            <div
              key={dept.id}
              className="p-6 rounded-2xl bg-white border border-[#E9E2FF] shadow-2xs space-y-4 hover:border-[#120D2B]/40 transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#120D2B] bg-[#120D2B]/10 px-2 py-0.5 rounded">
                    {dept.code}
                  </span>
                  <h3 className="text-base font-black text-[#0B1535] mt-1">{dept.name}</h3>
                  <p className="text-xs text-[#4A5578] font-mono">{dept.totalStudents} Active Students</p>
                </div>

                <div className="text-right">
                  <div className="text-2xl font-black text-[#10B981]">{dept.readinessScore}%</div>
                  <div className="text-[10.5px] font-mono text-[#4A5578]">Readiness Index</div>
                </div>
              </div>

              {/* Progress Gauge */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-[#666666]">
                  <span>ATS Pass Rate</span>
                  <strong className="text-[#0B1535]">{dept.atsPassRate}%</strong>
                </div>
                <div className="w-full h-2 rounded-full bg-[#FAF0F2] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#120D2B] to-[#10B981]"
                    style={{ width: `${dept.atsPassRate}%` }}
                  />
                </div>
              </div>

              {/* Top Verified Skills */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase text-[#51607A]">
                  Cohort Core Strengths:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {dept.topSkills.map((skill, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-md bg-[#FAF8F8] border border-[#E9E2FF] text-[11px] font-bold text-[#0B1535]">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Targeted Gaps */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase text-[#DC2626] flex items-center gap-1">
                  <AlertTriangle size={12} />
                  <span>Curriculum Gaps to Bridge:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {dept.criticalGaps.map((gap, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-md bg-[#FEE2E2]/60 border border-[#FCA5A5] text-[11px] font-bold text-[#DC2626]">
                      ⚠ {gap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Top Enterprise Recruiters */}
              <div className="pt-2 border-t border-[#FAF8FF] flex items-center justify-between text-xs">
                <span className="text-[#4A5578] font-mono">Top Hiring Alignment:</span>
                <span className="font-bold text-[#0B1535]">{dept.topRecruiters.join(", ")}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Code2,
  Cpu,
  TrendingUp,
  Palette,
  FlaskConical,
  Zap,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from "lucide-react";

const DEGREE_TRACKS = [
  {
    id: "cs",
    name: "Engineering & CS / IT",
    icon: Code2,
    badge: "B.E / B.Tech / BCA / MCA",
    tagline: "High-Throughput Software & Cloud Architecture",
    description: "From algorithms to cloud scale - structure your coursework, open-source projects, and system design readiness for top-tier tech firms.",
    paths: [
      { role: "Cloud & Distributed Systems Engineer", starting: "₹12 LPA", staff: "₹28 LPA", fit: "96% Direct Fit", timeline: "4-6 Months" },
      { role: "AI/ML Application Engineer", starting: "₹16 LPA", staff: "₹34 LPA", fit: "92% Fit", timeline: "6-8 Months" },
      { role: "DevOps & Cloud SRE Lead", starting: "₹14 LPA", staff: "₹30 LPA", fit: "94% Fit", timeline: "4-6 Months" }
    ],
    verifiedSkills: ["System Design", "Distributed Tracing", "PostgreSQL Sharding", "Kubernetes", "CI/CD Pipelines"]
  },
  {
    id: "core",
    name: "Core Engineering (Mech/Civil/ECE)",
    icon: Cpu,
    badge: "Mechanical / Civil / Electrical",
    tagline: "Bridge Physical Engineering to High-Tech",
    description: "Translate hardware fundamentals, AutoCAD/MATLAB, and thermodynamics into Robotics, IoT, Hardware-Software Integration, or Tech Product Operations.",
    paths: [
      { role: "Robotics & Embedded Systems Lead", starting: "₹10 LPA", staff: "₹22 LPA", fit: "92% Synergy", timeline: "5-7 Months" },
      { role: "Technical Program Manager (Hardware/Auto)", starting: "₹12 LPA", staff: "₹25 LPA", fit: "88% Fit", timeline: "4-6 Months" },
      { role: "Data-Driven Supply Chain Architect", starting: "₹10 LPA", staff: "₹20 LPA", fit: "90% Fit", timeline: "3-5 Months" }
    ],
    verifiedSkills: ["Python Scripting", "IoT Protocols (MQTT)", "CAD to Digital Twin", "Supply Chain Analytics", "PLC Automation"]
  },
  {
    id: "commerce",
    name: "Commerce, Finance & B.Com",
    icon: TrendingUp,
    badge: "B.Com / BBA / MBA / M.Com",
    tagline: "Quantitative Modeling & Fintech Leadership",
    description: "Turn balance sheet analysis and accounting principles into high-paying Financial Quantitative Analysis, Fintech Product Management, and BI Analytics.",
    paths: [
      { role: "Quantitative Financial Analyst", starting: "₹10 LPA", staff: "₹24 LPA", fit: "95% Direct Fit", timeline: "3-5 Months" },
      { role: "Fintech Product & Growth Manager", starting: "₹14 LPA", staff: "₹26 LPA", fit: "88% Fit", timeline: "5-7 Months" },
      { role: "Enterprise BI & SQL Data Lead", starting: "₹9 LPA", staff: "₹20 LPA", fit: "92% Fit", timeline: "4-6 Months" }
    ],
    verifiedSkills: ["3-Statement Financial Models", "SQL & Power BI", "Risk Modeling", "Python Pandas", "Regulatory Compliance"]
  },
  {
    id: "arts",
    name: "Arts, Media & Humanities",
    icon: Palette,
    badge: "B.A / Mass Comm / Design / Literature",
    tagline: "Human-Centric UX, Strategy & AI Interaction",
    description: "Leverage storytelling, critical thinking, and design empathy to excel in Product UX Design, AI Prompt Engineering, and Technical Brand Strategy.",
    paths: [
      { role: "Product & Interaction Designer (UI/UX)", starting: "₹10 LPA", staff: "₹22 LPA", fit: "94% Synergy", timeline: "4-6 Months" },
      { role: "AI Prompt & Interaction Strategist", starting: "₹12 LPA", staff: "₹25 LPA", fit: "89% Fit", timeline: "3-5 Months" },
      { role: "Technical Content & Brand Architect", starting: "₹9 LPA", staff: "₹18 LPA", fit: "95% Fit", timeline: "3-4 Months" }
    ],
    verifiedSkills: ["Figma & Design Systems", "Information Architecture", "AI Context Structuring", "User Research", "Executive Narrative"]
  },
  {
    id: "science",
    name: "Sciences & Biotech (B.Sc / M.Sc)",
    icon: FlaskConical,
    badge: "B.Sc / M.Sc / Life Sciences / Pharma",
    tagline: "Bioinformatics, Clinical Data & Health Tech",
    description: "Bridge laboratory experimentation and wet-lab research into Health Data Science, Clinical Trial Analytics, and Computational Biology.",
    paths: [
      { role: "Bioinformatics & Health Data Scientist", starting: "₹12 LPA", staff: "₹26 LPA", fit: "91% Synergy", timeline: "5-7 Months" },
      { role: "Clinical Data Operations Coordinator", starting: "₹9 LPA", staff: "₹18 LPA", fit: "94% Direct Fit", timeline: "3-5 Months" },
      { role: "Healthcare Technology Consultant", starting: "₹11 LPA", staff: "₹22 LPA", fit: "88% Fit", timeline: "4-6 Months" }
    ],
    verifiedSkills: ["R & Python Biostats", "Clinical Trial Protocol", "Genomic Pipeline Tools", "FDA/HIPAA Compliance", "Tableau"]
  },
  {
    id: "switchers",
    name: "Career Switchers & Self-Taught",
    icon: Zap,
    badge: "Non-Tech / Self-Taught / Bootcamps",
    tagline: "Portfolio-Backed High-Velocity Pivots",
    description: "Reframe your past experience into transferable superpowers. Build verified proof-of-work that beats traditional degree filters.",
    paths: [
      { role: "Full-Stack Application Developer", starting: "₹10 LPA", staff: "₹22 LPA", fit: "89% Fit", timeline: "5-7 Months" },
      { role: "Data Analyst & Insights Builder", starting: "₹9 LPA", staff: "₹18 LPA", fit: "93% Fast Track", timeline: "3-5 Months" },
      { role: "Customer Success Solutions Engineer", starting: "₹10 LPA", staff: "₹19 LPA", fit: "95% Fit", timeline: "2-4 Months" }
    ],
    verifiedSkills: ["Full-Stack JavaScript/React", "SQL Querying", "Git & CI/CD", "Portfolio Artifacts", "Problem Decomposition"]
  }
];

export default function DegreeCareerExplorerSection() {
  const [selectedId, setSelectedId] = useState<string>("cs");

  const current = DEGREE_TRACKS.find((d) => d.id === selectedId) || DEGREE_TRACKS[0];

  return (
    <section className="py-20 sm:py-28 bg-[#F8FAFC] text-[#111827] relative border-t border-[#E7E3F5]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-[11px] font-bold uppercase tracking-wider mx-auto shadow-xs">
            <Sparkles size={13} className="text-purple-600" />
            <span>Degree-to-Career Translation Engine</span>
          </div>

          <h2 className="font-heading text-[28px] sm:text-[40px] font-bold tracking-tight text-[#0B1220] leading-tight">
            Every Degree Has a <br className="hidden sm:inline" />
            <span className="text-[#17143F]">High-Yield High-Tech Trajectory.</span>
          </h2>

          <p className="text-sm text-[#475569] leading-relaxed">
            Select your educational background to see verified transition pathways, expected compensation bands, and exact bridge skills required.
          </p>
        </div>

        {/* Horizontal Degree Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {DEGREE_TRACKS.map((track) => {
            const isSelected = selectedId === track.id;
            const Icon = track.icon;

            return (
              <button
                key={track.id}
                onClick={() => setSelectedId(track.id)}
                className={`p-4 rounded-[12px] border text-left flex flex-col justify-between transition-all cursor-pointer shadow-xs ${
                  isSelected
                    ? "bg-[#E6ECF7] text-[#17143F] border-[#C5D3E8] shadow-sm ring-1 ring-[#6941F5]"
                    : "bg-[#FFFFFF] text-[#111827] border-[#E7E3F5] hover:border-[#E7E3F5] hover:bg-[#F8FAFC]"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-[8px] flex items-center justify-center mb-3 transition-colors ${
                    isSelected ? "bg-[#FFFFFF] text-[#17143F] shadow-xs" : "bg-[#E6ECF7] text-[#17143F] border border-[#C5D3E8]"
                  }`}
                >
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <div className={`text-xs font-bold leading-tight ${isSelected ? "text-[#17143F]" : "text-[#0B1220]"}`}>
                    {track.name}
                  </div>
                  <div className={`text-[10px] mt-1 line-clamp-1 ${isSelected ? "text-[#17143F] font-semibold" : "text-[#51607A]"}`}>
                    {track.badge}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Degree Detail Workspace Box */}
        <div className="bg-[#FFFFFF] rounded-[14px] border border-[#E7E3F5] p-6 sm:p-10 shadow-xs flex flex-col gap-8">
          
          {/* Top Banner Info */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E7E3F5]">
            <div className="space-y-1 max-w-2xl">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#17143F] bg-[#E6ECF7] border border-[#C5D3E8] px-2.5 py-1 rounded-full">
                {current.badge}
              </span>
              <h3 className="font-heading text-[20px] sm:text-[24px] font-bold text-[#0B1220] pt-2">
                {current.tagline}
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                {current.description}
              </p>
            </div>

            <Link
              href="/career-path"
              className="inline-flex items-center gap-2 bg-[#0B1220] text-white px-6 py-3 rounded-[8px] text-xs font-bold hover:bg-[#1E293B] transition-colors"
            >
              <span>Build Full {current.name} Roadmap</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* 3 Career Paths Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {current.paths.map((p, idx) => (
              <div
                key={idx}
                className="bg-[#F8FAFC] p-5 rounded-[12px] border border-[#E7E3F5] flex flex-col justify-between hover:border-[#E7E3F5] shadow-xs transition-colors duration-200 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-[#F0FDF4] text-[#15803D] px-2 py-0.5 rounded-full border border-[#BBF7D0]">
                      {p.fit}
                    </span>
                    <span className="text-[11px] font-mono text-[#51607A]">
                      ⏱ {p.timeline}
                    </span>
                  </div>

                  <h4 className="font-heading text-sm font-bold text-[#0B1220] leading-snug">
                    {p.role}
                  </h4>

                  {/* Compensation Band */}
                  <div className="p-3 bg-[#FFFFFF] rounded-[10px] border border-[#E7E3F5] space-y-1 shadow-2xs">
                    <div className="text-[10px] font-mono font-semibold uppercase text-[#51607A]">
                      Projected Compensation Band:
                    </div>
                    <div className="flex items-baseline justify-between text-xs font-bold text-[#0B1220]">
                      <span>Starting: <strong className="text-[#15803D]">{p.starting}</strong></span>
                      <span>Senior: <strong className="text-[#B7791F]">{p.staff}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E7E3F5]">
                  <Link
                    href="/career-path"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#17143F] hover:text-[#1B1535] no-underline group"
                  >
                    <span>View Gap Analysis</span>
                    <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Verified Skills Bar */}
          <div className="p-4 sm:p-5 bg-[#F8FAFC] rounded-[12px] border border-[#E7E3F5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#15803D] shrink-0" />
              <span className="text-xs font-bold text-[#0B1220]">
                Key Verified Bridge Skills for {current.name}:
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {current.verifiedSkills.map((s, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-[8px] bg-[#FFFFFF] border border-[#E7E3F5] text-[11px] font-semibold text-[#0B1220] shadow-2xs"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Search,
  CheckCircle2,
  ChevronDown,
  ArrowDownRight,
  ShieldCheck,
} from "lucide-react";

interface RoleExample {
  id: string;
  roleTitle: string;
  category: string;
  atsScore: number;
  candidateName: string;
  location: string;
  summary: string;
  topSkillTags: string[];
  keyBullet: string;
  metricsResult: string;
}

const ROLE_EXAMPLES: RoleExample[] = [
  {
    id: "sde-senior",
    roleTitle: "Senior Software Engineer (Distributed Systems)",
    category: "Technology",
    atsScore: 98,
    candidateName: "Aditya Nair",
    location: "Bengaluru, IN",
    summary: "Distributed systems engineer with 5+ years building idempotent payment reconciliation and event processing pipelines handling 2.8B transactions monthly.",
    topSkillTags: ["Go", "Kafka", "PostgreSQL", "Docker", "Kubernetes", "gRPC"],
    keyBullet: "Architected real-time settlement engine processing ₹850M daily, reducing database lock contention by 42% under peak load.",
    metricsResult: "+42% DB throughput",
  },
  {
    id: "product-manager",
    roleTitle: "Staff Product Manager (Platform & Core)",
    category: "Product Management",
    atsScore: 96,
    candidateName: "Meera Krishnan",
    location: "Mumbai, IN",
    summary: "Platform product manager specializing in developer APIs and checkout conversion. Scaled developer platform adoption from 4,000 to 22,000 active integrations.",
    topSkillTags: ["Product Strategy", "API Design", "A/B Testing", "SQL", "User Analytics", "Jira"],
    keyBullet: "Led zero-friction onboarding redesign across 12 countries, lifting merchant onboarding velocity by 34% within 90 days.",
    metricsResult: "+34% onboarding velocity",
  },
  {
    id: "cloud-devops",
    roleTitle: "Cloud & DevOps Architect",
    category: "Infrastructure",
    atsScore: 99,
    candidateName: "Vikram Singhania",
    location: "Hyderabad, IN",
    summary: "Cloud infrastructure architect managing multi-region AWS and Kubernetes clusters with 99.995% uptime guarantees across 40+ microservices.",
    topSkillTags: ["Terraform", "AWS", "Kubernetes Helm", "CI/CD", "Prometheus", "Linux"],
    keyBullet: "Automated multi-region disaster recovery failover via Terraform, reducing recovery time objective (RTO) from 4 hours to under 6 minutes.",
    metricsResult: "< 6 min RTO failover",
  },
  {
    id: "data-ml",
    roleTitle: "Data Engineer & Analytics Specialist",
    category: "Data & ML",
    atsScore: 97,
    candidateName: "Pooja Deshmukh",
    location: "Pune, IN",
    summary: "Data infrastructure specialist designing Snowflake and dbt ETL pipelines aggregating 18TB of clickstream data for enterprise machine learning pipelines.",
    topSkillTags: ["Python", "Snowflake", "dbt", "Apache Spark", "Airflow", "SQL"],
    keyBullet: "Refactored nightly dimensional ETL model execution with Apache Spark, cutting pipeline processing time from 7.5 hours to 85 minutes.",
    metricsResult: "5.5x faster ETL runtime",
  },
];

export function ResumeExamplesPickerSection() {
  const [selectedRoleId, setSelectedRoleId] = useState("sde-senior");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRoles = ROLE_EXAMPLES.filter((r) =>
    r.roleTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeRole =
    ROLE_EXAMPLES.find((r) => r.id === selectedRoleId) || ROLE_EXAMPLES[0];

  return (
    <section className="py-20 lg:py-28 bg-[var(--bg-alt)] border-b border-[var(--hairline)] select-none">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-medium tracking-wide text-[var(--wine-800)] bg-[var(--wine-50)] px-3.5 py-1 rounded-full border border-[var(--hairline)] inline-block mb-3.5">
            Role-Calibrated Standards
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold text-[var(--text-1)] tracking-[-0.03em] leading-[1.12] mb-4">
            Real resume examples for high-impact roles.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] max-w-2xl mx-auto leading-relaxed">
            Select a target discipline to inspect verified single-column formatting, quantifiable XYZ achievements, and parser-tested hierarchy.
          </p>
        </div>

        {/* 2-Column: Role Selector on Left, Large Live Resume Morph on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-5xl mx-auto">
          
          {/* Left: Role Search & Selector (5 Cols) */}
          <div className="lg:col-span-5 space-y-4 text-left">
            {/* Search Input */}
            <div className="relative">
              <Search
                size={15}
                strokeWidth={1.5}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-3)]"
              />
              <input
                type="text"
                placeholder="Search role or discipline..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[var(--surface)] border border-[var(--hairline)] text-xs text-[var(--text-1)] focus:outline-none focus:border-[var(--wine-500)] shadow-soft"
              />
            </div>

            {/* Role List */}
            <div className="space-y-2.5">
              {filteredRoles.map((role) => {
                const isSelected = selectedRoleId === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRoleId(role.id)}
                    className={`w-full p-4 rounded-[18px] border text-left transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "bg-[var(--surface)] border-[var(--wine-600)] shadow-soft ring-1 ring-[var(--wine-600)]/20"
                        : "bg-[var(--surface)] border-[var(--hairline)] hover:bg-[var(--surface-alt)] hover:border-[var(--wine-200)]"
                    }`}
                  >
                    <div>
                      <div className="text-[10px] font-mono font-medium text-[var(--text-3)] uppercase">
                        {role.category}
                      </div>
                      <div className="text-xs font-semibold text-[var(--text-1)] mt-0.5">
                        {role.roleTitle}
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-[var(--status-success)] shrink-0 ml-2">
                      {role.atsScore}% ATS
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Arrow Hint Animation */}
            <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-[var(--wine-700)] pt-3">
              <ArrowDownRight size={16} strokeWidth={1.5} className="animate-bounce" />
              <span>Preview morphs live on selection</span>
            </div>
          </div>

          {/* Right: Large Resume Preview with Morph Crossfade (7 Cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
                className="rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] p-6 sm:p-8 shadow-soft text-left space-y-5"
              >
                {/* Document Header */}
                <div className="flex items-start justify-between border-b border-[var(--hairline)] pb-4">
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-1)] m-0">
                      {activeRole.candidateName}
                    </h3>
                    <p className="text-xs text-[var(--wine-700)] font-medium mt-0.5 m-0">
                      {activeRole.roleTitle} &bull; {activeRole.location}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] text-xs font-mono font-semibold border border-[var(--status-success)]/20">
                    <ShieldCheck size={13} strokeWidth={1.5} />
                    <span>{activeRole.atsScore}/100 ATS Score</span>
                  </div>
                </div>

                {/* Professional Summary */}
                <div className="space-y-1">
                  <div className="text-[10px] font-mono font-medium text-[var(--text-3)] uppercase tracking-wider">
                    Executive Summary
                  </div>
                  <p className="text-xs text-[var(--text-2)] leading-relaxed m-0">
                    {activeRole.summary}
                  </p>
                </div>

                {/* Quantified Achievement Highlight */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono font-medium text-[var(--text-3)] uppercase tracking-wider">
                    <span>Quantified XYZ Achievement</span>
                    <span className="text-[var(--wine-700)] font-semibold">{activeRole.metricsResult}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--wine-50)] border border-[var(--wine-200)] text-xs text-[var(--text-1)] font-medium leading-relaxed">
                    {activeRole.keyBullet}
                  </div>
                </div>

                {/* Skill Keywords */}
                <div className="space-y-2">
                  <div className="text-[10px] font-mono font-medium text-[var(--text-3)] uppercase tracking-wider">
                    Verified Competency Tags
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeRole.topSkillTags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--surface-alt)] text-[var(--text-1)] border border-[var(--hairline)]"
                      >
                        {tag} ✓
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer with CTA */}
                <div className="pt-4 border-t border-[var(--hairline)] flex items-center justify-between flex-wrap gap-3">
                  <span className="text-[11px] text-[var(--text-3)] font-mono">
                    Single-column optical flow verified
                  </span>
                  <Link
                    href={`/resume/builder?role=${encodeURIComponent(activeRole.id)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--wine-600)] hover:text-[var(--wine-700)] no-underline font-semibold"
                  >
                    <span>Use this structure</span>
                    <ArrowRight size={13} strokeWidth={1.5} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Global Browse Examples CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[var(--wine-600)] hover:bg-[var(--wine-700)] active:bg-[var(--wine-800)] text-white text-xs font-medium shadow-soft transition-all no-underline min-h-[44px]"
          >
            <span>Browse all resume examples</span>
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default ResumeExamplesPickerSection;

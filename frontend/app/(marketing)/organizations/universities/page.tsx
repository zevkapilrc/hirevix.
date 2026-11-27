"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  School,
  CheckCircle2,
  Users,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  BarChart2,
  Mail,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import {
  Button,
  Card,
  Input,
  Select,
  SectionHeader,
  ReadinessRing,
  Tag,
  Accordion,
} from "@/components/ui";

export default function UniversitiesPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    institution: "",
    studentCount: "500-2000",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#120D2B] font-sans selection:bg-[#FAF8FF] selection:text-[#6941F5]">
      <MarketingNavbar />

      <main id="main-content" className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 text-left">
        {/* Hero Section with Book a Demo Form */}
        <section className="relative isolate overflow-hidden rounded-[28px] bg-white border border-[#E9E2FF] p-6 sm:p-10 shadow-xs mb-20">
          <HomeHeroBackdrop />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono uppercase tracking-wider text-[#3D66A8] font-semibold">
                Higher Education &amp; Placement Cells
              </span>
              <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#120D2B] mt-2 tracking-tight leading-[1.15]">
                Empower your campus placement cell with <span className="text-[#17143F] italic">cohort ATS readiness.</span>
              </h1>
              <p className="text-base text-[#6B6585] mt-4 max-w-xl leading-relaxed">
                Scan thousands of student resumes in seconds. Identify department-level skill gaps, benchmark against corporate requisitions, and boost your university&apos;s verified placement rate.
              </p>

              <div className="mt-8 flex items-center gap-6 text-xs text-[#6B6585]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1F8A5B]" />
                  <span>Batch PDF upload</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1F8A5B]" />
                  <span>FERPA &amp; Indian DPDP compliant</span>
                </div>
              </div>
            </div>

            {/* Book a Demo Form Card */}
            <div className="lg:col-span-5">
              <Card padding="lg" className="bg-white border-[#CFD7E2] shadow-md">
                <h3 className="font-display font-bold text-xl text-[#120D2B] mb-1">
                  Book a Campus Demo
                </h3>
                <p className="text-xs text-[#6B6585] mb-6">
                  Speak directly with our academic partnerships lead.
                </p>

                {submitted ? (
                  <div className="p-6 bg-[#F0FAF4] rounded-card border border-[#D0F0DE] text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-[#1F8A5B] mx-auto" />
                    <h4 className="font-bold text-sm text-[#120D2B]">Demo Request Received</h4>
                    <p className="text-xs text-[#4A3F45]">
                      We will contact you at {formData.email} within 24 hours to schedule a live cohort walkthrough.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      label="Full Name"
                      placeholder="Prof. Ramesh Sundaram"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <Input
                      label="Official Institutional Email"
                      placeholder="placement@university.edu.in"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    <Input
                      label="Institution Name"
                      placeholder="e.g. National Institute of Technology"
                      required
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    />
                    <Select
                      label="Annual Batch Size"
                      options={[
                        { value: "under-500", label: "Under 500 Students" },
                        { value: "500-2000", label: "500 – 2,000 Students" },
                        { value: "2000-5000", label: "2,000 – 5,000 Students" },
                        { value: "5000+", label: "5,000+ Students" },
                      ]}
                      value={formData.studentCount}
                      onChange={(e) => setFormData({ ...formData, studentCount: e.target.value })}
                    />
                    <Button variant="primary" size="lg" type="submit" className="w-full mt-2">
                      Request campus demo
                    </Button>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </section>

        {/* Mock Placement-Cell Dashboard Preview */}
        <section className="my-20">
          <SectionHeader
            align="left"
            title="Mock Placement Coordinator Dashboard"
            description="Real-time visibility into batch ATS scores, department pass rates, and verified skill gaps."
          />

          <Card padding="lg" className="bg-white border-[#E5EAF1] shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 mb-6 border-b border-[#E5EAF1] gap-4">
              <div>
                <span className="text-xs font-mono font-semibold text-[#17143F] uppercase tracking-wider">
                  NIT Surathkal · Batch of 2026
                </span>
                <h3 className="font-display font-bold text-xl text-[#120D2B] mt-0.5">
                  Cohort ATS Readiness Heatmap
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#F0FAF4] text-[#1F8A5B] font-semibold border border-[#D0F0DE]">
                  84% Batch Placement Ready
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
              <div className="p-4 bg-[#F4F6F9] rounded-[12px] border border-[#CFD7E2]">
                <span className="text-xs text-[#6B6585]">Total Resumes Parsed</span>
                <p className="font-display font-semibold text-3xl text-[#120D2B] mt-1 tabular-nums">1,420</p>
              </div>
              <div className="p-4 bg-[#F4F6F9] rounded-[12px] border border-[#CFD7E2]">
                <span className="text-xs text-[#6B6585]">Average ATS Score</span>
                <p className="font-display font-semibold text-3xl text-[#120D2B] mt-1 tabular-nums">82/100</p>
              </div>
              <div className="p-4 bg-[#F4F6F9] rounded-[12px] border border-[#CFD7E2]">
                <span className="text-xs text-[#6B6585]">Critical Formatting Errors</span>
                <p className="font-display font-semibold text-3xl text-[#C2272D] mt-1 tabular-nums">48</p>
              </div>
              <div className="p-4 bg-[#F4F6F9] rounded-[12px] border border-[#CFD7E2]">
                <span className="text-xs text-[#6B6585]">Target Role Aligned</span>
                <p className="font-display font-semibold text-3xl text-[#1F8A5B] mt-1 tabular-nums">91%</p>
              </div>
            </div>

            <div className="p-4 rounded-[12px] bg-[#F4F6F9] border border-[#E5EAF1]">
              <span className="text-xs font-mono uppercase text-[#6B6585] font-semibold block mb-2">
                Departmental Skill Gap Distribution
              </span>
              <div className="flex flex-wrap gap-2">
                <Tag module="resume">Computer Science: 94% ATS Ready</Tag>
                <Tag module="career">Electronics: 82% ATS Ready (Gap: Cloud DevOps)</Tag>
                <Tag module="jobs">Mechanical: 76% ATS Ready (Gap: Python Scripting)</Tag>
              </div>
            </div>
          </Card>
        </section>

        {/* Security & Privacy Block */}
        <section className="my-20 p-8 rounded-card bg-[#0B1D33] text-white">
          <div className="max-w-2xl">
            <ShieldCheck className="w-8 h-8 text-[#CFD7E2] mb-3" />
            <h3 className="font-display font-bold text-2xl text-white">
              Institutional Privacy & Data Isolation
            </h3>
            <p className="text-xs text-[#CFD7E2]/80 mt-2 leading-relaxed">
              Student data is strictly sandboxed. We provide institutional Data Processing Agreements (DPA), multi-tenant tenant isolation, and audit logs. No candidate resume is ever exposed to public AI training datasets.
            </p>
          </div>
        </section>
      </main>

      <HirevixFooter />
    </div>
  );
}

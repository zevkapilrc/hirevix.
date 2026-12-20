"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Search,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  Layers,
  Building2,
  MapPin,
  Clock,
  DollarSign,
  ShieldCheck,
  FileText,
  SlidersHorizontal,
  X,
  Mail,
  Send,
  Download,
  Filter,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { TemplatesHubNav } from "@/app/(marketing)/templates/components/TemplatesHubNav";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import {
  JOB_DESCRIPTIONS_REGISTRY,
  JobDescriptionTemplate,
  JobDescriptionCategory,
} from "@/src/modules/templates/registry/job-descriptions-registry";
import {
  JOB_APPLICATIONS_REGISTRY,
  JobApplicationTemplate,
} from "@/src/modules/templates/registry/job-applications-registry";

type ModeView = "job-descriptions" | "application-scripts";

export default function JobDescriptionsAndApplicationsPage() {
  const router = useRouter();

  // Mode View: Job Descriptions (default) or Outreach Scripts
  const [activeMode, setActiveMode] = useState<ModeView>("job-descriptions");

  // Filter States for Job Descriptions
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Filter States for Application Scripts
  const [selectedScriptCategory, setSelectedScriptCategory] = useState<string>("all");

  // Interaction States
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeModalJd, setActiveModalJd] = useState<JobDescriptionTemplate | null>(null);

  // Copy helper
  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Convert a JD to clean markdown format
  const generateJdMarkdown = (jd: JobDescriptionTemplate): string => {
    return `# ${jd.title}
**Department:** ${jd.department}
**Level:** ${jd.level} | **Experience:** ${jd.experienceRange}
**Work Model:** ${jd.locationPolicy} (${jd.location})
**Compensation Benchmark:** ${jd.salaryBenchmark.inr} / ${jd.salaryBenchmark.usd}

## Role Overview
${jd.summary}

## Key Responsibilities
${jd.responsibilities.map((r) => `- ${r}`).join("\n")}

## Required Technical Stack & Domain Expertise
${jd.hardSkills.map((s) => `- ${s}`).join("\n")}

## Minimum Qualifications
${jd.minimumQualifications.map((q) => `- ${q}`).join("\n")}

## Preferred Qualifications
${jd.preferredQualifications.map((q) => `- ${q}`).join("\n")}

## Candidate Evaluation Rubric
${jd.evaluationRubric.map((e) => `- **${e.stage} (${e.weightPercent}%):** ${e.criteria}`).join("\n")}

## ATS Target Keywords
${jd.atsKeywords.join(", ")}
`;
  };

  // Export to JD Analyzer
  const handleAnalyzeJd = (jd: JobDescriptionTemplate) => {
    if (typeof window !== "undefined") {
      const text = generateJdMarkdown(jd);
      localStorage.setItem("hirevix_selected_jd", text);
    }
    router.push("/tools/jd-analyzer");
  };

  // Export to Resume Analyzer for Tailoring
  const handleTailorResume = (jd: JobDescriptionTemplate) => {
    if (typeof window !== "undefined") {
      const text = generateJdMarkdown(jd);
      localStorage.setItem("hirevix_target_jd", text);
      localStorage.setItem("hirevix_target_role", jd.title);
    }
    router.push(`/resume/analyze?role=${encodeURIComponent(jd.title)}`);
  };

  // Download JD as Markdown File
  const handleDownloadMd = (jd: JobDescriptionTemplate) => {
    const text = generateJdMarkdown(jd);
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${jd.id}-specification.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Filtered Job Descriptions
  const filteredJds = useMemo(() => {
    return JOB_DESCRIPTIONS_REGISTRY.filter((jd) => {
      const matchesCategory =
        selectedCategory === "all" || jd.category === selectedCategory;

      const matchesLevel =
        selectedLevel === "all" ||
        (selectedLevel === "entry" && jd.level === "Entry Level") ||
        (selectedLevel === "mid" && jd.level === "Associate / Mid") ||
        (selectedLevel === "senior" && jd.level === "Senior (IC-4 / L5)") ||
        (selectedLevel === "lead" &&
          (jd.level === "Lead / Staff" || jd.level === "Director / Principal"));

      const query = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !query ||
        jd.title.toLowerCase().includes(query) ||
        jd.department.toLowerCase().includes(query) ||
        jd.hardSkills.some((s) => s.toLowerCase().includes(query)) ||
        jd.atsKeywords.some((k) => k.toLowerCase().includes(query)) ||
        jd.summary.toLowerCase().includes(query);

      return matchesCategory && matchesLevel && matchesQuery;
    });
  }, [selectedCategory, selectedLevel, searchQuery]);

  // Categories configuration with dynamic counts
  const categories: { id: string; label: string; count: number }[] = [
    {
      id: "all",
      label: "All Disciplines",
      count: JOB_DESCRIPTIONS_REGISTRY.length,
    },
    {
      id: "technology",
      label: "Technology",
      count: JOB_DESCRIPTIONS_REGISTRY.filter((j) => j.category === "technology").length,
    },
    {
      id: "data",
      label: "Data & Analytics",
      count: JOB_DESCRIPTIONS_REGISTRY.filter((j) => j.category === "data").length,
    },
    {
      id: "marketing",
      label: "Marketing",
      count: JOB_DESCRIPTIONS_REGISTRY.filter((j) => j.category === "marketing").length,
    },
    {
      id: "design",
      label: "Design",
      count: JOB_DESCRIPTIONS_REGISTRY.filter((j) => j.category === "design").length,
    },
    {
      id: "business",
      label: "Business",
      count: JOB_DESCRIPTIONS_REGISTRY.filter((j) => j.category === "business").length,
    },
    {
      id: "finance",
      label: "Finance",
      count: JOB_DESCRIPTIONS_REGISTRY.filter((j) => j.category === "finance").length,
    },
    {
      id: "operations",
      label: "Operations",
      count: JOB_DESCRIPTIONS_REGISTRY.filter((j) => j.category === "operations").length,
    },
    {
      id: "entry-level",
      label: "Entry Level",
      count: JOB_DESCRIPTIONS_REGISTRY.filter((j) => j.category === "entry-level").length,
    },
  ];

  // Filtered Outreach Scripts
  const filteredScripts = useMemo(() => {
    return JOB_APPLICATIONS_REGISTRY.filter((script) => {
      if (selectedScriptCategory === "all") return true;
      return script.subcategory === selectedScriptCategory;
    });
  }, [selectedScriptCategory]);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] font-sans antialiased selection:bg-[#E8DFF0] selection:text-[#5F4A8B]">
      <MarketingNavbar />
      <TemplatesHubNav activeTab="job-description" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        
        {/* ── 01. HEADER SECTION ── */}
        <section className="relative isolate overflow-hidden rounded-[28px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-10 shadow-xs mb-10 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-mono text-[11px] font-bold tracking-wider uppercase mb-4">
              <Briefcase className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>Job Description Frameworks &amp; Requisition Intelligence</span>
            </div>

            <h1 className="type-page-heading font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#28252D] tracking-tight leading-[1.15] mb-4 text-balance">
              Create clearer job descriptions.
            </h1>

            <p className="font-sans text-base sm:text-lg text-[#575163] leading-relaxed max-w-2xl text-balance m-0">
              Explore structured job description formats that communicate responsibilities, expectations and required skills.
            </p>
          </div>
        </section>

        {/* ── 02. VIEW SWITCHER (Job Descriptions vs Application Scripts) ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E6E1EC] mb-8">
          <div className="inline-flex p-1 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC]">
            <button
              type="button"
              onClick={() => setActiveMode("job-descriptions")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeMode === "job-descriptions"
                  ? "bg-[#5F4A8B] text-white shadow-sm"
                  : "text-[#575163] hover:text-[#28252D]"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Job Description Specifications ({JOB_DESCRIPTIONS_REGISTRY.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveMode("application-scripts")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeMode === "application-scripts"
                  ? "bg-[#5F4A8B] text-white shadow-sm"
                  : "text-[#575163] hover:text-[#28252D]"
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Application Outreach Frameworks ({JOB_APPLICATIONS_REGISTRY.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#575163]">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span>Calibrated against Workday, Greenhouse & Lever parser standards</span>
          </div>
        </div>

        {/* ── 03. MODE: JOB DESCRIPTION SPECIFICATIONS ── */}
        {activeMode === "job-descriptions" && (
          <div>
            {/* Search & Level Filters Bar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
              {/* Search Bar */}
              <div className="md:col-span-8 relative">
                <Search className="w-4 h-4 text-[#575163] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by role title, technical skill (e.g. Go, SQL, Figma), or keyword..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs text-[#28252D] placeholder-[#28252D]/60 focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#575163] hover:text-[#28252D]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Level Selector */}
              <div className="md:col-span-4 flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#575163] shrink-0" />
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B] cursor-pointer"
                >
                  <option value="all">All Seniority Levels</option>
                  <option value="entry">Entry Level & Internships</option>
                  <option value="mid">Associate / Mid-Level</option>
                  <option value="senior">Senior (IC-4 / L5)</option>
                  <option value="lead">Lead / Staff / Director</option>
                </select>
              </div>
            </div>

            {/* Category Filter Pills (All 8 Disciplines) */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-4 mb-8 scrollbar-none">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-[#5F4A8B] text-white shadow-sm"
                        : "bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 hover:text-[#28252D]"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                        isActive ? "bg-[#5F4A8B] text-white" : "bg-[#E8DFF0] text-[#5F4A8B]"
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Results Counter */}
            <div className="flex items-center justify-between text-xs text-[#575163] mb-6">
              <span>
                Showing <strong>{filteredJds.length}</strong> structured job specifications
              </span>
              {(selectedCategory !== "all" || selectedLevel !== "all" || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedLevel("all");
                    setSearchQuery("");
                  }}
                  className="text-[#5F4A8B] hover:underline font-medium cursor-pointer"
                >
                  Reset all filters
                </button>
              )}
            </div>

            {/* ── Job Descriptions Grid ── */}
            {filteredJds.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC]">
                <Briefcase className="w-8 h-8 text-[#575163] mx-auto mb-3" />
                <h3 className="font-bold text-[#28252D] mb-1">No specifications match your search</h3>
                <p className="text-xs text-[#575163] mb-4">Try adjusting your keywords or category filters.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedLevel("all");
                    setSearchQuery("");
                  }}
                  className="px-4 py-2 rounded-lg bg-[#5F4A8B] text-white text-xs font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                {filteredJds.map((jd) => {
                  const isCopied = copiedId === jd.id;

                  return (
                    <div
                      key={jd.id}
                      className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_2px_12px_rgba(23,20,63,0.03)] hover:shadow-[0_8px_24px_rgba(16,46,39,0.08)] hover:border-[#5F4A8B]/40 transition-all flex flex-col justify-between text-left group"
                    >
                      <div>
                        {/* Header Badges */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E6E1EC] mb-4">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]">
                              {jd.categoryLabel}
                            </span>
                            <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-[#F7F5F2] text-[#575163] border border-[#E6E1EC]">
                              {jd.level}
                            </span>
                          </div>
                          <span className="text-[11px] font-mono font-semibold text-[#10B981] bg-[#ECF5F0] px-2.5 py-0.5 rounded-full border border-[#ECFDF5]">
                            {jd.salaryBenchmark.inr}
                          </span>
                        </div>

                        {/* Title & Department */}
                        <h2 className="text-xl font-bold text-[#28252D] mb-1.5 group-hover:text-[#5F4A8B] transition-colors">
                          {jd.title}
                        </h2>
                        
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#575163] mb-3">
                          <span className="flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5 text-[#575163]" />
                            {jd.department}
                          </span>
                          <span>&bull;</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#575163]" />
                            {jd.locationPolicy}
                          </span>
                          <span>&bull;</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#575163]" />
                            {jd.experienceRange}
                          </span>
                        </div>

                        {/* Overview Snippet */}
                        <p className="text-xs text-[#575163] leading-relaxed line-clamp-2 mb-4">
                          {jd.summary}
                        </p>

                        {/* Core Technical Stack Badges */}
                        <div className="mb-4">
                          <span className="text-[10px] font-mono uppercase text-[#575163] font-bold block mb-1.5">
                            CORE STACK & TOOLS:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {jd.hardSkills.slice(0, 5).map((skill, sIdx) => (
                              <span
                                key={sIdx}
                                className="px-2 py-0.5 rounded-md bg-[#F7F5F2] border border-[#E6E1EC] text-[11px] font-mono text-[#28252D]"
                              >
                                {skill}
                              </span>
                            ))}
                            {jd.hardSkills.length > 5 && (
                              <span className="px-2 py-0.5 rounded-md bg-[#F7F5F2] border border-[#E6E1EC] text-[10px] font-mono text-[#575163]">
                                +{jd.hardSkills.length - 5} more
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Evaluation Rubric Sneak Peek */}
                        <div className="p-3 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-xs mb-4">
                          <span className="text-[10px] font-mono font-bold text-[#5F4A8B] uppercase block mb-1">
                            CORE ASSESSMENT CRITERION ({jd.evaluationRubric[0]?.weightPercent}% WEIGHT):
                          </span>
                          <p className="text-[11px] text-[#28252D] font-medium leading-normal m-0">
                            {jd.evaluationRubric[0]?.stage}: {jd.evaluationRubric[0]?.criteria}
                          </p>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="pt-4 border-t border-[#E6E1EC] flex flex-col gap-2.5">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveModalJd(jd)}
                            className="flex-1 py-2 px-3 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Inspect Specification</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopy(jd.id, generateJdMarkdown(jd))}
                            className={`p-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                              isCopied
                                ? "bg-[#ECF5F0] text-[#10B981] border-[#ECFDF5]"
                                : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B] hover:text-[#5F4A8B]"
                            }`}
                            title="Copy full specification markdown"
                          >
                            {isCopied ? <Check className="w-4 h-4 text-[#10B981]" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>

                        <div className="flex items-center justify-between text-[11px] pt-1">
                          <button
                            type="button"
                            onClick={() => handleAnalyzeJd(jd)}
                            className="text-[#5F4A8B] hover:text-[#28252D] font-medium inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>Deconstruct in JD Analyzer</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleTailorResume(jd)}
                            className="text-[#575163] hover:text-[#28252D] font-medium inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>Tailor Resume</span>
                            <ExternalLink className="w-3 h-3" />
                          </button>
                          <Link
                            href={`/templates/studio?type=job-description&id=${encodeURIComponent(jd.id)}`}
                            className="text-[#5F4A8B] hover:text-[#28252D] font-bold inline-flex items-center gap-1 no-underline"
                          >
                            <span>Open in Studio</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── 04. MODE: APPLICATION OUTREACH FRAMEWORKS ── */}
        {activeMode === "application-scripts" && (
          <div>
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] w-fit mb-8">
              {[
                { id: "all", label: "All Scripts" },
                { id: "job-email", label: "Application Emails" },
                { id: "internship", label: "Internships & Students" },
                { id: "referral", label: "Referral Requests" },
                { id: "recruiter-outreach", label: "Recruiter Outreach" },
                { id: "follow-up", label: "Interview Follow-Up" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedScriptCategory(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedScriptCategory === tab.id
                      ? "bg-[#5F4A8B] text-white shadow-sm"
                      : "text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left items-stretch">
              {filteredScripts.map((script) => {
                const isCopied = copiedId === script.id;

                return (
                  <div
                    key={script.id}
                    className="p-6 rounded-[20px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_2px_12px_rgba(23,20,63,0.03)] hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E6E1EC] mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-mono font-bold uppercase text-[#5F4A8B] tracking-wider">
                              {script.subcategoryLabel}
                            </span>
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#ECF5F0] text-[#10B981] border border-[#ECFDF5]">
                              {script.atsScore}/100 ATS Tested
                            </span>
                          </div>
                          <h2 className="text-lg font-bold text-[#28252D]">
                            {script.name}
                          </h2>
                          <p className="text-xs text-[#575163] mt-1 leading-relaxed">
                            {script.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopy(script.id, `${script.subjectLineTemplate}\n\n${script.bodyTemplate}`)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer shrink-0 ${
                            isCopied
                              ? "bg-[#ECF5F0] text-[#10B981] border-[#ECFDF5]"
                              : "bg-[#F7F5F2] text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]"
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#10B981]" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-[#575163]" />
                              <span>Copy Script</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Subject Line Box */}
                      <div className="p-2.5 rounded-lg bg-[#E8DFF0]/60 border border-[#E6E1EC] mb-3">
                        <span className="text-[10px] font-mono font-bold uppercase text-[#5F4A8B] block mb-0.5">
                          SUBJECT LINE TEMPLATE:
                        </span>
                        <p className="text-xs font-mono text-[#28252D] m-0">
                          {script.subjectLineTemplate}
                        </p>
                      </div>

                      {/* Body Preview */}
                      <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-xs text-[#28252D] leading-relaxed whitespace-pre-wrap max-h-72 overflow-y-auto font-mono text-[11px] select-text">
                        {script.bodyTemplate}
                      </div>

                      {/* Highlights */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {script.highlights.map((h, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] font-mono text-[#575163]"
                          >
                            &bull; {h}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E6E1EC] flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-[#575163]">
                        Recommended for: {script.recommendedFor}
                      </span>
                      <div className="flex items-center gap-3 shrink-0">
                        <Link
                          href={`/templates/studio?type=job-application&id=${encodeURIComponent(script.id)}`}
                          className="text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] inline-flex items-center gap-1 no-underline"
                        >
                          <span>Open in Studio</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href="/resume/analyze"
                          className="text-xs font-semibold text-[#575163] hover:text-[#28252D] inline-flex items-center gap-1 no-underline"
                        >
                          <span>Tailor Resume</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── 05. METHODOLOGY / PARSER REQUISITION STANDARDS ── */}
        <div className="mt-20 p-8 rounded-[24px] bg-[#F7F5F2] border border-[#E6E1EC] text-left">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span className="text-xs font-mono uppercase text-[#5F4A8B] tracking-wider font-bold">
              REQUISITION TAXONOMY SPECIFICATION
            </span>
          </div>
          <h3 className="font-bold text-lg text-[#28252D] mb-2">
            Why structured job specifications improve hire quality and eliminate keyword stuffing
          </h3>
          <p className="text-xs text-[#575163] leading-relaxed max-w-4xl">
            Vague job postings encourage candidates to spray uncalibrated buzzwords. By defining explicit production responsibilities, weighted evaluation rubrics, and unambiguous technical competencies, both hiring managers and candidates align on realistic operational expectations before the first interview round.
          </p>
        </div>

      </main>

      {/* ── 06. MODAL: DETAILED SPECIFICATION INSPECTOR ── */}
      {activeModalJd && (
        <div className="fixed inset-0 z-50 bg-[#000000]/60  flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#FFFFFF] rounded-[24px] border border-[#E6E1EC] shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden text-left animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-6 border-b border-[#E6E1EC] flex items-start justify-between gap-4 bg-[#F7F5F2]">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]">
                    {activeModalJd.categoryLabel}
                  </span>
                  <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC]">
                    {activeModalJd.level}
                  </span>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#ECF5F0] text-[#10B981] border border-[#ECFDF5]">
                    {activeModalJd.salaryBenchmark.inr}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[#28252D]">
                  {activeModalJd.title}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#575163] mt-1">
                  <span>{activeModalJd.department}</span>
                  <span>&bull;</span>
                  <span>{activeModalJd.locationPolicy} ({activeModalJd.location})</span>
                  <span>&bull;</span>
                  <span>{activeModalJd.experienceRange}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalJd(null)}
                className="p-2 rounded-full hover:bg-[#F7F5F2] text-[#575163] hover:text-[#28252D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs text-[#28252D] leading-relaxed">
              {/* Mission Summary */}
              <div>
                <h4 className="font-mono text-[11px] font-bold text-[#5F4A8B] uppercase tracking-wider mb-2">
                  1. ROLE MISSION & SCOPE
                </h4>
                <p className="text-xs text-[#575163] leading-relaxed p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC]">
                  {activeModalJd.summary}
                </p>
              </div>

              {/* Responsibilities */}
              <div>
                <h4 className="font-mono text-[11px] font-bold text-[#5F4A8B] uppercase tracking-wider mb-2">
                  2. CORE RESPONSIBILITIES
                </h4>
                <ul className="space-y-2 list-none p-0 m-0">
                  {activeModalJd.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B] mt-1.5 shrink-0" />
                      <span className="text-[#28252D]">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Stack */}
              <div>
                <h4 className="font-mono text-[11px] font-bold text-[#5F4A8B] uppercase tracking-wider mb-2">
                  3. TECHNICAL COMPETENCIES & DOMAIN TOOLS
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeModalJd.hardSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#E8DFF0] border border-[#E6E1EC] text-[11px] font-mono font-medium text-[#5F4A8B]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Qualifications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC]">
                  <h5 className="font-mono text-[10px] font-bold text-[#28252D] uppercase mb-2">
                    MINIMUM QUALIFICATIONS
                  </h5>
                  <ul className="space-y-1.5 list-none p-0 m-0 text-[11px] text-[#575163]">
                    {activeModalJd.minimumQualifications.map((q, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#10B981] font-bold">&bull;</span>
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC]">
                  <h5 className="font-mono text-[10px] font-bold text-[#28252D] uppercase mb-2">
                    PREFERRED QUALIFICATIONS
                  </h5>
                  <ul className="space-y-1.5 list-none p-0 m-0 text-[11px] text-[#575163]">
                    {activeModalJd.preferredQualifications.map((q, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#5F4A8B] font-bold">&bull;</span>
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Evaluation Rubric */}
              <div>
                <h4 className="font-mono text-[11px] font-bold text-[#5F4A8B] uppercase tracking-wider mb-2">
                  4. CANDIDATE EVALUATION RUBRIC & STAGES
                </h4>
                <div className="space-y-2">
                  {activeModalJd.evaluationRubric.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg border border-[#E6E1EC] flex items-center justify-between gap-4"
                    >
                      <div>
                        <span className="font-bold text-[#28252D] block text-xs">{item.stage}</span>
                        <span className="text-[11px] text-[#575163]">{item.criteria}</span>
                      </div>
                      <span className="font-mono font-bold text-xs text-[#5F4A8B] px-2 py-0.5 rounded bg-[#E8DFF0] shrink-0">
                        {item.weightPercent}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* High-Frequency ATS Keywords */}
              <div>
                <h4 className="font-mono text-[11px] font-bold text-[#5F4A8B] uppercase tracking-wider mb-2">
                  5. ATS TARGET PARSING KEYWORDS
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeModalJd.atsKeywords.map((k, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[10.5px] font-mono text-[#575163]"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </div>

              {/* Recruiter Screening Questions */}
              <div className="p-4 rounded-xl bg-[#E8DFF0]/50 border border-[#E6E1EC]">
                <h4 className="font-mono text-[11px] font-bold text-[#5F4A8B] uppercase tracking-wider mb-2">
                  FORECASTED RECRUITER SCREENING INQUIRIES
                </h4>
                <ul className="space-y-2 list-none p-0 m-0">
                  {activeModalJd.recruiterScreeners.map((q, idx) => (
                    <li key={idx} className="text-xs text-[#28252D] italic">
                      &ldquo;{q}&rdquo;
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="p-4 sm:p-6 border-t border-[#E6E1EC] bg-[#F7F5F2] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy("modal", generateJdMarkdown(activeModalJd))}
                  className="px-3.5 py-2 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#28252D] hover:border-[#5F4A8B] flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === "modal" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Copied Markdown!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#575163]" />
                      <span>Copy Markdown</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleDownloadMd(activeModalJd)}
                  className="px-3 py-2 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-xs font-semibold text-[#575163] hover:text-[#28252D] flex items-center gap-1 cursor-pointer"
                  title="Download .md file"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .md</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleAnalyzeJd(activeModalJd);
                    setActiveModalJd(null);
                  }}
                  className="px-4 py-2 rounded-lg border border-[#5F4A8B] bg-[#FFFFFF] text-xs font-semibold text-[#5F4A8B] hover:bg-[#E8DFF0] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Deconstruct in JD Analyzer</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleTailorResume(activeModalJd);
                    setActiveModalJd(null);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
                >
                  <span>Tailor Resume</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <HirevixFooter />
    </div>
  );
}

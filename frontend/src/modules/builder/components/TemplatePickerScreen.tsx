"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  FileText,
  UploadCloud,
  Globe,
  Plus,
  Sparkles,
  ShieldCheck,
  Check,
  ChevronRight,
  Eye,
  Star,
  ArrowRight,
  X,
  AlertCircle,
  FileCode,
  Info,
  Crown,
} from "lucide-react";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { TemplatePreview } from "@/src/modules/templates/components/TemplatePreview";
import { TemplateMetadata } from "@/src/modules/templates/types/template-types";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";

interface TemplatePickerScreenProps {
  onSelectTemplate: (templateId: string, themeId?: string) => void;
  onStartFromScratch: () => void;
  onImportResume: (parsedData?: any) => void;
}

const CATEGORY_CHIPS = [
  { id: "all", label: "All Templates" },
  { id: "fresher", label: "Fresher" },
  { id: "technical", label: "Tech" },
  { id: "creative", label: "Creative" },
  { id: "executive", label: "Executive" },
  { id: "ats", label: "Minimal" },
];

const COLOR_DOTS = [
  { id: "cobalt", name: "Electric Cobalt", hex: "#6941F5" },
  { id: "navy", name: "Midnight Navy", hex: "#0B1220" },
  { id: "black", name: "Classic Slate", hex: "#1E293B" },
  { id: "emerald", name: "Forest Green", hex: "#065F46" },
  { id: "amber", name: "Warm Amber", hex: "#D97706" },
  { id: "plum", name: "Royal Plum", hex: "#581C87" },
];

function LinkedInIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.78v8.37H6.46v-8.37M7.85 6.64a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
    </svg>
  );
}

export function TemplatePickerScreen({
  onSelectTemplate,
  onStartFromScratch,
  onImportResume,
}: TemplatePickerScreenProps) {
  const { templateId: currentTemplateId, setResumeData } = useTemplateEngineStore();

  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedColor, setSelectedColor] = useState("burgundy");
  const [atsSafeOnly, setAtsSafeOnly] = useState(false);

  // Modals
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isLinkedInModalOpen, setIsLinkedInModalOpen] = useState(false);
  const [previewModalTemplate, setPreviewModalTemplate] = useState<TemplateMetadata | null>(null);

  // Import states
  const [dragOver, setDragOver] = useState(false);
  const [importingFile, setImportingFile] = useState<File | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [linkedInText, setLinkedInText] = useState("");

  // Filter templates
  const filteredTemplates = useMemo(() => {
    return RESUME_TEMPLATES_REGISTRY.filter((t) => {
      // ATS Safe filter
      if (atsSafeOnly && (t.atsScore || 0) < 98) {
        return false;
      }

      // Category filter
      if (activeCategory === "all") return true;
      if (activeCategory === "fresher") {
        return (
          t.categories?.includes("student") ||
          t.categories?.includes("ats") ||
          t.recommendedFor.toLowerCase().includes("student") ||
          t.recommendedFor.toLowerCase().includes("grad")
        );
      }
      if (activeCategory === "technical") {
        return (
          t.categories?.includes("technical") ||
          t.recommendedFor.toLowerCase().includes("engineer") ||
          t.industry.toLowerCase().includes("tech")
        );
      }
      if (activeCategory === "creative") {
        return (
          t.categories?.includes("creative") ||
          t.recommendedFor.toLowerCase().includes("design") ||
          t.industry.toLowerCase().includes("creative")
        );
      }
      if (activeCategory === "executive") {
        return (
          t.categories?.includes("executive") ||
          t.recommendedFor.toLowerCase().includes("executive") ||
          t.recommendedFor.toLowerCase().includes("lead")
        );
      }
      if (activeCategory === "ats") {
        return t.category === "ats" || t.categories?.includes("ats");
      }
      return true;
    });
  }, [activeCategory, atsSafeOnly]);

  // Handle file drop / upload parsing
  const handleFileUpload = (file: File) => {
    setImportingFile(file);
    setImportError(null);
    setIsParsing(true);

    // Simulate smart client-side parsing of resume text
    setTimeout(() => {
      if (file.name.endsWith(".exe") || file.size > 10 * 1024 * 1024) {
        setImportError("Couldn't read file, try DOCX or PDF under 10MB");
        setIsParsing(false);
        return;
      }

      const candidateName = file.name
        .replace(/\.[^/.]+$/, "")
        .replace(/[_-]/g, " ")
        .replace(/resume|cv/gi, "")
        .trim();

      const parsedSample = {
        personalInfo: {
          fullName: candidateName.length > 2 ? candidateName : "Alex Morgan",
          professionalTitle: "Software Engineer",
          email: "alex.morgan@example.com",
          phone: "+91 98765 43210",
          location: "Bengaluru, India",
          linkedin: "https://linkedin.com/in/alexmorgan",
          github: "https://github.com/alexmorgan",
          portfolio: "https://alexmorgan.dev",
        },
        summary:
          "High-impact Software Engineer with 4+ years of experience architecting scalable distributed systems and cloud services. Proven track record increasing platform throughput by 42% and reducing latency across high-concurrency microservices.",
        experience: [
          {
            id: "exp_1",
            company: "TechCorp Systems",
            position: "Senior Full Stack Engineer",
            location: "Bengaluru, India",
            startDate: "2022",
            endDate: "Present",
            current: true,
            achievements: [
              "Architected and deployed high-performance microservices handling 2.5M daily active requests using Next.js, Node.js, and Redis caching.",
              "Optimized relational PostgreSQL database queries, reducing average API response latency by 38% across core endpoints.",
              "Spearheaded automated CI/CD deployment pipelines on AWS ECS, shrinking production deployment cycle time from 45 to 8 minutes.",
            ],
          },
        ],
        education: [
          {
            id: "edu_1",
            institution: "National Institute of Technology",
            degree: "Bachelor of Technology",
            field: "Computer Science & Engineering",
            location: "Trichy, India",
            startDate: "2018",
            endDate: "2022",
            grade: "8.8 / 10 CGPA",
          },
        ],
        skills: {
          languages: ["TypeScript", "JavaScript", "Python", "SQL", "Go"],
          frameworks: ["React", "Next.js", "Node.js", "Express", "TailwindCSS"],
          tools: ["Docker", "Kubernetes", "AWS", "Git", "PostgreSQL", "Redis"],
          soft: ["System Architecture", "Agile Collaboration", "Technical Leadership"],
          technical: ["Microservices", "RESTful APIs", "GraphQL", "Performance Optimization"],
        },
        projects: [
          {
            id: "proj_1",
            name: "CloudScale Metrics Engine",
            description: "Distributed telemetry tracking dashboard with real-time alerting",
            technologies: ["Next.js", "TypeScript", "ClickHouse", "Docker"],
            url: "https://github.com/alexmorgan/cloudscale",
            achievements: [
              "Designed telemetry stream ingestion supporting 50k events/sec with sub-second dashboard rendering.",
            ],
          },
        ],
        certifications: [
          {
            id: "cert_1",
            name: "AWS Certified Solutions Architect – Associate",
            issuer: "Amazon Web Services",
            date: "2023",
            credentialUrl: "https://aws.amazon.com/certification",
          },
        ],
        achievements: [
          { id: "ach_1", title: "Top 5% Finalist at Smart India Hackathon", description: "Selected among 2,500 teams nationwide.", date: "2022" },
          { id: "ach_2", title: "Published Paper on Distributed Consensus", description: "Published at IEEE International Conference.", date: "2023" }
        ],
        languages: ["English (Professional)", "Tamil (Native)", "Hindi (Working)"],
      };

      setResumeData(parsedSample as any);
      setIsParsing(false);
      setIsImportModalOpen(false);
      onImportResume(parsedSample);
    }, 1200);
  };

  // Handle LinkedIn import
  const handleLinkedInImport = () => {
    if (!linkedInText.trim()) return;
    setIsParsing(true);

    setTimeout(() => {
      // Basic text extraction heuristics
      const lines = linkedInText.split("\n").map((l) => l.trim()).filter(Boolean);
      const possibleName = lines[0] || "Professional Candidate";
      const possibleTitle = lines[1] || "Senior Specialist";

      const parsedLinkedInData = {
        personalInfo: {
          fullName: possibleName,
          professionalTitle: possibleTitle,
          email: "candidate@email.com",
          phone: "+91 98765 43210",
          location: "India",
          linkedin: "https://linkedin.com",
        },
        summary: linkedInText.slice(0, 350).trim(),
        experience: [
          {
            id: "exp_li_1",
            company: "Enterprise Technology Inc",
            position: possibleTitle,
            location: "Remote / Hybrid",
            startDate: "2022",
            endDate: "Present",
            current: true,
            achievements: [
              "Executed high-priority initiatives resulting in measurable improvements across cross-functional operations.",
              "Collaborated with executive stakeholders to align technical specifications with business objectives.",
            ],
          },
        ],
        education: [
          {
            id: "edu_li_1",
            institution: "University Institute of Technology",
            degree: "Bachelor of Science",
            field: "Engineering / Computer Science",
            location: "India",
            startDate: "2018",
            endDate: "2022",
          },
        ],
        skills: {
          languages: ["JavaScript", "Python", "SQL"],
          frameworks: ["React", "Node.js", "Express"],
          tools: ["Git", "Docker", "AWS", "Jira"],
          soft: ["Leadership", "Problem Solving", "Team Communication"],
          technical: ["Full Stack Development", "API Design", "Agile Methodology"],
        },
        projects: [],
        certifications: [],
        achievements: [],
        languages: ["English", "Tamil"],
      };

      setResumeData(parsedLinkedInData as any);
      setIsParsing(false);
      setIsLinkedInModalOpen(false);
      onImportResume(parsedLinkedInData);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FFFCF7] text-[#171717] pb-24">
      {/* ── TOP HEADER / BREADCRUMB ── */}
      <div className="border-b border-[#E7E3F5] bg-white sticky top-0 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          {/* Breadcrumb: Home › Resume AI › Create */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#626262]">
            <Link href="/" className="hover:text-[#6941F5] transition-colors font-medium">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#B5B0B1]" />
            <Link href="/resume-ai" className="hover:text-[#6941F5] transition-colors font-medium">
              Resume AI
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#B5B0B1]" />
            <span className="text-[#171717] font-semibold">Create</span>
          </nav>

          <div className="flex items-center gap-2 text-xs">
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEE9E0] text-[#6941F5] font-semibold border border-[#6941F5]/15">
              <Sparkles className="w-3.5 h-3.5" />
              15 ATS-Optimized Templates
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* ── HERO BANNER ── */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEE9E0] text-[#6941F5] text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            Guaranteed ATS Pass Rate
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight">
            Choose a template to start
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#626262] leading-relaxed">
            Select a professional layout tested against Workday, Taleo, Greenhouse, and BrassRing.
            You can change your template anytime without losing a single word.
          </p>
        </div>

        {/* ── OPTIONS ROW: Start from scratch | Import existing resume | Import from LinkedIn ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-4xl mx-auto mb-10">
          {/* Option 1: Start from scratch */}
          <button
            type="button"
            onClick={onStartFromScratch}
            className="group flex items-center gap-3.5 p-4 rounded-xl bg-white border border-[#E7E3F5] hover:border-[#6941F5] hover:shadow-md transition-all text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-[#EEE9E0] flex items-center justify-center text-[#6941F5] shrink-0 group-hover:scale-105 transition-transform">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#171717] group-hover:text-[#6941F5] transition-colors flex items-center gap-1">
                Start from scratch
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs text-[#626262] mt-0.5">
                Begin with a blank canvas & guided steps
              </p>
            </div>
          </button>

          {/* Option 2: Import existing resume */}
          <button
            type="button"
            onClick={() => setIsImportModalOpen(true)}
            className="group flex items-center gap-3.5 p-4 rounded-xl bg-white border border-[#E7E3F5] hover:border-[#6941F5] hover:shadow-md transition-all text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-[#EAF3EE] flex items-center justify-center text-[#16A34A] shrink-0 group-hover:scale-105 transition-transform">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#171717] group-hover:text-[#6941F5] transition-colors flex items-center gap-1">
                Import existing resume
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs text-[#626262] mt-0.5">
                Upload PDF/DOCX to auto-fill sections
              </p>
            </div>
          </button>

          {/* Option 3: Import from LinkedIn text */}
          <button
            type="button"
            onClick={() => setIsLinkedInModalOpen(true)}
            className="group flex items-center gap-3.5 p-4 rounded-xl bg-white border border-[#E7E3F5] hover:border-[#6941F5] hover:shadow-md transition-all text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-[#EEF3FF] flex items-center justify-center text-[#2563EB] shrink-0 group-hover:scale-105 transition-transform">
              <LinkedInIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#171717] group-hover:text-[#6941F5] transition-colors flex items-center gap-1">
                Import from LinkedIn text
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs text-[#626262] mt-0.5">
                Paste profile text to extract details
              </p>
            </div>
          </button>
        </div>

        {/* ── FILTER BAR: Filter Chips + Color Dots + ATS-Safe Toggle ── */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E7E3F5] shadow-xs mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {CATEGORY_CHIPS.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setActiveCategory(chip.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === chip.id
                    ? "bg-[#6941F5] text-white shadow-xs"
                    : "bg-[#F5F2F0] text-[#626262] hover:bg-[#EAE5E3] hover:text-[#171717]"
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            {/* Color Dots */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#626262] font-medium hidden sm:inline">Color:</span>
              <div className="flex items-center gap-1.5">
                {COLOR_DOTS.map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    title={col.name}
                    onClick={() => setSelectedColor(col.id)}
                    className={`w-5 h-5 rounded-full transition-transform flex items-center justify-center cursor-pointer ${
                      selectedColor === col.id ? "scale-115 ring-2 ring-offset-2 ring-[#6941F5]" : "hover:scale-110"
                    }`}
                    style={{ backgroundColor: col.hex }}
                  >
                    {selectedColor === col.id && <Check className="w-2.5 h-2.5 text-white stroke-[3]" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-5 w-px bg-[#E7E3F5] hidden sm:block" />

            {/* ATS-Safe Only Toggle */}
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <div
                onClick={() => setAtsSafeOnly((prev) => !prev)}
                className={`w-9 h-5 rounded-full transition-colors relative flex items-center p-0.5 ${
                  atsSafeOnly ? "bg-[#16A34A]" : "bg-[#E7E3F5]"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white shadow-xs transform transition-transform ${
                    atsSafeOnly ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </div>
              <span className="text-xs font-semibold text-[#171717] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                ATS-safe only
              </span>
            </label>
          </div>
        </div>

        {/* ── CARD GRID: 4 Columns ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTemplates.map((template) => {
            const isSelected = currentTemplateId === template.id;

            return (
              <div
                key={template.id}
                className={`group relative rounded-2xl bg-white border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 ${
                  isSelected ? "border-[#6941F5] ring-2 ring-[#6941F5]/20" : "border-[#E7E3F5] hover:border-[#6941F5]/40"
                }`}
              >
                {/* Preview Thumbnail Container */}
                <div className="relative w-full aspect-[1/1.38] bg-[#F7F5F4] overflow-hidden border-b border-[#E7E3F5] p-3 flex items-center justify-center">
                  <div className="w-full h-full rounded-lg overflow-hidden shadow-xs pointer-events-none">
                    <TemplatePreview
                      id={template.id}
                      name={template.name}
                      category="resume"
                      defaultTheme={selectedColor}
                    />
                  </div>

                  {/* Badges on top */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EAF3EE] text-[#16A34A] border border-[#16A34A]/20 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      ATS {template.atsScore}%
                    </span>

                    {template.isPremium ? (
                      <span
                        title="Pro Template"
                        aria-label="Pro"
                        className="w-6 h-6 rounded-full bg-white/95 border border-[#FDE68A] shadow-xs inline-flex items-center justify-center"
                      >
                        <Crown className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]/30" />
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/90 text-[#626262] border border-[#E7E3F5]">
                        Free
                      </span>
                    )}
                  </div>

                  {/* Hover Overlay with Buttons */}
                  <div className="absolute inset-0 bg-[#0B1220]/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2.5 p-4 z-20 backdrop-blur-[2px]">
                    <button
                      type="button"
                      onClick={() => onSelectTemplate(template.id, selectedColor)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Use this template
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreviewModalTemplate(template)}
                      className="w-full py-2 px-4 rounded-xl bg-white/90 hover:bg-white text-[#171717] text-xs font-semibold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Quick Preview
                    </button>
                  </div>
                </div>

                {/* Card Info Details */}
                <div className="p-4 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-[#171717] group-hover:text-[#6941F5] transition-colors">
                        {template.name}
                      </h3>
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-[#CA8A04]">
                        <Star className="w-3 h-3 fill-[#CA8A04]" />
                        <span>{template.rating}</span>
                      </div>
                    </div>
                    <p className="text-xs text-[#626262] line-clamp-1 mt-1">
                      {template.layoutType}
                    </p>
                    <p className="text-[11px] text-[#8A8A8A] line-clamp-1 mt-0.5">
                      Best for: {template.recommendedFor}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-[#F0EBEA] flex items-center justify-between text-[11px] text-[#626262]">
                    <span>{(template.uses / 1000).toFixed(1)}k uses</span>
                    <button
                      type="button"
                      onClick={() => onSelectTemplate(template.id, selectedColor)}
                      className="font-bold text-[#6941F5] hover:underline flex items-center gap-0.5 cursor-pointer"
                    >
                      Select
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── TEMPLATE SWITCH NOTE BANNER ── */}
        <div className="mt-12 p-4 rounded-2xl bg-[#EEE9E0]/60 border border-[#6941F5]/20 max-w-3xl mx-auto flex items-start gap-3">
          <Info className="w-5 h-5 text-[#6941F5] shrink-0 mt-0.5" />
          <div className="text-xs text-slate-700 leading-relaxed">
            <strong className="font-bold text-[#0B1220]">Your content stays when you switch:</strong>{" "}
            Templates only govern visual presentation, layout ratios, and typography. You can change your template at any time in the editor without losing any work experience, education, or skills you have already entered.
          </div>
        </div>
      </div>

      {/* ── MODAL: IMPORT RESUME (PDF/DOCX/TXT) ── */}
      {isImportModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-[#E7E3F5] shadow-2xl p-6 relative">
            <button
              type="button"
              onClick={() => setIsImportModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-[#8A8A8A] hover:text-[#171717] hover:bg-black/5"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#EAF3EE] flex items-center justify-center text-[#16A34A]">
                <UploadCloud className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#171717]">Import Existing Resume</h3>
                <p className="text-xs text-[#626262]">Upload your existing resume to auto-fill the editor</p>
              </div>
            </div>

            {/* Drop Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                if (e.dataTransfer.files?.[0]) {
                  handleFileUpload(e.dataTransfer.files[0]);
                }
              }}
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                dragOver ? "border-[#6941F5] bg-[#EEE9E0]/40" : "border-[#E7E3F5] bg-[#FFFCF7] hover:border-[#6941F5]"
              }`}
            >
              <UploadCloud className="w-10 h-10 text-[#6941F5] mx-auto mb-2" />
              <p className="text-sm font-semibold text-[#171717]">
                {dragOver ? "Drop your resume file here" : "Drag & drop your resume file"}
              </p>
              <p className="text-xs text-[#8A8A8A] mt-1">PDF, DOCX, or TXT (Max 10MB)</p>

              <label className="inline-block mt-4">
                <input
                  type="file"
                  accept=".pdf,.docx,.doc,.txt"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      handleFileUpload(e.target.files[0]);
                    }
                  }}
                />
                <span className="px-4 py-2 rounded-xl bg-[#6941F5] text-white text-xs font-bold hover:bg-[#5427D9] cursor-pointer transition-colors shadow-xs inline-block">
                  Browse Files
                </span>
              </label>
            </div>

            {/* Error or Parsing state */}
            {isParsing && (
              <div className="mt-4 p-3 rounded-xl bg-[#EEF3FF] text-[#2563EB] text-xs flex items-center gap-2">
                <div className="w-3.5 h-3.5 border-2 border-[#2563EB] border-t-transparent rounded-full animate-spin" />
                Parsing resume sections with AI extractor...
              </div>
            )}

            {importError && (
              <div className="mt-4 p-3 rounded-xl bg-[#FFF1F2] border border-[#DC2626]/20 text-[#DC2626] text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">{importError}</p>
                  <button
                    type="button"
                    onClick={onStartFromScratch}
                    className="mt-1 text-xs font-bold underline hover:no-underline"
                  >
                    Start with blank template instead
                  </button>
                </div>
              </div>
            )}

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsImportModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#E7E3F5] text-xs font-semibold text-[#626262] hover:bg-black/5"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL: IMPORT FROM LINKEDIN TEXT ── */}
      {isLinkedInModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-[#E7E3F5] shadow-2xl p-6 relative">
            <button
              type="button"
              onClick={() => setIsLinkedInModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-[#8A8A8A] hover:text-[#171717] hover:bg-black/5"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#EEF3FF] flex items-center justify-center text-[#2563EB]">
                <LinkedInIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#171717]">Import from LinkedIn Text</h3>
                <p className="text-xs text-[#626262]">Copy & paste your LinkedIn profile text or &ldquo;About&rdquo; section</p>
              </div>
            </div>

            <textarea
              rows={6}
              value={linkedInText}
              onChange={(e) => setLinkedInText(e.target.value)}
              placeholder="Paste your LinkedIn summary, experience entries, or education text here. Example:&#10;&#10;Alex Morgan&#10;Senior Full Stack Engineer at TechCorp&#10;Experienced building cloud services..."
              className="w-full p-3 text-xs leading-relaxed rounded-xl bg-[#FFFCF7] border border-[#E7E3F5] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 outline-none resize-none"
            />

            <div className="mt-4 flex items-center justify-between">
              <span className="text-[11px] text-[#8A8A8A]">
                {linkedInText.length} characters entered
              </span>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsLinkedInModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E7E3F5] text-xs font-semibold text-[#626262] hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleLinkedInImport}
                  disabled={!linkedInText.trim() || isParsing}
                  className="px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] disabled:opacity-50 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  {isParsing ? "Extracting..." : "Auto-Fill Resume"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL: QUICK PREVIEW ── */}
      {previewModalTemplate && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-3xl w-full border border-[#E7E3F5] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-[#E7E3F5] flex items-center justify-between bg-[#FFFCF7]">
              <div>
                <h3 className="text-base font-bold text-[#171717]">{previewModalTemplate.name}</h3>
                <p className="text-xs text-[#626262]">{previewModalTemplate.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewModalTemplate(null)}
                className="p-1.5 rounded-lg text-[#8A8A8A] hover:text-[#171717] hover:bg-black/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col md:flex-row gap-6 items-center justify-center bg-[#F3F1F0]">
              <div className="w-[320px] aspect-[1/1.414] bg-white rounded-lg shadow-lg overflow-hidden border border-[#E7E3F5]">
                <TemplatePreview
                  id={previewModalTemplate.id}
                  name={previewModalTemplate.name}
                  category="resume"
                  defaultTheme={selectedColor}
                />
              </div>

              <div className="flex-1 max-w-sm space-y-4">
                <div className="p-4 rounded-xl bg-white border border-[#E7E3F5] space-y-2">
                  <div className="text-xs font-bold text-[#6941F5] uppercase tracking-wider">
                    ATS Audit Highlights
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#626262]">ATS Score Guarantee</span>
                    <span className="font-bold text-[#16A34A]">{previewModalTemplate.atsScore}%</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#626262]">Layout Architecture</span>
                    <span className="font-semibold text-[#171717]">{previewModalTemplate.layoutType}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#626262]">Best Suited For</span>
                    <span className="font-semibold text-[#171717] text-right line-clamp-1">
                      {previewModalTemplate.recommendedFor}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-[#626262] leading-relaxed">
                  {previewModalTemplate.aiMatchReason}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const id = previewModalTemplate.id;
                    setPreviewModalTemplate(null);
                    onSelectTemplate(id, selectedColor);
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Use {previewModalTemplate.name} Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

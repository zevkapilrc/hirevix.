"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Checkbox } from "@/src/components/ui/Checkbox";
import {
  User,
  Sparkles,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Layers,
  Award,
  Trophy,
  Languages as LanguagesIcon,
  Link2,
  FileText,
  Plus,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  ArrowDown,
  Trash2,
  GripVertical,
  Check,
  AlertCircle,
  AlertTriangle,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Camera,
  RotateCcw,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sliders,
  HelpCircle,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { WorkExperience, Education, ProjectItem, SectionId } from "@/src/modules/templates/types/template-types";

interface ThreePaneEditorProps {
  onOpenAIImprove: (text: string, onApply: (improved: string) => void) => void;
  onOpenAtsScoreDrawer: () => void;
  onOpenDesignDrawer: () => void;
}

export function ThreePaneEditor({
  onOpenAIImprove,
  onOpenAtsScoreDrawer,
  onOpenDesignDrawer,
}: ThreePaneEditorProps) {
  const {
    resumeData,
    setResumeData,
    updatePersonalInfo,
    updateSummary,
    updateExperience,
    updateEducation,
    updateSkills,
    updateProjects,
    updateCertifications,
    updateAchievements,
    updateLanguages,
    templateId,
    themeId,
    font,
    spacing,
    setSpacing,
  } = useTemplateEngineStore();

  // Active section in Center Form
  const [activeSection, setActiveSection] = useState<string>("personalInfo");

  // Hidden sections map
  const [hiddenSections, setHiddenSections] = useState<Record<string, boolean>>({});

  // Mobile / Tablet Tab View
  const [mobileTab, setMobileTab] = useState<"edit" | "preview" | "navigator">("edit");

  // Zoom scale for Live Preview Canvas
  const [zoomScale, setZoomScale] = useState(0.85);
  const [debouncedData, setDebouncedData] = useState(resumeData);
  const [isOverflowing, setIsOverflowing] = useState(false);

  // Debounce live preview updates by 150ms
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedData(resumeData);
    }, 150);
    return () => clearTimeout(handler);
  }, [resumeData]);

  // Check 1-page overflow
  useEffect(() => {
    const checkHeight = () => {
      const el = document.getElementById("hirevix-live-a4-preview-doc");
      if (el) {
        // Standard A4 pixel height threshold
        setIsOverflowing(el.scrollHeight > 1123);
      }
    };
    checkHeight();
    const timer = setTimeout(checkHeight, 350);
    return () => clearTimeout(timer);
  }, [debouncedData, font, spacing, templateId]);

  // Section List Definition
  const sectionsList = [
    { id: "personalInfo", name: "Personal Info", icon: User, subtitle: "Contact, links & role" },
    { id: "summary", name: "Summary", icon: Sparkles, subtitle: "Executive pitch & bio" },
    { id: "experience", name: "Experience", icon: Briefcase, subtitle: "Positions & achievements" },
    { id: "education", name: "Education", icon: GraduationCap, subtitle: "Degrees & coursework" },
    { id: "projects", name: "Projects", icon: FolderGit2, subtitle: "Systems & apps" },
    { id: "skills", name: "Skills", icon: Layers, subtitle: "Grouped competencies" },
    { id: "certifications", name: "Certifications", icon: Award, subtitle: "Credentials & licenses" },
    { id: "achievements", name: "Achievements", icon: Trophy, subtitle: "Honors & awards" },
    { id: "languages", name: "Languages", icon: LanguagesIcon, subtitle: "Spoken languages" },
    { id: "links", name: "Links & Profiles", icon: Link2, subtitle: "Web links & social" },
    { id: "customSections", name: "Custom Section", icon: FileText, subtitle: "Custom entries" },
  ];

  // Calculate Section Completion Status
  const getSectionCompletion = (secId: string): number => {
    switch (secId) {
      case "personalInfo": {
        const p = resumeData.personalInfo;
        if (!p?.fullName) return 0;
        let score = 40;
        if (p.email) score += 20;
        if (p.phone) score += 20;
        if (p.location) score += 10;
        if (p.linkedin || p.github) score += 10;
        return Math.min(100, score);
      }
      case "summary":
        return resumeData.summary && resumeData.summary.length >= 80 ? 100 : resumeData.summary ? 50 : 0;
      case "experience":
        return (resumeData.experience || []).length >= 2 ? 100 : (resumeData.experience || []).length === 1 ? 60 : 0;
      case "education":
        return (resumeData.education || []).length > 0 ? 100 : 0;
      case "skills": {
        const count = Array.isArray(resumeData.skills)
          ? (resumeData.skills as any[]).length
          : resumeData.skills && typeof resumeData.skills === "object"
          ? Object.values(resumeData.skills).flat().length
          : 0;
        return count >= 8 ? 100 : count >= 4 ? 60 : count > 0 ? 30 : 0;
      }
      case "projects":
        return (resumeData.projects || []).length >= 2 ? 100 : (resumeData.projects || []).length === 1 ? 60 : 0;
      case "certifications":
        return (resumeData.certifications || []).length > 0 ? 100 : 0;
      case "achievements":
        return (resumeData.achievements || []).length > 0 ? 100 : 0;
      case "languages":
        return (resumeData.languages || []).length > 0 ? 100 : 0;
      default:
        return 50;
    }
  };

  // Overall Completeness
  const overallCompleteness = useMemo(() => {
    const scores = [
      getSectionCompletion("personalInfo"),
      getSectionCompletion("summary"),
      getSectionCompletion("experience"),
      getSectionCompletion("education"),
      getSectionCompletion("skills"),
      getSectionCompletion("projects"),
    ];
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    return Math.max(20, Math.min(100, avg));
  }, [resumeData]);

  // Section Navigation (Previous / Next)
  const currentSectionIndex = sectionsList.findIndex((s) => s.id === activeSection);
  const handlePrevSection = () => {
    if (currentSectionIndex > 0) {
      setActiveSection(sectionsList[currentSectionIndex - 1].id);
    }
  };
  const handleNextSection = () => {
    if (currentSectionIndex < sectionsList.length - 1) {
      setActiveSection(sectionsList[currentSectionIndex + 1].id);
    }
  };

  // Toggle Section Visibility
  const toggleSectionVisibility = (secId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHiddenSections((prev) => ({
      ...prev,
      [secId]: !prev[secId],
    }));
  };

  // Move section Up / Down
  const [sectionOrderList, setSectionOrderList] = useState(sectionsList.map((s) => s.id));
  const moveSection = (idx: number, direction: "up" | "down", e: React.MouseEvent) => {
    e.stopPropagation();
    const newOrder = [...sectionOrderList];
    const targetIdx = direction === "up" ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= newOrder.length) return;
    const temp = newOrder[idx];
    newOrder[idx] = newOrder[targetIdx];
    newOrder[targetIdx] = temp;
    setSectionOrderList(newOrder);
  };

  // STAR Bullet Point Rewriter
  const handleRewriteBulletSTAR = (originalBullet: string, onUpdate: (text: string) => void) => {
    const clean = originalBullet.trim();
    if (!clean) return;

    const actionVerbs = ["Spearheaded", "Architected", "Engineered", "Optimized", "Accelerated", "Orchestrated"];
    const chosenVerb = actionVerbs[Math.floor(Math.random() * actionVerbs.length)];

    let starVersion = `${chosenVerb} ${clean.replace(/^(responsible for|worked on|helped with|did)\s+/gi, "")}, increasing throughput by [X]% and reducing operational costs.`;
    onOpenAIImprove(clean, onUpdate);
  };

  // Generate 3 Summary Variations
  const [summaryVariations, setSummaryVariations] = useState<string[]>([]);
  const [showSummaryVariations, setShowSummaryVariations] = useState(false);

  const handleGenerate3SummaryVariations = () => {
    const role = resumeData.personalInfo?.professionalTitle || "Software Engineer";
    const name = resumeData.personalInfo?.fullName || "Candidate";

    const v1 = `High-impact ${role} with proven expertise architecting fault-tolerant web applications and scalable cloud backends. Track record of improving performance by 35% and mentoring cross-functional engineering teams.`;
    const v2 = `Results-oriented ${role} specializing in modern frontend and backend distributed systems. Adept at translating complex product requirements into reliable, clean, and tested software architectures.`;
    const v3 = `Driven ${role} combining strong analytical problem-solving with technical agility in Next.js, TypeScript, and microservices. Dedicated to building accessible, high-concurrency systems.`;

    setSummaryVariations([v1, v2, v3]);
    setShowSummaryVariations(true);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative w-full h-[calc(100vh-64px)] bg-[#FFFFFF]">
      {/* â”€â”€ MOBILE / TABLET TAB SELECTOR â”€â”€ */}
      <div className="md:hidden flex items-center justify-around border-b border-[#E6E1EC] bg-[#FFFFFF] p-2 shrink-0 z-30">
        <button
          type="button"
          onClick={() => setMobileTab("navigator")}
          className={`flex-1 py-1.5 text-xs font-bold rounded-lg ${
            mobileTab === "navigator" ? "bg-[#5F4A8B] text-white" : "text-[#626262]"
          }`}
        >
          Sections
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("edit")}
          className={`flex-1 py-1.5 text-xs font-bold rounded-lg ${
            mobileTab === "edit" ? "bg-[#5F4A8B] text-white" : "text-[#626262]"
          }`}
        >
          Edit Form
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("preview")}
          className={`flex-1 py-1.5 text-xs font-bold rounded-lg ${
            mobileTab === "preview" ? "bg-[#5F4A8B] text-white" : "text-[#626262]"
          }`}
        >
          Live Preview
        </button>
      </div>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          2. LEFT PANE (22%): SECTION NAVIGATOR
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <aside
        className={`w-full md:w-[22%] lg:w-[22%] h-full border-r border-[#E6E1EC] bg-[#FFFFFF] flex flex-col shrink-0 overflow-hidden ${
          mobileTab === "navigator" ? "flex" : "hidden md:flex"
        }`}
      >
        <div className="p-3.5 border-b border-[#E6E1EC] flex items-center justify-between bg-[#FFFFFF]">
          <span className="text-xs font-bold text-[#171717] uppercase tracking-wider">
            Sections
          </span>
          <button
            type="button"
            onClick={() => setActiveSection("customSections")}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5F4A8B] hover:underline"
          >
            <Plus className="w-3 h-3" />
            Add Section
          </button>
        </div>

        {/* Section List Items */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {sectionOrderList.map((secId, idx) => {
            const sec = sectionsList.find((s) => s.id === secId);
            if (!sec) return null;
            const completion = getSectionCompletion(sec.id);
            const isActive = activeSection === sec.id;
            const isHidden = Boolean(hiddenSections[sec.id]);
            const Icon = sec.icon;

            return (
              <div
                key={sec.id}
                onClick={() => {
                  setActiveSection(sec.id);
                  if (window.innerWidth < 768) setMobileTab("edit");
                }}
                className={`group flex items-center justify-between p-2.5 rounded-xl text-xs cursor-pointer transition-all ${
                  isActive
                    ? "bg-[#F7F5F2] text-[#5F4A8B] font-bold border border-[#5F4A8B]/30 shadow-2xs"
                    : "text-[#171717] hover:bg-[#F8F6F4]"
                } ${isHidden ? "opacity-40" : ""}`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      isActive ? "bg-[#5F4A8B] text-white" : "bg-[#F5F2F0] text-[#626262]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold">{sec.name}</div>
                    <div className="text-[10px] text-[#8A8A8A] truncate">{sec.subtitle}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {/* Completion indicator */}
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                      completion === 100
                        ? "bg-[#EAF3EE] text-[#16A34A]"
                        : completion > 0
                        ? "bg-[#FEFCE8] text-[#CA8A04]"
                        : "bg-[#F5F2F0] text-[#8A8A8A]"
                    }`}
                  >
                    {completion}%
                  </span>

                  {/* Up / Down reorder */}
                  <div className="opacity-0 group-hover:opacity-100 flex items-center gap-0.5 transition-opacity">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={(e) => moveSection(idx, "up", e)}
                      className="p-1 rounded hover:bg-black/10 disabled:opacity-20"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === sectionOrderList.length - 1}
                      onClick={(e) => moveSection(idx, "down", e)}
                      className="p-1 rounded hover:bg-black/10 disabled:opacity-20"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Hide / Show ðŸ‘ Toggle */}
                  <button
                    type="button"
                    onClick={(e) => toggleSectionVisibility(sec.id, e)}
                    className="p-1 rounded text-[#8A8A8A] hover:text-[#171717] hover:bg-black/5"
                    title={isHidden ? "Unhide Section" : "Hide Section in Resume"}
                  >
                    {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Completeness Bar ("72% Complete") */}
        <div className="p-3.5 border-t border-[#E6E1EC] bg-[#FFFFFF] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#171717]">Resume Completeness</span>
            <span className="font-bold text-[#5F4A8B]">{overallCompleteness}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#E8DFF0] overflow-hidden">
            <div
              className="h-full bg-[#5F4A8B] rounded-full transition-all duration-300"
              style={{ width: `${overallCompleteness}%` }}
            />
          </div>
          <p className="text-[10.5px] text-[#626262]">
            {overallCompleteness >= 80
              ? "All critical ATS sections completed!"
              : "Complete Experience and Skills to pass ATS filtering."}
          </p>
        </div>
      </aside>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          3. CENTRE PANE (38%): ACTIVE FORM EDITOR
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <main
        className={`w-full md:w-[38%] lg:w-[38%] h-full bg-[#FFFFFF] border-r border-[#E6E1EC] flex flex-col shrink-0 overflow-hidden ${
          mobileTab === "edit" ? "flex" : "hidden md:flex"
        }`}
      >
        {/* Form Header */}
        <div className="p-4 px-6 border-b border-[#E6E1EC] flex items-center justify-between bg-[#FFFFFF]">
          <div>
            <h2 className="text-base font-bold text-[#171717]">
              {sectionsList.find((s) => s.id === activeSection)?.name || "Section Editor"}
            </h2>
            <p className="text-xs text-[#626262]">
              {sectionsList.find((s) => s.id === activeSection)?.subtitle}
            </p>
          </div>

          {/* AI Improve âœ¨ Button */}
          <button
            type="button"
            onClick={() => onOpenAIImprove(resumeData.summary || "", (txt) => updateSummary(txt))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7F5F2] text-[#5F4A8B] hover:bg-[#392A59] hover:text-white transition-colors text-xs font-bold border border-[#5F4A8B]/20 shadow-2xs group cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#5F4A8B] group-hover:text-white transition-colors" />
            <span>AI Improve âœ¨</span>
          </button>
        </div>

        {/* Scrollable Form Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* â”€â”€ PERSONAL INFO FORM â”€â”€ */}
          {activeSection === "personalInfo" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo?.fullName || ""}
                    onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
                    placeholder="e.g. Elsa"
                    className="w-full p-2.5 text-xs bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] focus:border-[#5F4A8B] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1">Professional Title *</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo?.professionalTitle || ""}
                    onChange={(e) => updatePersonalInfo({ professionalTitle: e.target.value })}
                    placeholder="e.g. Senior Software Engineer"
                    className="w-full p-2.5 text-xs bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] focus:border-[#5F4A8B] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={resumeData.personalInfo?.email || ""}
                    onChange={(e) => updatePersonalInfo({ email: e.target.value })}
                    placeholder="e.g. alex@example.com"
                    className="w-full p-2.5 text-xs bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] focus:border-[#5F4A8B] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    value={resumeData.personalInfo?.phone || ""}
                    onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full p-2.5 text-xs bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] focus:border-[#5F4A8B] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1">City, Country</label>
                  <input
                    type="text"
                    value={resumeData.personalInfo?.location || ""}
                    onChange={(e) => updatePersonalInfo({ location: e.target.value })}
                    placeholder="e.g. Bengaluru, India"
                    className="w-full p-2.5 text-xs bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] focus:border-[#5F4A8B] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1">LinkedIn Profile</label>
                  <input
                    type="url"
                    value={resumeData.personalInfo?.linkedin || ""}
                    onChange={(e) => updatePersonalInfo({ linkedin: e.target.value })}
                    placeholder="e.g. linkedin.com/in/alex"
                    className="w-full p-2.5 text-xs bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] focus:border-[#5F4A8B] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1">GitHub</label>
                  <input
                    type="url"
                    value={resumeData.personalInfo?.github || ""}
                    onChange={(e) => updatePersonalInfo({ github: e.target.value })}
                    placeholder="e.g. github.com/alex"
                    className="w-full p-2.5 text-xs bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] focus:border-[#5F4A8B] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#171717] mb-1">Portfolio / Website</label>
                  <input
                    type="url"
                    value={resumeData.personalInfo?.portfolio || ""}
                    onChange={(e) => updatePersonalInfo({ portfolio: e.target.value })}
                    placeholder="e.g. elsa.dev"
                    className="w-full p-2.5 text-xs bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] focus:border-[#5F4A8B] outline-none"
                  />
                </div>
              </div>

              {/* Photo Upload (Optional, off by default) */}
              <div className="p-3.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#171717]">Profile Photo (Optional)</div>
                  <div className="text-[11px] text-[#626262]">
                    ATS recommendation: Most US/UK/India corporate systems recommend omitting photos.
                  </div>
                </div>
                <button
                  type="button"
                  className="px-3 py-1.5 rounded-lg border border-[#E6E1EC] text-xs font-semibold text-[#626262] hover:bg-black/5 flex items-center gap-1.5"
                >
                  <Camera className="w-3.5 h-3.5" />
                  Upload Photo
                </button>
              </div>
            </div>
          )}

          {/* â”€â”€ PROFESSIONAL SUMMARY FORM â”€â”€ */}
          {activeSection === "summary" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#171717]">
                  Career Summary (3-4 lines)
                </label>
                <button
                  type="button"
                  onClick={handleGenerate3SummaryVariations}
                  className="text-xs font-bold text-[#5F4A8B] hover:underline flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Generate 3 variations
                </button>
              </div>

              <textarea
                rows={5}
                value={resumeData.summary || ""}
                onChange={(e) => updateSummary(e.target.value)}
                placeholder="Results-oriented Software Engineer with 4+ years designing high-throughput distributed systems..."
                className="w-full p-3 text-xs leading-relaxed bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] focus:border-[#5F4A8B] outline-none resize-none"
              />

              <div className="flex items-center justify-between text-xs text-[#8A8A8A]">
                <span>
                  <strong>{resumeData.summary?.length || 0}</strong> / 400 characters
                </span>
                <span className="text-[#16A34A] font-semibold">ATS Ideal: 180â€“350 characters</span>
              </div>

              {/* 3 Variations Popup */}
              {showSummaryVariations && (
                <div className="p-4 rounded-xl bg-[#F7F5F2]/60 border border-[#5F4A8B]/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#5F4A8B]">AI Generated Variations</span>
                    <button
                      type="button"
                      onClick={() => setShowSummaryVariations(false)}
                      className="text-[10px] text-[#8A8A8A] hover:text-[#171717]"
                    >
                      Close
                    </button>
                  </div>
                  {summaryVariations.map((v, i) => (
                    <div key={i} className="p-3 bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] space-y-2">
                      <p className="text-xs text-[#171717] leading-relaxed">{v}</p>
                      <button
                        type="button"
                        onClick={() => {
                          updateSummary(v);
                          setShowSummaryVariations(false);
                        }}
                        className="text-[11px] font-bold text-[#5F4A8B] hover:underline"
                      >
                        Use this variation â†’
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* â”€â”€ WORK EXPERIENCE FORM â”€â”€ */}
          {activeSection === "experience" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#626262] uppercase tracking-wider">
                  Work Experience Entries
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const newExp: WorkExperience = {
                      id: `exp_${Date.now()}`,
                      company: "",
                      position: "",
                      location: "",
                      startDate: "",
                      endDate: "",
                      current: false,
                      achievements: [""],
                    };
                    updateExperience([newExp, ...(resumeData.experience || [])]);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Position
                </button>
              </div>

              {/* Experience list */}
              {(resumeData.experience || []).map((exp, expIdx) => (
                <div
                  key={exp.id || expIdx}
                  className="p-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#171717]">
                      {exp.position || "Position Title"} {exp.company ? `@ ${exp.company}` : ""}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = (resumeData.experience || []).filter((_, i) => i !== expIdx);
                        updateExperience(updated);
                      }}
                      className="text-xs text-[#DC2626] hover:underline flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" />
                      Delete
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => {
                        const copy = [...(resumeData.experience || [])];
                        copy[expIdx] = { ...copy[expIdx], company: e.target.value };
                        updateExperience(copy);
                      }}
                      placeholder="Company Name"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                    <input
                      type="text"
                      value={exp.position}
                      onChange={(e) => {
                        const copy = [...(resumeData.experience || [])];
                        copy[expIdx] = { ...copy[expIdx], position: e.target.value };
                        updateExperience(copy);
                      }}
                      placeholder="Job Title"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                    <input
                      type="text"
                      value={exp.location || ""}
                      onChange={(e) => {
                        const copy = [...(resumeData.experience || [])];
                        copy[expIdx] = { ...copy[expIdx], location: e.target.value };
                        updateExperience(copy);
                      }}
                      placeholder="Location (e.g. Bengaluru, India)"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={exp.startDate}
                        onChange={(e) => {
                          const copy = [...(resumeData.experience || [])];
                          copy[expIdx] = { ...copy[expIdx], startDate: e.target.value };
                          updateExperience(copy);
                        }}
                        placeholder="Start Date (e.g. 2022)"
                        className="w-1/2 p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                      />
                      <input
                        type="text"
                        disabled={exp.current}
                        value={exp.current ? "Present" : exp.endDate}
                        onChange={(e) => {
                          const copy = [...(resumeData.experience || [])];
                          copy[expIdx] = { ...copy[expIdx], endDate: e.target.value };
                          updateExperience(copy);
                        }}
                        placeholder="End Date"
                        className="w-1/2 p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none disabled:bg-[#EAE5E3]"
                      />
                    </div>
                  </div>

                  {/* Currently working here checkbox */}
                  <Checkbox
                    checked={Boolean(exp.current)}
                    onChange={(e) => {
                      const copy = [...(resumeData.experience || [])];
                      copy[expIdx] = { ...copy[expIdx], current: e.target.checked };
                      updateExperience(copy);
                    }}
                    label={
                      <span className="text-xs font-normal text-[#626262]">
                        I currently work in this role
                      </span>
                    }
                  />

                  {/* Bullets with STAR Rewrite */}
                  <div className="space-y-2 pt-2 border-t border-[#E6E1EC]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#626262]">Bullet Points (STAR Method)</span>
                      <button
                        type="button"
                        onClick={() => {
                          const copy = [...(resumeData.experience || [])];
                          copy[expIdx] = {
                            ...copy[expIdx],
                            achievements: [...(copy[expIdx].achievements || []), ""],
                          };
                          updateExperience(copy);
                        }}
                        className="text-[11px] font-bold text-[#5F4A8B] hover:underline"
                      >
                        + Add Bullet
                      </button>
                    </div>

                    {(exp.achievements || []).map((bullet, bIdx) => (
                      <div key={bIdx} className="space-y-1">
                        <div className="flex gap-2">
                          <textarea
                            rows={2}
                            value={bullet}
                            onChange={(e) => {
                              const copy = [...(resumeData.experience || [])];
                              const achs = [...(copy[expIdx].achievements || [])];
                              achs[bIdx] = e.target.value;
                              copy[expIdx] = { ...copy[expIdx], achievements: achs };
                              updateExperience(copy);
                            }}
                            placeholder="e.g. Engineered distributed cache layer reducing 95th percentile database queries by 40%..."
                            className="flex-1 p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                          />
                          <div className="flex flex-col gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                handleRewriteBulletSTAR(bullet, (newTxt) => {
                                  const copy = [...(resumeData.experience || [])];
                                  const achs = [...(copy[expIdx].achievements || [])];
                                  achs[bIdx] = newTxt;
                                  copy[expIdx] = { ...copy[expIdx], achievements: achs };
                                  updateExperience(copy);
                                });
                              }}
                              className="px-2 py-1 rounded bg-[#F7F5F2] text-[#5F4A8B] text-[10px] font-bold hover:bg-[#392A59] hover:text-white transition-colors"
                              title="Rewrite bullet with Situation-Task-Action-Result format"
                            >
                              STAR âœ¨
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const copy = [...(resumeData.experience || [])];
                                const achs = (copy[expIdx].achievements || []).filter((_, i) => i !== bIdx);
                                copy[expIdx] = { ...copy[expIdx], achievements: achs };
                                updateExperience(copy);
                              }}
                              className="p-1 text-[#8A8A8A] hover:text-[#DC2626]"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}

                    <p className="text-[10px] text-[#8A8A8A] italic">
                      Tip: Start bullets with action verbs. Add measurable result only if true.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* â”€â”€ EDUCATION FORM â”€â”€ */}
          {activeSection === "education" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#626262] uppercase tracking-wider">
                  Education History
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const newEdu: Education = {
                      id: `edu_${Date.now()}`,
                      institution: "",
                      degree: "",
                      field: "",
                      location: "",
                      startDate: "",
                      endDate: "",
                      grade: "",
                    };
                    updateEducation([newEdu, ...(resumeData.education || [])]);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Degree
                </button>
              </div>

              {(resumeData.education || []).map((edu, eduIdx) => (
                <div key={edu.id || eduIdx} className="p-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => {
                        const copy = [...(resumeData.education || [])];
                        copy[eduIdx] = { ...copy[eduIdx], institution: e.target.value };
                        updateEducation(copy);
                      }}
                      placeholder="College / University"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => {
                        const copy = [...(resumeData.education || [])];
                        copy[eduIdx] = { ...copy[eduIdx], degree: e.target.value };
                        updateEducation(copy);
                      }}
                      placeholder="Degree (e.g. B.Tech / B.S.)"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                    <input
                      type="text"
                      value={edu.field}
                      onChange={(e) => {
                        const copy = [...(resumeData.education || [])];
                        copy[eduIdx] = { ...copy[eduIdx], field: e.target.value };
                        updateEducation(copy);
                      }}
                      placeholder="Branch / Major (e.g. Computer Science)"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                    <input
                      type="text"
                      value={edu.grade || ""}
                      onChange={(e) => {
                        const copy = [...(resumeData.education || [])];
                        copy[eduIdx] = { ...copy[eduIdx], grade: e.target.value };
                        updateEducation(copy);
                      }}
                      placeholder="CGPA / Percentage (e.g. 8.8 / 10)"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                    <input
                      type="text"
                      value={edu.startDate}
                      onChange={(e) => {
                        const copy = [...(resumeData.education || [])];
                        copy[eduIdx] = { ...copy[eduIdx], startDate: e.target.value };
                        updateEducation(copy);
                      }}
                      placeholder="Start Year (e.g. 2018)"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                    <input
                      type="text"
                      value={edu.endDate}
                      onChange={(e) => {
                        const copy = [...(resumeData.education || [])];
                        copy[eduIdx] = { ...copy[eduIdx], endDate: e.target.value };
                        updateEducation(copy);
                      }}
                      placeholder="Graduation Year (e.g. 2022)"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* â”€â”€ PROJECTS FORM â”€â”€ */}
          {activeSection === "projects" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#626262] uppercase tracking-wider">
                  Notable Projects
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const newProj: ProjectItem = {
                      id: `proj_${Date.now()}`,
                      name: "",
                      description: "",
                      technologies: [],
                      url: "",
                      achievements: [""],
                    };
                    updateProjects([newProj, ...(resumeData.projects || [])]);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Project
                </button>
              </div>

              {(resumeData.projects || []).map((proj, projIdx) => (
                <div key={proj.id || projIdx} className="p-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={proj.name}
                      onChange={(e) => {
                        const copy = [...(resumeData.projects || [])];
                        copy[projIdx] = { ...copy[projIdx], name: e.target.value };
                        updateProjects(copy);
                      }}
                      placeholder="Project Name"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                    <input
                      type="text"
                      value={proj.url || ""}
                      onChange={(e) => {
                        const copy = [...(resumeData.projects || [])];
                        copy[projIdx] = { ...copy[projIdx], url: e.target.value };
                        updateProjects(copy);
                      }}
                      placeholder="Live URL / GitHub Link"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={proj.description}
                    onChange={(e) => {
                      const copy = [...(resumeData.projects || [])];
                      copy[projIdx] = { ...copy[projIdx], description: e.target.value };
                      updateProjects(copy);
                    }}
                    placeholder="Short description of what the project solves..."
                    className="w-full p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none resize-none"
                  />
                </div>
              ))}
            </div>
          )}

          {/* â”€â”€ SKILLS FORM â”€â”€ */}
          {activeSection === "skills" && (
            <div className="space-y-4">
              <div className="text-xs font-bold text-[#626262] uppercase tracking-wider">
                Grouped Competencies
              </div>

              {/* Grouped Chips */}
              {["languages", "frameworks", "tools", "technical"].map((catKey) => {
                const currentList =
                  typeof resumeData.skills === "object" && (resumeData.skills as any)[catKey]
                    ? ((resumeData.skills as any)[catKey] as string[])
                    : [];

                return (
                  <div key={catKey} className="p-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold capitalize text-[#171717]">
                      <span>{catKey}</span>
                      <span className="text-[10px] text-[#8A8A8A]">{currentList.length} skills</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {currentList.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FFFFFF] border border-[#E6E1EC] text-[#171717]"
                        >
                          {skill}
                          <button
                            type="button"
                            onClick={() => {
                              const updated = currentList.filter((_, i) => i !== sIdx);
                              updateSkills({ [catKey]: updated } as any);
                            }}
                            className="text-[#8A8A8A] hover:text-[#DC2626]"
                          >
                            Ã—
                          </button>
                        </span>
                      ))}

                      {/* Add skill input */}
                      <input
                        type="text"
                        placeholder="+ Type & Enter"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && e.currentTarget.value.trim()) {
                            e.preventDefault();
                            const val = e.currentTarget.value.trim();
                            updateSkills({ [catKey]: [...currentList, val] } as any);
                            e.currentTarget.value = "";
                          }
                        }}
                        className="px-2 py-0.5 text-xs bg-[#FFFFFF] rounded-md border border-dashed border-[#E6E1EC] outline-none w-28"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* â”€â”€ CERTIFICATIONS FORM â”€â”€ */}
          {activeSection === "certifications" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#626262] uppercase tracking-wider">
                  Licenses & Certifications
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const newCert = {
                      id: `cert_${Date.now()}`,
                      name: "",
                      issuer: "",
                      date: "",
                      credentialUrl: "",
                    };
                    updateCertifications([newCert, ...(resumeData.certifications || [])]);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Certification
                </button>
              </div>

              {(resumeData.certifications || []).map((cert, cIdx) => (
                <div key={cert.id || cIdx} className="p-3.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-2">
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={cert.name}
                      onChange={(e) => {
                        const copy = [...(resumeData.certifications || [])];
                        copy[cIdx] = { ...copy[cIdx], name: e.target.value };
                        updateCertifications(copy);
                      }}
                      placeholder="Certification Name"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                    <input
                      type="text"
                      value={cert.issuer}
                      onChange={(e) => {
                        const copy = [...(resumeData.certifications || [])];
                        copy[cIdx] = { ...copy[cIdx], issuer: e.target.value };
                        updateCertifications(copy);
                      }}
                      placeholder="Issuing Organization"
                      className="p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* â”€â”€ ACHIEVEMENTS & LANGUAGES â”€â”€ */}
          {activeSection === "achievements" && (
            <div className="space-y-3">
              <div className="text-xs font-bold text-[#626262] uppercase tracking-wider">
                Honors & Key Achievements
              </div>
              {(resumeData.achievements || []).map((ach, aIdx) => {
                const titleVal = typeof ach === "string" ? ach : ach?.title || "";
                const descVal = typeof ach === "string" ? "" : ach?.description || "";
                return (
                  <div key={typeof ach === "string" ? aIdx : ach.id || aIdx} className="p-3 bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={titleVal}
                        onChange={(e) => {
                          const copy = [...(resumeData.achievements || [])];
                          copy[aIdx] = {
                            id: typeof ach === "string" ? `ach_${aIdx}` : ach.id || `ach_${aIdx}`,
                            title: e.target.value,
                            description: descVal,
                            date: typeof ach === "string" ? "" : ach.date || "",
                          };
                          updateAchievements(copy);
                        }}
                        placeholder="Achievement Title (e.g. 1st Place - National Hackathon)"
                        className="flex-1 p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none font-semibold"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const copy = (resumeData.achievements || []).filter((_, i) => i !== aIdx);
                          updateAchievements(copy);
                        }}
                        className="p-2 text-[#8A8A8A] hover:text-[#DC2626]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={descVal}
                      onChange={(e) => {
                        const copy = [...(resumeData.achievements || [])];
                        copy[aIdx] = {
                          id: typeof ach === "string" ? `ach_${aIdx}` : ach.id || `ach_${aIdx}`,
                          title: titleVal,
                          description: e.target.value,
                          date: typeof ach === "string" ? "" : ach.date || "",
                        };
                        updateAchievements(copy);
                      }}
                      placeholder="Short description of the impact or recognition..."
                      className="w-full p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                    />
                  </div>
                );
              })}
              <button
                type="button"
                onClick={() =>
                  updateAchievements([
                    ...(resumeData.achievements || []),
                    {
                      id: `ach_${Date.now()}`,
                      title: "",
                      description: "",
                      date: new Date().getFullYear().toString(),
                    },
                  ])
                }
                className="text-xs font-bold text-[#5F4A8B] hover:underline"
              >
                + Add Achievement
              </button>
            </div>
          )}

          {activeSection === "languages" && (
            <div className="space-y-3">
              <div className="text-xs font-bold text-[#626262] uppercase tracking-wider">
                Languages Spoken
              </div>
              {(resumeData.languages || []).map((lang, lIdx) => (
                <div key={lIdx} className="flex gap-2">
                  <input
                    type="text"
                    value={lang}
                    onChange={(e) => {
                      const copy = [...(resumeData.languages || [])];
                      copy[lIdx] = e.target.value;
                      updateLanguages(copy);
                    }}
                    placeholder="e.g. English (Fluent), Tamil (Native)"
                    className="flex-1 p-2 text-xs bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const copy = (resumeData.languages || []).filter((_, i) => i !== lIdx);
                      updateLanguages(copy);
                    }}
                    className="p-2 text-[#8A8A8A] hover:text-[#DC2626]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => updateLanguages([...(resumeData.languages || []), ""])}
                className="text-xs font-bold text-[#5F4A8B] hover:underline"
              >
                + Add Language
              </button>
            </div>
          )}
        </div>

        {/* â”€â”€ FOOTER: PREVIOUS | NEXT BUTTONS â”€â”€ */}
        <div className="p-3.5 px-6 border-t border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrevSection}
            disabled={currentSectionIndex === 0}
            className="px-3.5 py-1.5 rounded-lg border border-[#E6E1EC] text-xs font-semibold text-[#626262] hover:bg-black/5 disabled:opacity-30 transition-colors flex items-center gap-1"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Previous Section
          </button>

          <span className="text-[11px] text-[#8A8A8A]">
            {currentSectionIndex + 1} of {sectionsList.length}
          </span>

          <button
            type="button"
            onClick={handleNextSection}
            disabled={currentSectionIndex === sectionsList.length - 1}
            className="px-3.5 py-1.5 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold disabled:opacity-30 transition-colors flex items-center gap-1 shadow-2xs"
          >
            Next Section
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </main>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          4. RIGHT PANE (40%): LIVE A4 PREVIEW
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <section
        className={`w-full md:w-[40%] lg:w-[40%] h-full bg-[#E8DFF0] flex flex-col relative shrink-0 overflow-hidden ${
          mobileTab === "preview" ? "flex" : "hidden md:flex"
        }`}
      >
        {/* Overflow Warning Banner */}
        {isOverflowing && (
          <div className="bg-[#FEFCE8] border-b border-[#CA8A04]/30 p-2.5 px-4 text-xs text-[#854D0E] flex items-center justify-between shrink-0 animate-in fade-in">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#CA8A04] shrink-0" />
              <span>
                <strong>Resume exceeds 1 page:</strong> Freshers &amp; &lt;5 years experience receive 2.3x more interviews with a 1-page format.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSpacing("compact")}
              className="px-2.5 py-1 rounded bg-[#CA8A04] text-white text-[11px] font-bold hover:bg-[#A16207] shrink-0 ml-2"
            >
              Fit 1 Page
            </button>
          </div>
        )}

        {/* Live Canvas Toolbar */}
        <div className="p-2.5 border-b border-[#E6E1EC] bg-[#FFFFFF]/80  flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-1 text-xs text-[#626262]">
            <span>Live A4 Preview</span>
            <span className="text-[#E6E1EC]">â€¢</span>
            <span className="text-[11px] font-mono">{Math.round(zoomScale * 100)}%</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoomScale((prev) => Math.max(0.5, prev - 0.1))}
              className="p-1 rounded text-[#626262] hover:bg-black/5"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomScale(0.85)}
              className="px-2 py-0.5 rounded text-[11px] font-semibold text-[#626262] hover:bg-black/5"
            >
              Fit
            </button>
            <button
              type="button"
              onClick={() => setZoomScale((prev) => Math.min(1.4, prev + 0.1))}
              className="p-1 rounded text-[#626262] hover:bg-black/5"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Live A4 Render Sheet with Click-to-Jump Interaction */}
        <div className="flex-1 overflow-auto p-4 flex flex-col items-center">
          <div
            id="hirevix-live-a4-preview-doc"
            data-resume-paper="true"
            onClick={(e) => {
              // Click any section in the preview -> jumps to its form
              const target = e.target as HTMLElement;
              const sectionHeader = target.closest("[data-section-id]");
              if (sectionHeader) {
                const sec = sectionHeader.getAttribute("data-section-id");
                if (sec) {
                  setActiveSection(sec);
                  if (window.innerWidth < 768) setMobileTab("edit");
                }
              }
            }}
            style={{
              transform: `scale(${zoomScale})`,
              transformOrigin: "top center",
              width: "794px",
            }}
            className="hirevix-paper-preserve bg-[#FFFFFF] shadow-[0_18px_42px_-12px_rgba(49, 71, 58,0.18)] rounded-lg border border-[#E6E1EC] transition-transform duration-100 ease-out cursor-pointer hover:ring-2 hover:ring-[#49376F]/40 select-text"
          >
            <ResumeTemplateRenderer
              data={debouncedData}
              templateId={templateId}
              themeId={themeId}
              font={font}
              spacing={spacing}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

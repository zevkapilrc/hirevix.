"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  X, Download, Eye, Sparkles, Sliders, Palette,
  Type, Move, FileText, Briefcase, GraduationCap,
  Code2, Plus, Trash2, CheckCircle2, ChevronRight,
  ZoomIn, ZoomOut, RefreshCw, Layers, Maximize2, Target, Wand2
} from "lucide-react";
import { useTemplateEngineStore } from "../store/useTemplateEngineStore";
import { ResumeTemplateRenderer, getFontFamilyCSS } from "./ResumeTemplateRenderer";
import { RESUME_TEMPLATES_REGISTRY } from "../registry/template-registry";
import { TEMPLATE_THEMES, RESUME_BUILDER_THEMES, TemplateFont, TemplateSpacing } from "../types/template-types";
import { AISummaryObjectiveModal } from "./AISummaryObjectiveModal";

export interface LiveResumeBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LiveResumeBuilderModal({ isOpen, onClose }: LiveResumeBuilderModalProps) {
  const [isAiStudioOpen, setIsAiStudioOpen] = useState(false);
  const [aiStudioType, setAiStudioType] = useState<"summary" | "objective">("summary");

  const {
    resumeData,
    templateId,
    themeId,
    font,
    spacing,
    updatePersonalInfo,
    updateSummary,
    updateExperience,
    updateEducation,
    updateSkills,
    updateProjects,
    setTemplateId,
    setThemeId,
    setFont,
    setSpacing,
  } = useTemplateEngineStore();

  const [activeTab, setActiveTab] = useState<"content" | "design" | "sections">("content");
  const [contentSection, setContentSection] = useState<"personal" | "summary" | "experience" | "education" | "skills" | "projects">("personal");
  const [zoom, setZoom] = useState(1);

  if (!isOpen) return null;

  const currentTemplate = RESUME_TEMPLATES_REGISTRY.find((t) => t.id === templateId) || RESUME_TEMPLATES_REGISTRY[0];

  // Real Print / PDF Trigger
  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-xs font-sans">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        className="w-full max-w-[1500px] h-[95vh] bg-[#FFFFFF] border border-[#E4E2DE] rounded-2xl shadow-[0_20px_50px_rgba(23,23,23,0.12)] flex flex-col overflow-hidden text-[#171717]"
      >
        {/* ── TOP NAV BAR ── */}
        <div className="h-14 bg-[#FFFFFF] border-b border-[#E4E2DE] px-4 sm:px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#F7F5F2] text-[#17143F] flex items-center justify-center font-bold text-xs">
              HV
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#171717] flex items-center gap-2">
                <span>{currentTemplate.name}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F0F9F5] text-[#16805C] border border-[#DFF3EA]">
                  ATS {currentTemplate.atsScore}% Pass Rate
                </span>
              </h2>
              <p className="text-[11px] text-[#5F5F5F] hidden sm:block">
                Interactive Multi-Template Design Engine • Real-Time Synchronization
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Template Switcher Dropdown */}
            <select
              value={templateId}
              onChange={(e) => setTemplateId(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-[#E4E2DE] bg-[#FFFFFF] text-xs font-medium text-[#171717] outline-none cursor-pointer"
            >
              {RESUME_TEMPLATES_REGISTRY.map((tmpl) => (
                <option key={tmpl.id} value={tmpl.id}>
                  {tmpl.name} ({tmpl.categoryLabel} · {tmpl.atsScore}% ATS)
                </option>
              ))}
            </select>

            {/* Fullscreen Workspace Button */}
            <Link
              href={`/resume/builder?template=${encodeURIComponent(templateId)}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4E2DE] text-xs font-semibold text-[#5F5F5F] hover:text-[#171717] hover:bg-[#F6F5F2] no-underline transition-colors"
            >
              <Maximize2 size={13} />
              <span>Full Screen</span>
            </Link>

            {/* Print / PDF Export Button */}
            <button
              onClick={handleExportPDF}
              className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#5F4A8B] hover:bg-[#28252D] border-none shadow-[0_1px_2px_rgba(23,23,23,0.04)] cursor-pointer flex items-center gap-1.5 transition-colors"
            >
              <Download size={13} />
              <span>Download PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#73706D] hover:text-[#171717] hover:bg-[#F6F5F2] border-none bg-transparent cursor-pointer"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* ── SPLIT-SCREEN WORKSPACE ── */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
          
          {/* ── LEFT EDITOR PANE (5 Cols) ── */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border-r border-[#E4E2DE] flex flex-col min-h-0">
            {/* Sub-Header Mode Tabs */}
            <div className="flex items-center border-b border-[#E4E2DE] px-4 gap-4 text-xs font-medium shrink-0 h-11 bg-[#FFFFFF]">
              <button
                onClick={() => setActiveTab("content")}
                className={`h-full border-b-2 font-semibold cursor-pointer border-transparent transition-colors ${
                  activeTab === "content" ? "border-[#5F4A8B] text-[#17143F]" : "text-[#5F5F5F] hover:text-[#171717]"
                }`}
              >
                Resume Content
              </button>
              <button
                onClick={() => setActiveTab("design")}
                className={`h-full border-b-2 font-semibold cursor-pointer border-transparent transition-colors ${
                  activeTab === "design" ? "border-[#5F4A8B] text-[#17143F]" : "text-[#5F5F5F] hover:text-[#171717]"
                }`}
              >
                Theme & Typography
              </button>
            </div>

            {/* Editor Content Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {activeTab === "content" && (
                <>
                  {/* Category Pill Switcher */}
                  <div className="flex flex-wrap gap-1.5 text-xs font-medium pb-2 border-b border-[#E4E2DE]">
                    {[
                      { id: "personal", label: "Contact Info" },
                      { id: "summary", label: "Summary" },
                      { id: "experience", label: "Experience" },
                      { id: "education", label: "Education" },
                      { id: "skills", label: "Skills" },
                      { id: "projects", label: "Projects" },
                    ].map((sec) => (
                      <button
                        key={sec.id}
                        onClick={() => setContentSection(sec.id as any)}
                        className={`px-2.5 py-1 rounded-md text-[11.5px] cursor-pointer transition-all ${
                          contentSection === sec.id
                            ? "bg-[#F7F5F2] text-[#17143F] font-bold border border-[#E7E3F5]"
                            : "bg-[#F6F5F2] text-[#5F5F5F] hover:text-[#171717]"
                        }`}
                      >
                        {sec.label}
                      </button>
                    ))}
                  </div>

                  {/* Section 1: Personal Info */}
                  {contentSection === "personal" && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-[#5F5F5F] block mb-1">Full Name</label>
                          <input
                            type="text"
                            value={resumeData.personalInfo.fullName}
                            onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg border border-[#D5D2CD] text-xs text-[#171717] outline-none focus:border-[#5F4A8B]"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-[#5F5F5F] block mb-1">Professional Title</label>
                          <input
                            type="text"
                            value={resumeData.personalInfo.professionalTitle}
                            onChange={(e) => updatePersonalInfo({ professionalTitle: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg border border-[#D5D2CD] text-xs text-[#171717] outline-none focus:border-[#5F4A8B]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-[#5F5F5F] block mb-1">Email</label>
                          <input
                            type="email"
                            value={resumeData.personalInfo.email}
                            onChange={(e) => updatePersonalInfo({ email: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg border border-[#D5D2CD] text-xs text-[#171717] outline-none focus:border-[#5F4A8B]"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-[#5F5F5F] block mb-1">Phone</label>
                          <input
                            type="text"
                            value={resumeData.personalInfo.phone}
                            onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg border border-[#D5D2CD] text-xs text-[#171717] outline-none focus:border-[#5F4A8B]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-[#5F5F5F] block mb-1">Location</label>
                          <input
                            type="text"
                            value={resumeData.personalInfo.location}
                            onChange={(e) => updatePersonalInfo({ location: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg border border-[#D5D2CD] text-xs text-[#171717] outline-none focus:border-[#5F4A8B]"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-[#5F5F5F] block mb-1">GitHub / Portfolio</label>
                          <input
                            type="text"
                            value={resumeData.personalInfo.github || ""}
                            onChange={(e) => updatePersonalInfo({ github: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg border border-[#D5D2CD] text-xs text-[#171717] outline-none focus:border-[#5F4A8B]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Section 2: Summary */}
                  {contentSection === "summary" && (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between flex-wrap gap-1.5">
                        <label className="text-[11px] font-semibold text-[#5F5F5F]">Executive Summary / Objective</label>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setAiStudioType("objective");
                              setIsAiStudioOpen(true);
                            }}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E3E8F8] text-[#3B5998] hover:bg-[#D5DFF6] text-[10px] font-bold border border-[#3B5998]/20 cursor-pointer"
                          >
                            <Target size={11} />
                            <span>🎯 Fresher</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAiStudioType("summary");
                              setIsAiStudioOpen(true);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#5F4A8B] text-white hover:bg-[#28252D] text-[10px] font-bold border-none cursor-pointer"
                          >
                            <Sparkles size={11} />
                            <span>✨ AI Studio</span>
                          </button>
                        </div>
                      </div>
                      <textarea
                        rows={6}
                        value={resumeData.summary}
                        onChange={(e) => updateSummary(e.target.value)}
                        className="w-full p-3 rounded-lg border border-[#D5D2CD] text-xs text-[#171717] leading-relaxed outline-none focus:border-[#5F4A8B]"
                        placeholder="Write a concise, metric-dense professional overview or generate one with AI Studio..."
                      />
                      <div className="text-right text-[10px] font-mono text-[#73706D]">
                        {resumeData.summary.length} chars · {resumeData.summary.trim() ? resumeData.summary.trim().split(/\s+/).length : 0} words
                      </div>
                    </div>
                  )}

                  {/* Section 3: Work Experience */}
                  {contentSection === "experience" && (
                    <div className="space-y-4">
                      {resumeData.experience.map((exp, idx) => (
                        <div key={exp.id || idx} className="p-3.5 rounded-xl border border-[#E4E2DE] bg-[#FFFFFF] space-y-2.5">
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={exp.position}
                              placeholder="Position"
                              onChange={(e) => {
                                const copy = [...resumeData.experience];
                                copy[idx].position = e.target.value;
                                updateExperience(copy);
                              }}
                              className="px-2.5 py-1.5 rounded border border-[#D5D2CD] text-xs bg-[#FFFFFF] font-bold"
                            />
                            <input
                              type="text"
                              value={exp.company}
                              placeholder="Company"
                              onChange={(e) => {
                                const copy = [...resumeData.experience];
                                copy[idx].company = e.target.value;
                                updateExperience(copy);
                              }}
                              className="px-2.5 py-1.5 rounded border border-[#D5D2CD] text-xs bg-[#FFFFFF]"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={exp.startDate}
                              placeholder="Start Date"
                              onChange={(e) => {
                                const copy = [...resumeData.experience];
                                copy[idx].startDate = e.target.value;
                                updateExperience(copy);
                              }}
                              className="px-2.5 py-1.5 rounded border border-[#D5D2CD] text-xs bg-[#FFFFFF]"
                            />
                            <input
                              type="text"
                              value={exp.endDate}
                              placeholder="End Date (or Present)"
                              onChange={(e) => {
                                const copy = [...resumeData.experience];
                                copy[idx].endDate = e.target.value;
                                updateExperience(copy);
                              }}
                              className="px-2.5 py-1.5 rounded border border-[#D5D2CD] text-xs bg-[#FFFFFF]"
                            />
                          </div>

                          {/* Bullet Points */}
                          <div className="space-y-1">
                            <span className="text-[10.5px] font-semibold text-[#5F5F5F]">Key Bullet Points</span>
                            {exp.achievements.map((ach, aIdx) => (
                              <textarea
                                key={aIdx}
                                rows={2}
                                value={typeof ach === "string" ? ach : ((ach as any)?.originalText || (ach as any)?.text || (ach as any)?.content || "")}
                                onChange={(e) => {
                                  const copy = [...resumeData.experience];
                                  copy[idx].achievements[aIdx] = e.target.value;
                                  updateExperience(copy);
                                }}
                                className="w-full p-2 rounded border border-[#D5D2CD] text-xs bg-[#FFFFFF] leading-relaxed"
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Section 4: Skills */}
                  {contentSection === "skills" && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-[11px] font-semibold text-[#5F5F5F] block mb-1">Languages (comma-separated)</label>
                        <input
                          type="text"
                          value={resumeData.skills.languages?.join(", ") || ""}
                          onChange={(e) => updateSkills({ languages: e.target.value.split(",").map((s) => s.trim()) })}
                          className="w-full px-3 py-1.5 rounded-lg border border-[#D5D2CD] text-xs bg-[#FFFFFF]"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-[#5F5F5F] block mb-1">Frameworks & Libraries</label>
                        <input
                          type="text"
                          value={resumeData.skills.frameworks?.join(", ") || ""}
                          onChange={(e) => updateSkills({ frameworks: e.target.value.split(",").map((s) => s.trim()) })}
                          className="w-full px-3 py-1.5 rounded-lg border border-[#D5D2CD] text-xs bg-[#FFFFFF]"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold text-[#5F5F5F] block mb-1">Cloud & Tools</label>
                        <input
                          type="text"
                          value={resumeData.skills.tools?.join(", ") || ""}
                          onChange={(e) => updateSkills({ tools: e.target.value.split(",").map((s) => s.trim()) })}
                          className="w-full px-3 py-1.5 rounded-lg border border-[#D5D2CD] text-xs bg-[#FFFFFF]"
                        />
                      </div>
                    </div>
                  )}

                  {/* Section 5: Education */}
                  {contentSection === "education" && (
                    <div className="space-y-3">
                      {resumeData.education.map((edu, idx) => (
                        <div key={edu.id || idx} className="p-3.5 rounded-xl border border-[#E4E2DE] bg-[#FFFFFF] space-y-2">
                          <input
                            type="text"
                            value={edu.institution}
                            placeholder="University"
                            onChange={(e) => {
                              const copy = [...resumeData.education];
                              copy[idx].institution = e.target.value;
                              updateEducation(copy);
                            }}
                            className="w-full px-2.5 py-1.5 rounded border border-[#D5D2CD] text-xs bg-[#FFFFFF] font-bold"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={edu.degree}
                              placeholder="Degree"
                              onChange={(e) => {
                                const copy = [...resumeData.education];
                                copy[idx].degree = e.target.value;
                                updateEducation(copy);
                              }}
                              className="px-2.5 py-1.5 rounded border border-[#D5D2CD] text-xs bg-[#FFFFFF]"
                            />
                            <input
                              type="text"
                              value={edu.grade || ""}
                              placeholder="GPA / Honors"
                              onChange={(e) => {
                                const copy = [...resumeData.education];
                                copy[idx].grade = e.target.value;
                                updateEducation(copy);
                              }}
                              className="px-2.5 py-1.5 rounded border border-[#D5D2CD] text-xs bg-[#FFFFFF]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* ── DESIGN TAB ── */}
              {activeTab === "design" && (
                <div className="space-y-6">
                  {/* Theme Palette */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#171717] block">Accent Color Theme (14 Curated Options)</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                      {RESUME_BUILDER_THEMES.map((thm) => (
                        <button
                          key={thm.id}
                          onClick={() => setThemeId(thm.id)}
                          className={`p-2.5 rounded-xl border text-left flex items-center gap-2 cursor-pointer transition-all ${
                            themeId === thm.id ? "border-[#5F4A8B] bg-[#F7F5F2] shadow-xs ring-1 ring-[#5F4A8B]" : "border-[#E4E2DE] bg-[#FFFFFF] hover:bg-[#F6F5F2]"
                          }`}
                        >
                          <span className="w-4 h-4 rounded-full shrink-0 border border-black/10" style={{ backgroundColor: thm.primary }} />
                          <span className="text-[11px] font-semibold text-[#171717] truncate">{thm.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Typography Font Selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#171717] block">Typography Font Family</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {(["Times New Roman", "Inter", "Plus Jakarta Sans", "Source Serif", "Merriweather", "Geist"] as TemplateFont[]).map((fnt) => (
                        <button
                          key={fnt}
                          onClick={() => setFont(fnt)}
                          className={`p-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                            font === fnt ? "border-[#5F4A8B] bg-[#F7F5F2] text-[#17143F] shadow-xs font-bold" : "border-[#E4E2DE] bg-[#FFFFFF] text-[#5F5F5F] hover:bg-[#F6F5F2]"
                          }`}
                        >
                          {fnt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Spacing Adjustment */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#171717] block">Content Spacing & Density</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["compact", "normal", "relaxed"] as TemplateSpacing[]).map((spc) => (
                        <button
                          key={spc}
                          onClick={() => setSpacing(spc)}
                          className={`py-2 rounded-lg border text-xs font-medium uppercase tracking-wider cursor-pointer ${
                            spacing === spc ? "bg-[#5F4A8B] text-white border-[#5F4A8B]" : "bg-[#FFFFFF] text-[#5F5F5F] border-[#E4E2DE]"
                          }`}
                        >
                          {spc}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── RIGHT LIVE A4 RESUME PREVIEW (7 Cols) ── */}
          <div className="lg:col-span-7 bg-[#F6F5F2] p-4 sm:p-8 flex flex-col items-center justify-start overflow-y-auto min-h-0 relative">
            
            {/* Canvas Zoom Toolbar */}
            <div className="sticky top-0 z-20 mb-4 px-3 py-1.5 rounded-full bg-[#FFFFFF]/90 backdrop-blur-xs border border-[#E4E2DE] shadow-xs flex items-center gap-3 text-xs">
              <button
                onClick={() => setZoom((z) => Math.max(0.7, z - 0.1))}
                className="p-1 text-[#5F5F5F] hover:text-[#171717] border-none bg-transparent cursor-pointer"
              >
                <ZoomOut size={14} />
              </button>
              <span className="font-mono text-[11px] font-semibold">{Math.round(zoom * 100)}%</span>
              <button
                onClick={() => setZoom((z) => Math.min(1.3, z + 0.1))}
                className="p-1 text-[#5F5F5F] hover:text-[#171717] border-none bg-transparent cursor-pointer"
              >
                <ZoomIn size={14} />
              </button>
            </div>

            {/* Live A4 Print Canvas */}
            <div
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: "top center",
                transition: "transform 0.15s ease",
              }}
              className="w-full flex justify-center pb-12"
            >
              <ResumeTemplateRenderer
                data={resumeData}
                templateId={templateId}
                themeId={themeId}
                font={font}
                spacing={spacing}
              />
            </div>

          </div>

        </div>
      </motion.div>

      {/* ── AI SUMMARY & OBJECTIVE STUDIO MODAL ── */}
      <AISummaryObjectiveModal
        isOpen={isAiStudioOpen}
        onClose={() => setIsAiStudioOpen(false)}
        initialType={aiStudioType}
        onApply={(text) => {
          updateSummary(text);
        }}
      />
    </div>
  );
}

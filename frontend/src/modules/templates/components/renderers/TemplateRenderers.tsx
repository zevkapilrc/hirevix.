"use client";

import React from "react";
import {
  ResumeData, TemplateTheme, TemplateFont, TemplateSpacing
} from "../../types/template-types";
import {
  ResumeHeader, ResumeSummary, ExperienceSection,
  EducationSection, SkillsSection, ProjectsSection,
  CertificationsSection
} from "../sections/SectionComponents";
import { getFontFamilyCSS, getSpacingConfig } from "../ResumeTemplateRenderer";

interface RendererProps {
  data: ResumeData;
  theme: TemplateTheme;
  font: TemplateFont;
  spacing: TemplateSpacing;
}

// ── 1. CLASSIC ATS TEMPLATE (Single Column, 100% ATS) ────────────
export function ClassicATSTemplate({ data, theme, font, spacing }: RendererProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  return (
    <div style={fontStyle} className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] ${spc.containerPadding}`}>
      <ResumeHeader info={data.personalInfo} theme={theme} variant="classic" spacing={spacing} />
      <ResumeSummary summary={data.summary} theme={theme} title="PROFESSIONAL SUMMARY" spacing={spacing} />
      <SkillsSection skills={data.skills} theme={theme} title="CORE COMPETENCIES & TECHNICAL SKILLS" variant="categorized" spacing={spacing} />
      <ExperienceSection experience={data.experience} theme={theme} title="PROFESSIONAL EXPERIENCE" variant="ats" spacing={spacing} />
      <ProjectsSection projects={data.projects} theme={theme} title="KEY PROJECTS & OPEN SOURCE" spacing={spacing} />
      <EducationSection education={data.education} theme={theme} title="EDUCATION & ACADEMIC CREDENTIALS" spacing={spacing} />
      <CertificationsSection certifications={data.certifications} theme={theme} title="CERTIFICATIONS & LICENSES" spacing={spacing} />
    </div>
  );
}

// ── 2. MINIMAL ATS TEMPLATE (Hyper-Dense, Zero Clutter) ───────────
export function MinimalATSTemplate({ data, theme, font, spacing }: RendererProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  return (
    <div style={fontStyle} className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] ${spc.containerPadding}`}>
      <header className="border-b border-[#171717] pb-2 mb-3">
        <h1 className="text-xl font-bold uppercase tracking-tight text-[#171717]">{data.personalInfo.fullName}</h1>
        <div className="text-[10.5px] font-mono text-[#5F5F5F] flex flex-wrap gap-2 pt-0.5">
          <span>{data.personalInfo.location}</span> • 
          <span>{data.personalInfo.email}</span> • 
          <span>{data.personalInfo.phone}</span>
          {data.personalInfo.linkedin && <span> • {data.personalInfo.linkedin}</span>}
          {data.personalInfo.github && <span> • {data.personalInfo.github}</span>}
        </div>
      </header>

      <ResumeSummary summary={data.summary} theme={theme} title="SUMMARY" spacing={spacing} />
      <ExperienceSection experience={data.experience} theme={theme} title="EXPERIENCE" variant="ats" spacing={spacing} />
      <SkillsSection skills={data.skills} theme={theme} title="TECHNICAL SKILLS" variant="categorized" spacing={spacing} />
      <ProjectsSection projects={data.projects} theme={theme} title="PROJECTS" spacing={spacing} />
      <EducationSection education={data.education} theme={theme} title="EDUCATION" spacing={spacing} />
      <CertificationsSection certifications={data.certifications} theme={theme} title="CERTIFICATIONS" spacing={spacing} />
    </div>
  );
}

// ── 3. CORPORATE ATS TEMPLATE (Traditional Institutional) ────────
export function CorporateATSTemplate({ data, theme, font, spacing }: RendererProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  return (
    <div style={fontStyle} className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] ${spc.containerPadding}`}>
      <div className="text-center pb-3 border-b-2 border-[#0B1D33] mb-4">
        <h1 className="text-2xl font-bold tracking-wide uppercase text-[#171717]">{data.personalInfo.fullName}</h1>
        <div className="text-xs font-semibold text-[#0B1D33] uppercase tracking-wider mt-0.5">
          {data.personalInfo.professionalTitle}
        </div>
        <div className="text-[11px] text-[#5F5F5F] mt-1 flex justify-center gap-2">
          <span>{data.personalInfo.email}</span> | <span>{data.personalInfo.phone}</span> | <span>{data.personalInfo.location}</span>
        </div>
      </div>

      <ResumeSummary summary={data.summary} theme={theme} title="EXECUTIVE PROFILE" spacing={spacing} />
      <ExperienceSection experience={data.experience} theme={theme} title="PROFESSIONAL EXPERIENCE" variant="executive" spacing={spacing} />
      <EducationSection education={data.education} theme={theme} title="ACADEMIC BACKGROUND" spacing={spacing} />
      <SkillsSection skills={data.skills} theme={theme} title="AREAS OF EXPERTISE" variant="categorized" spacing={spacing} />
      <CertificationsSection certifications={data.certifications} theme={theme} title="HONORS & CERTIFICATIONS" spacing={spacing} />
    </div>
  );
}

// ── 4. MODERN PRO TEMPLATE (Clean 2-Column Balance) ──────────────
export function ModernProTemplate({ data, theme, font, spacing }: RendererProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  return (
    <div style={fontStyle} className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] ${spc.containerPadding}`}>
      <div className="flex items-start justify-between border-b-2 pb-3 mb-4" style={{ borderColor: theme.primary }}>
        <div>
          <h1 className="text-2xl font-black tracking-tight" style={{ color: theme.dark }}>{data.personalInfo.fullName}</h1>
          <p className="text-xs font-bold uppercase tracking-wider mt-0.5" style={{ color: theme.primary }}>
            {data.personalInfo.professionalTitle}
          </p>
        </div>
        <div className="text-right text-[10.5px] font-mono text-[#5F5F5F] space-y-0.5">
          <div>{data.personalInfo.email}</div>
          <div>{data.personalInfo.phone} • {data.personalInfo.location}</div>
          {data.personalInfo.linkedin && <div className="text-[#171717]">{data.personalInfo.linkedin}</div>}
        </div>
      </div>

      <ResumeSummary summary={data.summary} theme={theme} title="PROFESSIONAL SUMMARY" variant="quote" spacing={spacing} />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <ExperienceSection experience={data.experience} theme={theme} title="EXPERIENCE" variant="modern" spacing={spacing} />
          <ProjectsSection projects={data.projects} theme={theme} title="FEATURED PROJECTS" spacing={spacing} />
        </div>

        <div className="space-y-4 border-l border-[#E4E2DE] pl-4">
          <SkillsSection skills={data.skills} theme={theme} title="SKILLS" variant="pills" spacing={spacing} />
          <EducationSection education={data.education} theme={theme} title="EDUCATION" spacing={spacing} />
          <CertificationsSection certifications={data.certifications} theme={theme} title="CERTIFICATIONS" spacing={spacing} />
        </div>
      </div>
    </div>
  );
}

// ── 5. NOVA ASYMMETRIC TEMPLATE (Left Sidebar Architecture) ─────
export function NovaGridTemplate({ data, theme, font, spacing }: RendererProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const hasSkills = data.skills && Object.values(data.skills).some((arr) => Array.isArray(arr) && arr.some((s) => s && s.trim()));
  const hasEdu = data.education && data.education.some((e) => (e.institution && e.institution.trim()) || (e.degree && e.degree.trim()));
  const hasCerts = data.certifications && data.certifications.some((c) => (c.name && c.name.trim()) || (c.issuer && c.issuer.trim()));

  return (
    <div style={fontStyle} className="w-full max-w-[800px] mx-auto bg-white text-[#171717] grid grid-cols-1 md:grid-cols-12 min-h-[900px] border border-[#E4E2DE]">
      {/* Left Sidebar */}
      <aside className="md:col-span-4 p-5 bg-[#F6F5F2] border-r border-[#E4E2DE] space-y-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#171717]">{data.personalInfo.fullName}</h1>
          {data.personalInfo.professionalTitle && (
            <p className="text-xs font-semibold mt-1" style={{ color: theme.primary }}>{data.personalInfo.professionalTitle}</p>
          )}
        </div>

        <div className="space-y-1.5 text-xs text-[#5F5F5F] font-mono border-t border-[#E4E2DE] pt-3">
          {data.personalInfo.email && <div>{data.personalInfo.email}</div>}
          {data.personalInfo.phone && <div>{data.personalInfo.phone}</div>}
          {data.personalInfo.location && <div>{data.personalInfo.location}</div>}
          {data.personalInfo.linkedin && <div className="text-[10px] text-[#171717] truncate">{data.personalInfo.linkedin}</div>}
          {data.personalInfo.github && <div className="text-[10px] text-[#171717] truncate">{data.personalInfo.github}</div>}
        </div>

        {hasSkills && (
          <div className="border-t border-[#E4E2DE] pt-3">
            <SkillsSection skills={data.skills} theme={theme} title="SKILLS" variant="pills" spacing={spacing} />
          </div>
        )}

        {hasEdu && (
          <div className="border-t border-[#E4E2DE] pt-3">
            <EducationSection education={data.education} theme={theme} title="EDUCATION" spacing={spacing} />
          </div>
        )}

        {hasCerts && (
          <div className="border-t border-[#E4E2DE] pt-3">
            <CertificationsSection certifications={data.certifications} theme={theme} title="CERTIFICATES" spacing={spacing} />
          </div>
        )}
      </aside>

      {/* Main Column */}
      <main className="md:col-span-8 p-6 space-y-4">
        <ResumeSummary summary={data.summary} theme={theme} title="EXECUTIVE SUMMARY" spacing={spacing} />
        <ExperienceSection experience={data.experience} theme={theme} title="WORK EXPERIENCE" variant="modern" spacing={spacing} />
        <ProjectsSection projects={data.projects} theme={theme} title="KEY PROJECTS" spacing={spacing} />
      </main>
    </div>
  );
}

// ── 6. EXECUTIVE GOLD TEMPLATE (Leadership & Governance) ──────────
export function ExecutiveGoldTemplate({ data, theme, font, spacing }: RendererProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  return (
    <div style={fontStyle} className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] ${spc.containerPadding}`}>
      <div className="border-b-2 border-[#171717] pb-3 mb-4 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-[#171717]">{data.personalInfo.fullName}</h1>
          {data.personalInfo.professionalTitle && (
            <p className="text-xs font-bold uppercase tracking-widest text-[#B7791F] mt-0.5">{data.personalInfo.professionalTitle}</p>
          )}
        </div>
        <div className="text-right text-[11px] text-[#5F5F5F] font-mono">
          <div>{data.personalInfo.location} • {data.personalInfo.phone}</div>
          <div>{data.personalInfo.email}</div>
        </div>
      </div>

      {data.summary && data.summary.trim() && (
        <div className="p-3 bg-[#FFFAED] border border-[#F7E8BE] rounded mb-4 text-xs text-[#171717] leading-relaxed">
          <strong className="text-[#8A5A12] uppercase font-mono block text-[10px] mb-1">Executive Mandate & Vision:</strong>
          {data.summary}
        </div>
      )}

      <ExperienceSection experience={data.experience} theme={theme} title="EXECUTIVE LEADERSHIP & OPERATIONAL RECORD" variant="executive" spacing={spacing} />
      <ProjectsSection projects={data.projects} theme={theme} title="STRATEGIC INITIATIVES & DIGITAL TRANSFORMATIONS" spacing={spacing} />
      <EducationSection education={data.education} theme={theme} title="EXECUTIVE EDUCATION & DEGREES" spacing={spacing} />
      <SkillsSection skills={data.skills} theme={theme} title="BOARD-LEVEL GOVERNANCE & CORE COMPETENCIES" variant="categorized" spacing={spacing} />
    </div>
  );
}

// ── 7. TECH STACK TEMPLATE (Developer & GitHub Focused) ──────────
export function TechStackTemplate({ data, theme, font, spacing }: RendererProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const hasSkills = data.skills && Object.values(data.skills).some((arr) => Array.isArray(arr) && arr.some((s) => s && s.trim()));

  return (
    <div style={fontStyle} className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] ${spc.containerPadding} text-xs`}>
      <header className="border-b-2 border-[#171717] pb-3 mb-4 flex justify-between items-start">
        <div>
          <h1 className="text-xl font-bold text-[#171717] uppercase tracking-wide">{data.personalInfo.fullName}</h1>
          {data.personalInfo.professionalTitle && (
            <div className="inline-block text-[10px] font-bold px-2 py-0.5 rounded mt-1 bg-[#171717] text-white">
              {data.personalInfo.professionalTitle}
            </div>
          )}
        </div>
        <div className="text-right text-[10.5px] text-[#5F5F5F] space-y-0.5 font-mono">
          <div>{data.personalInfo.email} • {data.personalInfo.phone}</div>
          <div>{data.personalInfo.location}</div>
          {data.personalInfo.github && <div className="font-bold text-[#17143F]">gh: {data.personalInfo.github}</div>}
        </div>
      </header>

      {data.summary && data.summary.trim() && (
        <div className="mb-4">
          <div className="font-bold text-[#171717] uppercase text-[11px] mb-1"># Profile Overview</div>
          <p className="text-[11px] leading-relaxed text-[#242424]">{data.summary}</p>
        </div>
      )}

      {hasSkills && (
        <div className="p-3 bg-[#F6F5F2] border border-[#E4E2DE] rounded mb-4 space-y-1">
          <div className="font-bold text-[10px] text-[#17143F] uppercase"># Stack Matrix</div>
          <div className="text-[10.5px]">
            {data.skills.languages && data.skills.languages.filter(Boolean).length > 0 && (
              <div><strong className="text-[#171717]">Languages:</strong> {data.skills.languages.filter(Boolean).join(", ")}</div>
            )}
            {data.skills.frameworks && data.skills.frameworks.filter(Boolean).length > 0 && (
              <div><strong className="text-[#171717]">Frameworks:</strong> {data.skills.frameworks.filter(Boolean).join(", ")}</div>
            )}
            {data.skills.technical && data.skills.technical.filter(Boolean).length > 0 && (
              <div><strong className="text-[#171717]">Architecture:</strong> {data.skills.technical.filter(Boolean).join(", ")}</div>
            )}
            {data.skills.tools && data.skills.tools.filter(Boolean).length > 0 && (
              <div><strong className="text-[#171717]">Cloud & Tools:</strong> {data.skills.tools.filter(Boolean).join(", ")}</div>
            )}
          </div>
        </div>
      )}

      <ExperienceSection experience={data.experience} theme={theme} title="# WORK HISTORY" variant="tech" spacing={spacing} />
      <ProjectsSection projects={data.projects} theme={theme} title="# OPEN SOURCE & SYSTEMS PROJECTS" spacing={spacing} />
      <EducationSection education={data.education} theme={theme} title="# EDUCATION" spacing={spacing} />
    </div>
  );
}

// ── 8. AI SPECIALIST TEMPLATE (ML Models & Vector RAG) ────────────
export function AISpecialistTemplate({ data, theme, font, spacing }: RendererProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  return (
    <div style={fontStyle} className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] ${spc.containerPadding}`}>
      <div className="border-b-2 border-[#6352B8] pb-3 mb-4 flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-black text-[#171717]">{data.personalInfo.fullName}</h1>
          {data.personalInfo.professionalTitle && (
            <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-[#EEEAFB] text-[#493A96] mt-1 inline-block">
              {data.personalInfo.professionalTitle}
            </span>
          )}
        </div>
        <div className="text-right text-[11px] font-mono text-[#5F5F5F] space-y-0.5">
          <div>{data.personalInfo.email} • {data.personalInfo.location}</div>
          {data.personalInfo.github && <div className="text-[#6352B8]">HuggingFace/GitHub: {data.personalInfo.github}</div>}
        </div>
      </div>

      {data.summary && data.summary.trim() && (
        <div className="p-3 bg-[#F8F7FD] border border-[#DDD8F2] rounded mb-4 text-xs text-[#242424]">
          <strong className="text-[#6352B8] block text-[10px] uppercase font-mono mb-0.5">Research & Architecture Focus:</strong>
          {data.summary}
        </div>
      )}

      <SkillsSection skills={data.skills} theme={theme} title="MODEL STACKS & DATA PIPELINES" variant="categorized" spacing={spacing} />
      <ExperienceSection experience={data.experience} theme={theme} title="AI & ENGINEERING EXPERIENCE" variant="modern" spacing={spacing} />
      <ProjectsSection projects={data.projects} theme={theme} title="PRODUCTION ML PROJECTS & BENCHMARKS" spacing={spacing} />
      <EducationSection education={data.education} theme={theme} title="ACADEMIC RESEARCH & DEGREES" spacing={spacing} />
    </div>
  );
}

// ── 9. CREATIVE PORTFOLIO TEMPLATE (Visual Identity) ─────────────
export function CreativePortfolioTemplate({ data, theme, font, spacing }: RendererProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  return (
    <div style={{ ...fontStyle, borderColor: theme.primary }} className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] ${spc.containerPadding} border-t-4`}>
      <header className="mb-4 pb-3 border-b border-[#E4E2DE]">
        <h1 className="text-3xl font-black tracking-tight" style={{ color: theme.dark }}>{data.personalInfo.fullName}</h1>
        {data.personalInfo.professionalTitle && (
          <p className="text-xs font-semibold uppercase tracking-widest text-[#73706D] mt-0.5">{data.personalInfo.professionalTitle}</p>
        )}
        
        <div className="flex flex-wrap gap-3 text-xs text-[#5F5F5F] font-mono pt-2">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>• {data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>• {data.personalInfo.location}</span>}
          {data.personalInfo.portfolio && <span className="font-bold underline" style={{ color: theme.primary }}>• portfolio: {data.personalInfo.portfolio}</span>}
        </div>
      </header>

      <ResumeSummary summary={data.summary} theme={theme} title="DESIGN & PRODUCT PHILOSOPHY" spacing={spacing} />
      <ExperienceSection experience={data.experience} theme={theme} title="EXPERIENCE" variant="modern" spacing={spacing} />
      <ProjectsSection projects={data.projects} theme={theme} title="DESIGN SYSTEMS & PORTFOLIO SHOWCASE" spacing={spacing} />
      <SkillsSection skills={data.skills} theme={theme} title="TECHNICAL & DESIGN TOOLS" variant="pills" spacing={spacing} />
      <EducationSection education={data.education} theme={theme} title="EDUCATION" spacing={spacing} />
    </div>
  );
}

// ── 10. STARTUP VANGUARD TEMPLATE (High Growth & ARR) ─────────────
export function StartupVanguardTemplate({ data, theme, font, spacing }: RendererProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  return (
    <div style={fontStyle} className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] ${spc.containerPadding}`}>
      <header className="flex justify-between items-end border-b pb-3 mb-4" style={{ borderColor: theme.primary }}>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#171717]">{data.personalInfo.fullName}</h1>
          {data.personalInfo.professionalTitle && (
            <p className="text-xs font-semibold text-[#17143F] uppercase tracking-wide mt-0.5">{data.personalInfo.professionalTitle}</p>
          )}
        </div>
        <div className="text-right text-[11px] font-mono text-[#5F5F5F]">
          <div>{data.personalInfo.email} • {data.personalInfo.phone}</div>
          <div>{data.personalInfo.location}</div>
        </div>
      </header>

      {data.summary && data.summary.trim() && (
        <div className="mb-4 p-2.5 bg-[#EEE9E0] border border-[#E7E3F5] rounded text-xs leading-relaxed text-[#171717]">
          <strong className="text-[#17143F] block text-[10px] font-mono uppercase mb-0.5">0-to-1 Execution & Growth Impact:</strong>
          {data.summary}
        </div>
      )}

      <ExperienceSection experience={data.experience} theme={theme} title="PRODUCT & ENGINEERING RECORD" variant="modern" spacing={spacing} />
      <ProjectsSection projects={data.projects} theme={theme} title="SCALED APPLICATIONS & SAAS PRODUCTS" spacing={spacing} />
      <SkillsSection skills={data.skills} theme={theme} title="GROWTH & TECH STACK" variant="pills" spacing={spacing} />
      <EducationSection education={data.education} theme={theme} title="EDUCATION" spacing={spacing} />
    </div>
  );
}

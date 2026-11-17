"use client";

import React from "react";
import {
  Mail, Phone, MapPin, Globe,
  Briefcase, GraduationCap, Code2, Award, ShieldCheck,
  ExternalLink, Calendar, CheckCircle2, ChevronRight
} from "lucide-react";
import {
  PersonalInfo, WorkExperience, Education,
  SkillCategoryMap, ProjectItem, CertificationItem,
  AchievementItem, TemplateTheme, TemplateFont, TemplateSpacing
} from "../../types/template-types";

// ── SPACING & DENSITY UTILITY ────────────────────────────────────
export function getSectionSpacingClasses(spacing: TemplateSpacing = "normal") {
  if (spacing === "compact") {
    return {
      sectionMargin: "mb-2.5",
      headerMargin: "pb-0.5 mb-1.5",
      listSpace: "space-y-1.5",
      itemSpace: "space-y-1",
      bulletSpace: "space-y-0.5 text-[11px] leading-snug",
      bodyText: "text-[11px] leading-snug",
      headerPadding: "pb-2 mb-2.5",
    };
  }
  if (spacing === "relaxed") {
    return {
      sectionMargin: "mb-6",
      headerMargin: "pb-1 mb-3.5",
      listSpace: "space-y-4",
      itemSpace: "space-y-3",
      bulletSpace: "space-y-1.5 text-[13px] leading-relaxed",
      bodyText: "text-[13px] leading-relaxed",
      headerPadding: "pb-4 mb-5",
    };
  }
  // normal default
  return {
    sectionMargin: "mb-4",
    headerMargin: "pb-0.5 mb-2.5",
    listSpace: "space-y-3",
    itemSpace: "space-y-2",
    bulletSpace: "space-y-1 text-xs leading-normal",
    bodyText: "text-xs leading-normal",
    headerPadding: "pb-3 mb-4",
  };
}

// ── 1. HEADER COMPONENT ──────────────────────────────────────────
export interface ResumeHeaderProps {
  info: PersonalInfo;
  theme: TemplateTheme;
  variant?: "classic" | "modern" | "executive" | "sidebar" | "tech";
  showPhoto?: boolean;
  spacing?: TemplateSpacing;
}

export function ResumeHeader({ info, theme, variant = "classic", showPhoto = false, spacing = "normal" }: ResumeHeaderProps) {
  const hasLinks = info.linkedin || info.github || info.portfolio;
  const spc = getSectionSpacingClasses(spacing);

  if (variant === "executive") {
    return (
      <header className={`border-b-2 ${spc.headerPadding}`} style={{ borderColor: theme.primary }}>
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold tracking-tight uppercase" style={{ color: theme.dark }}>
              {info.fullName || "Your Full Name"}
            </h1>
            <p className="text-sm font-semibold tracking-wide uppercase mt-0.5" style={{ color: theme.primary }}>
              {info.professionalTitle || "Executive Professional Title"}
            </p>
          </div>
          <div className="text-right text-[11px] text-[#5F5F5F] space-y-0.5">
            <div className="font-medium text-[#171717]">{info.location}</div>
            <div>{info.phone} • {info.email}</div>
          </div>
        </div>

        {hasLinks && (
          <div className="flex flex-wrap items-center gap-3 pt-2 text-[10.5px] text-[#5F5F5F] font-mono">
            {info.linkedin && <span>{info.linkedin}</span>}
            {info.github && <span>• {info.github}</span>}
            {info.portfolio && <span>• {info.portfolio}</span>}
          </div>
        )}
      </header>
    );
  }

  if (variant === "modern") {
    return (
      <header className={`border-b border-[#E4E2DE] ${spc.headerPadding}`}>
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black tracking-tight" style={{ color: theme.primary }}>
              {info.fullName || "Your Full Name"}
            </h1>
            <p className="text-sm font-medium text-[#5F5F5F] mt-0.5">
              {info.professionalTitle || "Professional Title"}
            </p>
          </div>

          <div className="text-right text-[11px] text-[#5F5F5F] space-y-0.5 font-mono">
            <div>{info.email}</div>
            <div>{info.phone} • {info.location}</div>
          </div>
        </div>

        {hasLinks && (
          <div className="flex flex-wrap items-center gap-3 pt-2 text-[10px] text-[#73706D] font-mono">
            {info.linkedin && <span className="underline">{info.linkedin}</span>}
            {info.github && <span>• {info.github}</span>}
            {info.portfolio && <span>• {info.portfolio}</span>}
          </div>
        )}
      </header>
    );
  }

  if (variant === "tech") {
    return (
      <header className={`border-b-2 border-[#171717] ${spc.headerPadding}`}>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-mono font-bold text-[#171717] uppercase tracking-wide">
              {info.fullName || "Your Full Name"}
            </h1>
            <div className="inline-block text-[11px] font-mono font-bold px-2 py-0.5 rounded mt-1 text-white" style={{ backgroundColor: theme.primary }}>
              {info.professionalTitle || "Software Engineer"}
            </div>
          </div>

          <div className="text-right text-[10.5px] font-mono text-[#5F5F5F] space-y-0.5">
            <div>{info.email} • {info.phone}</div>
            <div>{info.location}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 text-[10px] font-mono text-[#171717]">
          {info.github && <span className="font-semibold">GitHub: {info.github}</span>}
          {info.linkedin && <span>• LinkedIn: {info.linkedin}</span>}
          {info.portfolio && <span>• Web: {info.portfolio}</span>}
        </div>
      </header>
    );
  }

  // Classic Single Column ATS Default
  return (
    <header className={`text-center border-b border-[#E4E2DE] ${spc.headerPadding}`}>
      <h1 className="text-2xl font-bold tracking-tight text-[#171717] uppercase">
        {info.fullName || "Your Full Name"}
      </h1>
      <p className="text-xs font-semibold text-[#5F5F5F] uppercase tracking-wider mt-0.5" style={{ color: theme.primary }}>
        {info.professionalTitle || "Professional Title"}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-[11px] text-[#5F5F5F]">
        {info.location && <span>{info.location}</span>}
        {info.phone && <span>• {info.phone}</span>}
        {info.email && <span>• {info.email}</span>}
        {info.linkedin && <span>• {info.linkedin}</span>}
        {info.github && <span>• {info.github}</span>}
        {info.portfolio && <span>• {info.portfolio}</span>}
      </div>
    </header>
  );
}

// ── 2. SUMMARY COMPONENT ──────────────────────────────────────────
export interface ResumeSummaryProps {
  summary: string;
  theme: TemplateTheme;
  title?: string;
  variant?: "standard" | "quote" | "boxed";
  spacing?: TemplateSpacing;
}

export function ResumeSummary({ summary, theme, title = "PROFESSIONAL SUMMARY", variant = "standard", spacing = "normal" }: ResumeSummaryProps) {
  if (!summary || !summary.trim()) return null;
  const spc = getSectionSpacingClasses(spacing);

  if (variant === "quote") {
    return (
      <section className={spc.sectionMargin}>
        <h2 className={`text-xs font-bold uppercase tracking-wider ${spc.headerMargin}`} style={{ color: theme.primary }}>
          {title}
        </h2>
        <div className={`p-2.5 rounded border-l-2 bg-[#F6F5F2] ${spc.bodyText} text-[#242424]`} style={{ borderColor: theme.primary }}>
          {summary}
        </div>
      </section>
    );
  }

  return (
    <section className={spc.sectionMargin}>
      <h2 className={`text-xs font-bold uppercase tracking-wider border-b border-[#E4E2DE] ${spc.headerMargin}`} style={{ color: theme.primary }}>
        {title}
      </h2>
      <p className={`${spc.bodyText} text-[#242424]`}>
        {summary}
      </p>
    </section>
  );
}

// ── 3. EXPERIENCE SECTION ────────────────────────────────────────
export interface ExperienceSectionProps {
  experience: WorkExperience[];
  theme: TemplateTheme;
  title?: string;
  variant?: "ats" | "modern" | "executive" | "tech";
  spacing?: TemplateSpacing;
}

export function ExperienceSection({ experience, theme, title = "WORK EXPERIENCE", variant = "ats", spacing = "normal" }: ExperienceSectionProps) {
  const validExperience = (experience || []).filter((exp) => {
    const hasCompany = Boolean(exp.company && exp.company.trim());
    const hasPosition = Boolean(exp.position && exp.position.trim());
    const hasDesc = Boolean(exp.description && exp.description.trim());
    const hasAchievements = Boolean(
      exp.achievements &&
      exp.achievements.some((a) => {
        if (typeof a === "string") return a.trim().length > 0;
        return Boolean((a as any)?.text || (a as any)?.content || (a as any)?.originalText);
      })
    );
    return hasCompany || hasPosition || hasDesc || hasAchievements;
  });

  if (validExperience.length === 0) return null;
  const spc = getSectionSpacingClasses(spacing);

  return (
    <section className={spc.sectionMargin}>
      <h2 className={`text-xs font-bold uppercase tracking-wider border-b border-[#E4E2DE] ${spc.headerMargin}`} style={{ color: theme.primary }}>
        {title}
      </h2>

      <div className={spc.listSpace}>
        {validExperience.map((exp) => (
          <div key={exp.id || exp.company} className="page-break-inside-avoid">
            {/* Header Line */}
            <div className="flex items-baseline justify-between">
              <div className="font-bold text-xs text-[#171717]">
                {exp.position} {exp.company && <span className="font-medium text-[#5F5F5F]">| {exp.company}</span>}
              </div>
              {(exp.startDate || exp.endDate || exp.location) && (
                <div className="text-[11px] font-mono text-[#5F5F5F] shrink-0">
                  {exp.startDate || exp.endDate ? `${exp.startDate || ""} - ${exp.current ? "Present" : (exp.endDate || "")}` : ""}
                  {exp.location && <span className="ml-1.5">({exp.location})</span>}
                </div>
              )}
            </div>

            {/* Optional Overview */}
            {exp.description && exp.description.trim() && (
              <p className={`text-[11px] text-[#5F5F5F] italic mt-0.5 mb-1 ${spc.bodyText}`}>
                {exp.description}
              </p>
            )}

            {/* Bulleted Achievements */}
            {exp.achievements && exp.achievements.length > 0 && (
              <ul className={`list-disc list-outside ml-4 mt-1 ${spc.bulletSpace} text-[#242424]`}>
                {exp.achievements
                  .filter((item) => {
                    if (typeof item === "string") return item.trim().length > 0;
                    return Boolean((item as any)?.originalText || (item as any)?.text || (item as any)?.content);
                  })
                  .map((item, idx) => (
                    <li key={idx} className="pl-0.5">
                      {typeof item === "string" ? item : (item as any)?.originalText || (item as any)?.text || (item as any)?.content || JSON.stringify(item)}
                    </li>
                  ))}
              </ul>
            )}

            {/* Technology Tags (Tech Variant) */}
            {variant === "tech" && exp.technologies && exp.technologies.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-1 text-[10px] font-mono text-[#5F5F5F]">
                <span className="font-semibold text-[#171717]">Stack:</span>
                {exp.technologies.filter(Boolean).join(" • ")}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ── 4. EDUCATION SECTION ─────────────────────────────────────────
export interface EducationSectionProps {
  education: Education[];
  theme: TemplateTheme;
  title?: string;
  spacing?: TemplateSpacing;
}

export function EducationSection({ education, theme, title = "EDUCATION", spacing = "normal" }: EducationSectionProps) {
  const validEducation = (education || []).filter((edu) => {
    const hasInst = Boolean(edu.institution && edu.institution.trim());
    const hasDegree = Boolean(edu.degree && edu.degree.trim());
    const hasField = Boolean(edu.field && edu.field.trim());
    return hasInst || hasDegree || hasField;
  });

  if (validEducation.length === 0) return null;
  const spc = getSectionSpacingClasses(spacing);

  return (
    <section className={spc.sectionMargin}>
      <h2 className={`text-xs font-bold uppercase tracking-wider border-b border-[#E4E2DE] ${spc.headerMargin}`} style={{ color: theme.primary }}>
        {title}
      </h2>

      <div className={spc.listSpace}>
        {validEducation.map((edu) => (
          <div key={edu.id || edu.institution} className="page-break-inside-avoid">
            <div className="flex items-baseline justify-between text-xs">
              <div className="font-bold text-[#171717]">
                {edu.institution || edu.degree || "Academic Degree"}
                {edu.location && <span className="font-normal text-[#5F5F5F]"> - {edu.location}</span>}
              </div>
              {(edu.startDate || edu.endDate) && (
                <div className="text-[11px] font-mono text-[#5F5F5F]">
                  {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ""}
                </div>
              )}
            </div>

            {(edu.degree || edu.field || edu.grade) && (
              <div className={`text-xs text-[#242424] mt-0.5 flex items-center justify-between ${spc.bodyText}`}>
                <span>{edu.degree}{edu.field ? `, ${edu.field}` : ""}</span>
                {edu.grade && <span className="font-mono text-[11px] font-medium text-[#17143F]">{edu.grade}</span>}
              </div>
            )}

            {edu.honors && edu.honors.length > 0 && (
              <div className="text-[10.5px] text-[#5F5F5F] mt-0.5">
                Honors: {edu.honors.filter(Boolean).join(", ")}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ── 5. SKILLS SECTION ────────────────────────────────────────────
export interface SkillsSectionProps {
  skills: SkillCategoryMap;
  theme: TemplateTheme;
  title?: string;
  variant?: "categorized" | "pills" | "compact";
  spacing?: TemplateSpacing;
}

export function SkillsSection({ skills, theme, title = "TECHNICAL SKILLS", variant = "categorized", spacing = "normal" }: SkillsSectionProps) {
  if (!skills) return null;

  const validLanguages = (skills.languages || []).filter((s) => typeof s === "string" && s.trim().length > 0);
  const validFrameworks = (skills.frameworks || []).filter((s) => typeof s === "string" && s.trim().length > 0);
  const validTechnical = (skills.technical || []).filter((s) => typeof s === "string" && s.trim().length > 0);
  const validTools = (skills.tools || []).filter((s) => typeof s === "string" && s.trim().length > 0);

  const hasAnySkill =
    validLanguages.length > 0 ||
    validFrameworks.length > 0 ||
    validTechnical.length > 0 ||
    validTools.length > 0;

  if (!hasAnySkill) return null;
  const spc = getSectionSpacingClasses(spacing);

  if (variant === "pills") {
    const allSkills = [
      ...validTechnical,
      ...validFrameworks,
      ...validTools,
      ...validLanguages,
    ];

    return (
      <section className={spc.sectionMargin}>
        <h2 className={`text-xs font-bold uppercase tracking-wider border-b border-[#E4E2DE] ${spc.headerMargin}`} style={{ color: theme.primary }}>
          {title}
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {allSkills.map((sk, idx) => (
            <span key={idx} className="text-[10.5px] font-medium px-2 py-0.5 rounded border border-[#E4E2DE] bg-[#F6F5F2] text-[#171717]">
              {sk}
            </span>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={spc.sectionMargin}>
      <h2 className={`text-xs font-bold uppercase tracking-wider border-b border-[#E4E2DE] ${spc.headerMargin}`} style={{ color: theme.primary }}>
        {title}
      </h2>

      <div className={`${spc.itemSpace} text-xs text-[#242424]`}>
        {validLanguages.length > 0 && (
          <div>
            <strong className="font-semibold text-[#171717]">Languages: </strong>
            <span>{validLanguages.join(", ")}</span>
          </div>
        )}
        {validFrameworks.length > 0 && (
          <div>
            <strong className="font-semibold text-[#171717]">Frameworks & Libraries: </strong>
            <span>{validFrameworks.join(", ")}</span>
          </div>
        )}
        {validTechnical.length > 0 && (
          <div>
            <strong className="font-semibold text-[#171717]">Core Systems & Architecture: </strong>
            <span>{validTechnical.join(", ")}</span>
          </div>
        )}
        {validTools.length > 0 && (
          <div>
            <strong className="font-semibold text-[#171717]">Cloud & Developer Tools: </strong>
            <span>{validTools.join(", ")}</span>
          </div>
        )}
      </div>
    </section>
  );
}

// ── 6. PROJECTS SECTION ──────────────────────────────────────────
export interface ProjectsSectionProps {
  projects: ProjectItem[];
  theme: TemplateTheme;
  title?: string;
  spacing?: TemplateSpacing;
}

export function ProjectsSection({ projects, theme, title = "PROJECTS & OPEN SOURCE", spacing = "normal" }: ProjectsSectionProps) {
  const validProjects = (projects || []).filter((proj) => {
    const hasName = Boolean(proj.name && proj.name.trim());
    const hasDesc = Boolean(proj.description && proj.description.trim());
    const hasTech = Boolean(proj.technologies && proj.technologies.some((t) => t && t.trim().length > 0));
    const hasAchievements = Boolean(
      proj.achievements &&
      proj.achievements.some((a) => {
        if (typeof a === "string") return a.trim().length > 0;
        return Boolean((a as any)?.originalText || (a as any)?.text || (a as any)?.content);
      })
    );
    return hasName || hasDesc || hasTech || hasAchievements;
  });

  if (validProjects.length === 0) return null;
  const spc = getSectionSpacingClasses(spacing);

  return (
    <section className={spc.sectionMargin}>
      <h2 className={`text-xs font-bold uppercase tracking-wider border-b border-[#E4E2DE] ${spc.headerMargin}`} style={{ color: theme.primary }}>
        {title}
      </h2>

      <div className={spc.listSpace}>
        {validProjects.map((proj) => (
          <div key={proj.id || proj.name} className="page-break-inside-avoid">
            <div className="flex items-baseline justify-between text-xs">
              <div className="font-bold text-[#171717]">
                {proj.name || "Project Title"}
                {proj.technologies && proj.technologies.filter(Boolean).length > 0 && (
                  <span className="font-mono text-[10.5px] font-normal text-[#5F5F5F]">
                    {" "}- [{proj.technologies.filter(Boolean).join(", ")}]
                  </span>
                )}
              </div>
              {proj.url && proj.url.trim() && (
                <div className="text-[10px] font-mono text-[#17143F] underline">
                  {proj.url.replace(/^https?:\/\//, "")}
                </div>
              )}
            </div>

            {proj.description && proj.description.trim() && (
              <p className={`text-xs text-[#5F5F5F] mt-0.5 ${spc.bodyText}`}>
                {proj.description}
              </p>
            )}

            {proj.achievements && proj.achievements.length > 0 && (
              <ul className={`list-disc list-outside ml-4 mt-0.5 ${spc.bulletSpace} text-[#242424]`}>
                {proj.achievements
                  .filter((item) => {
                    if (typeof item === "string") return item.trim().length > 0;
                    return Boolean((item as any)?.originalText || (item as any)?.text || (item as any)?.content);
                  })
                  .map((item, idx) => (
                    <li key={idx} className="pl-0.5">
                      {typeof item === "string" ? item : (item as any)?.originalText || (item as any)?.text || (item as any)?.content || JSON.stringify(item)}
                    </li>
                  ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ── 7. CERTIFICATIONS SECTION ────────────────────────────────────
export interface CertificationsSectionProps {
  certifications: CertificationItem[];
  theme: TemplateTheme;
  title?: string;
  spacing?: TemplateSpacing;
}

export function CertificationsSection({ certifications, theme, title = "CERTIFICATIONS", spacing = "normal" }: CertificationsSectionProps) {
  const validCertifications = (certifications || []).filter((cert) => {
    const hasName = Boolean(cert.name && cert.name.trim());
    const hasIssuer = Boolean(cert.issuer && cert.issuer.trim());
    return hasName || hasIssuer;
  });

  if (validCertifications.length === 0) return null;
  const spc = getSectionSpacingClasses(spacing);

  return (
    <section className={spc.sectionMargin}>
      <h2 className={`text-xs font-bold uppercase tracking-wider border-b border-[#E4E2DE] ${spc.headerMargin}`} style={{ color: theme.primary }}>
        {title}
      </h2>
      <div className={`${spc.itemSpace} text-xs`}>
        {validCertifications.map((cert) => (
          <div key={cert.id || cert.name} className="flex justify-between items-baseline">
            <span className="font-medium text-[#171717]">
              {cert.name} {cert.issuer && <span className="text-[#5F5F5F]">({cert.issuer})</span>}
            </span>
            {cert.date && <span className="font-mono text-[11px] text-[#73706D]">{cert.date}</span>}
          </div>
        ))}
      </div>
    </section>
  );
}

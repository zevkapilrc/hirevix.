"use client";

import React from "react";
import {
  ResumeData, TemplateTheme, TemplateFont, TemplateSpacing,
  WorkExperience, Education, SkillCategoryMap, ProjectItem,
  CertificationItem, AchievementItem, TrainingItem,
  PublicationItem, AwardItem, VolunteerItem, ReferenceItem, CustomSectionItem,
  HeadingCaseVariant, DividerStyleVariant, SkillsStyleVariant,
  LanguageStyleVariant, HeaderAlignVariant, ColumnRatioVariant
} from "../../types/template-types";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export interface TemplateProps {
  data: ResumeData;
  theme: TemplateTheme;
  font: TemplateFont;
  spacing: TemplateSpacing;
  pageNumber?: number;
  columnLayout?: "single" | "two-col-left" | "two-col-balanced" | "two-col-right";
  columnRatio?: ColumnRatioVariant;
  headingCase?: HeadingCaseVariant;
  dividerStyle?: DividerStyleVariant;
  skillsStyle?: SkillsStyleVariant;
  languageStyle?: LanguageStyleVariant;
  headerAlignment?: HeaderAlignVariant;
  leftSections?: string[];
  rightSections?: string[];
}

// ── UTILITY: Check non-empty data safely ──────────────────────────
export function hasExperience(exp?: WorkExperience[]): boolean {
  return Boolean(exp && exp.length > 0 && exp.some((e) => (e.company && e.company.trim()) || (e.position && e.position.trim())));
}

export function hasEducation(edu?: Education[]): boolean {
  return Boolean(edu && edu.length > 0 && edu.some((e) => (e.institution && e.institution.trim()) || (e.degree && e.degree.trim())));
}

export function hasSkills(skills?: SkillCategoryMap): boolean {
  if (!skills) return false;
  return Object.values(skills).some((arr) => Array.isArray(arr) && arr.some((s) => s && s.trim()));
}

export function hasProjects(projects?: ProjectItem[]): boolean {
  return Boolean(projects && projects.length > 0 && projects.some((p) => p.name && p.name.trim()));
}

export function hasCertifications(certs?: CertificationItem[]): boolean {
  return Boolean(certs && certs.length > 0 && certs.some((c) => (c.name && c.name.trim()) || (c.issuer && c.issuer.trim())));
}

export function hasAchievements(ach?: AchievementItem[]): boolean {
  return Boolean(ach && ach.length > 0 && ach.some((a) => (a.title && a.title.trim()) || (a.description && a.description.trim())));
}

export function hasLanguages(langs?: string[]): boolean {
  return Boolean(langs && langs.length > 0 && langs.some((l) => l && l.trim()));
}

export function hasTraining(training?: TrainingItem[]): boolean {
  return Boolean(training && training.length > 0 && training.some((t) => t.name && t.name.trim()));
}

export function hasSummary(summary?: string): boolean {
  return Boolean(summary && summary.trim().length > 0);
}

export function hasPublications(pub?: PublicationItem[]): boolean {
  return Boolean(pub && pub.length > 0 && pub.some((p) => p.title && p.title.trim()));
}

export function hasAwards(awards?: AwardItem[]): boolean {
  return Boolean(awards && awards.length > 0 && awards.some((a) => a.title && a.title.trim()));
}

export function hasVolunteer(vol?: VolunteerItem[]): boolean {
  return Boolean(vol && vol.length > 0 && vol.some((v) => (v.role && v.role.trim()) || (v.organization && v.organization.trim())));
}

export function hasReferences(ref?: ReferenceItem[]): boolean {
  return Boolean(ref && ref.length > 0 && ref.some((r) => r.name && r.name.trim()));
}

export function hasCustomSections(custom?: CustomSectionItem[]): boolean {
  return Boolean(custom && custom.length > 0 && custom.some((c) => (c.title && c.title.trim()) || (c.content && c.content.trim())));
}

export function WatermarkBadge({ isPro = false }: { isPro?: boolean }) {
  if (isPro) return null;
  return (
    <footer className="w-full text-center pt-6 pb-2 text-[10px] text-[#A8A29E] font-sans tracking-wide uppercase select-none print:text-[9px]">
      Created with Hirevix.com • Resume Intelligence
    </footer>
  );
}

// ── UTILITY: Company Initials Extractor ───────────────────────────
export function getCompanyInitials(name: string): string {
  if (!name || !name.trim()) return "CO";
  const clean = name.trim().replace(/[^\w\s]/g, "");
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    return words[0].slice(0, Math.min(3, words[0].length)).toUpperCase();
  }
  return (words[0][0] + words[1][0]).toUpperCase();
}

// ── COMPONENT: Avatar / Profile Photo with Graceful Collapse ─────
export function PhotoAvatar({
  imageUrl,
  name,
  size = 72,
  className = "",
  borderColor = "#E4E2DE"
}: {
  imageUrl?: string;
  name?: string;
  size?: number;
  className?: string;
  borderColor?: string;
}) {
  if (!imageUrl || !imageUrl.trim()) return null;

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderColor: borderColor
      }}
      className={`rounded-full overflow-hidden border-2 shrink-0 bg-slate-100 flex items-center justify-center ${className}`}
    >
      <img
        src={imageUrl}
        alt={name ? `${name}'s profile photo` : "Profile photo"}
        className="w-full h-full object-cover"
        onError={(e) => {
          // If image fails, hide container gracefully
          const target = e.currentTarget.parentElement;
          if (target) target.style.display = "none";
        }}
      />
    </div>
  );
}

// ── COMPONENT: Company Logo or Initials Badge Fallback ───────────
export function CompanyLogoBadge({
  logoUrl,
  companyName,
  themeColor = "#102844",
  size = 32
}: {
  logoUrl?: string;
  companyName: string;
  themeColor?: string;
  size?: number;
}) {
  const initials = getCompanyInitials(companyName);

  if (logoUrl && logoUrl.trim()) {
    return (
      <div
        style={{ width: `${size}px`, height: `${size}px` }}
        className="rounded-lg border border-[#E4E2DE] bg-white overflow-hidden shrink-0 flex items-center justify-center p-0.5 shadow-2xs"
      >
        <img
          src={logoUrl}
          alt={`${companyName} logo`}
          className="w-full h-full object-contain"
          onError={(e) => {
            const img = e.currentTarget;
            img.style.display = "none";
            const parent = img.parentElement;
            if (parent) {
              parent.innerText = initials;
              parent.style.color = themeColor;
              parent.style.fontWeight = "bold";
              parent.style.fontSize = "11px";
            }
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: `${themeColor}15`,
        borderColor: `${themeColor}40`,
        color: themeColor
      }}
      className="rounded-lg border font-mono font-bold text-[11px] shrink-0 flex items-center justify-center shadow-2xs select-none"
    >
      {initials}
    </div>
  );
}

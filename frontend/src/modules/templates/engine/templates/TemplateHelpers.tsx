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
import { useTemplateEngineStore } from "../../store/useTemplateEngineStore";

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
  isThumbnail?: boolean;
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

export function hasObjective(objective?: string): boolean {
  return Boolean(objective && objective.trim().length > 0);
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

export function WatermarkBadge(_props: { isPro?: boolean }) {
  return null;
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
  const { photoSizePx, selectedCanvasItem, setSelectedCanvasItem } = useTemplateEngineStore();
  if (!imageUrl || !imageUrl.trim()) return null;

  const effectiveSize = Math.round((size / 72) * (photoSizePx || 72));
  const isSelected = selectedCanvasItem?.kind === "photo";

  return (
    <div
      data-canvas-photo="true"
      onClick={(e) => {
        e.stopPropagation();
        setSelectedCanvasItem({
          kind: "photo",
          id: "photo",
          label: "Profile Photo",
          sectionKey: "personalInfo",
        });
      }}
      title="Click to resize profile photo"
      style={{
        width: `${effectiveSize}px`,
        height: `${effectiveSize}px`,
        borderColor: isSelected ? "#5F4A8B" : borderColor,
      }}
      className={`rounded-full overflow-hidden border-2 shrink-0 bg-slate-100 flex items-center justify-center cursor-pointer transition-all ${
        isSelected ? "ring-2 ring-[#5F4A8B]/40 ring-offset-2 print:ring-0" : "hover:ring-2 hover:ring-[#5F4A8B]/25 print:hover:ring-0"
      } ${className}`}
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

/**
 * Shared contact extra links pill/inline strip for fields (github/linkedin/portfolio)
 * omitted by lightweight legacy template headers.
 */
export function MissingContactLinks({
  info,
  alreadyHasGithub = false,
  alreadyHasLinkedin = false,
  alreadyHasPortfolio = false,
  accentColor = "#2563EB",
  className = "",
}: {
  info: ResumeData["personalInfo"];
  alreadyHasGithub?: boolean;
  alreadyHasLinkedin?: boolean;
  alreadyHasPortfolio?: boolean;
  accentColor?: string;
  className?: string;
}) {
  const missing: { label: string; value: string }[] = [];
  if (!alreadyHasLinkedin && info.linkedin?.trim()) {
    missing.push({ label: "LinkedIn", value: info.linkedin.trim() });
  }
  if (!alreadyHasGithub && info.github?.trim()) {
    missing.push({ label: "GitHub", value: info.github.trim() });
  }
  if (!alreadyHasPortfolio && info.portfolio?.trim()) {
    missing.push({ label: "Portfolio", value: info.portfolio.trim() });
  }
  if (missing.length === 0) return null;

  return (
    <div className={`text-[10.5px] font-mono text-[#51607A] flex flex-wrap gap-x-3 gap-y-0.5 mt-1 ${className}`}>
      {missing.map((item) => (
        <span key={item.label} style={{ color: accentColor }}>
          <strong className="font-semibold text-[#334155]">{item.label}: </strong>
          {item.value.replace(/^https?:\/\//, "")}
        </span>
      ))}
    </div>
  );
}

/**
 * Universal fallback section renderer ensuring ALL canonical ResumeData sections
 * (Objective, Projects, Certifications, Achievements, Training, Publications, Awards,
 * Volunteer, Languages, References, Custom Sections) render faithfully in EVERY template
 * without overriding sections already laid out natively by that template.
 */
export function UniversalExtraSections({
  data,
  theme,
  renderedSections,
  headingCase = "uppercase",
  dividerStyle = "left-bar",
  className = "mt-4 space-y-4",
}: {
  data: ResumeData;
  theme: TemplateTheme;
  renderedSections: string[];
  headingCase?: HeadingCaseVariant;
  dividerStyle?: DividerStyleVariant;
  className?: string;
}) {
  const skip = new Set(renderedSections);
  const accent = theme.primary || "#2563EB";
  const caseCls = headingCase === "titlecase" ? "capitalize tracking-normal" : "uppercase tracking-wider";

  const renderHeading = (title: string) => {
    if (dividerStyle === "left-bar") {
      return (
        <h2
          className={`text-xs font-bold pl-2.5 border-l-[3px] mb-1.5 ${caseCls}`}
          style={{ borderLeftColor: accent, color: accent }}
        >
          {title}
        </h2>
      );
    }
    if (dividerStyle === "solid") {
      return (
        <h2
          className={`text-xs font-bold pb-1 mb-1.5 border-b border-[#1E293B] ${caseCls}`}
          style={{ color: accent }}
        >
          {title}
        </h2>
      );
    }
    if (dividerStyle === "none") {
      return (
        <h2 className={`text-xs font-bold mb-1.5 ${caseCls}`} style={{ color: accent }}>
          {title}
        </h2>
      );
    }
    return (
      <h2
        className={`text-xs font-bold pb-1 mb-1.5 border-b ${caseCls}`}
        style={{ borderColor: dividerStyle === "accent" ? `${accent}50` : "#E2E8F0", color: accent }}
      >
        {title}
      </h2>
    );
  };

  const blocks: React.ReactNode[] = [];

  if (!skip.has("objective") && hasObjective(data.objective)) {
    blocks.push(
      <section key="univ-objective" className="break-inside-avoid">
        {renderHeading("Career Objective")}
        <p className="text-xs leading-relaxed text-[#334155]">{data.objective}</p>
      </section>
    );
  }

  if (!skip.has("projects") && hasProjects(data.projects)) {
    blocks.push(
      <section key="univ-projects" className="space-y-2 break-inside-avoid">
        {renderHeading("Key Projects")}
        {data.projects.map((proj, idx) => (
          <div key={proj.id || idx} className="space-y-0.5 text-xs">
            <div className="flex justify-between items-baseline gap-2">
              <strong className="text-[#0F172A]">{proj.name}</strong>
              {(proj.url || proj.github) && (
                <span className="text-[10.5px] font-mono text-[#51607A] truncate">
                  {(proj.url || proj.github || "").replace(/^https?:\/\//, "")}
                </span>
              )}
            </div>
            {proj.description && <p className="text-[#334155] leading-relaxed">{proj.description}</p>}
            {proj.technologies && proj.technologies.length > 0 && (
              <div className="text-[10.5px] font-mono text-[#51607A]">
                Tech: {proj.technologies.join(", ")}
              </div>
            )}
            {proj.achievements && proj.achievements.length > 0 && (
              <ul className="list-disc list-outside ml-4 space-y-0.5 text-[#334155]">
                {proj.achievements.map((a, ai) => (
                  <li key={ai}>{a}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>
    );
  }

  if (!skip.has("achievements") && hasAchievements(data.achievements)) {
    blocks.push(
      <section key="univ-achievements" className="space-y-1.5 break-inside-avoid">
        {renderHeading("Key Achievements")}
        <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-[#334155]">
          {data.achievements.map((ach, idx) => (
            <li key={ach.id || idx}>
              <strong className="text-[#0F172A]">{ach.title}</strong>
              {ach.description ? `: ${ach.description}` : ""}
              {ach.date ? ` (${ach.date})` : ""}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  if (!skip.has("certifications") && hasCertifications(data.certifications)) {
    blocks.push(
      <section key="univ-certs" className="space-y-1.5 break-inside-avoid">
        {renderHeading("Certifications & Licenses")}
        <div className="space-y-1 text-xs">
          {data.certifications.map((cert, idx) => (
            <div key={cert.id || idx} className="flex justify-between items-baseline gap-2">
              <div>
                <strong className="text-[#0F172A]">{cert.name}</strong>
                {cert.issuer && <span className="text-[#475569]"> — {cert.issuer}</span>}
              </div>
              {cert.date && <span className="text-[10.5px] font-mono text-[#51607A]">{cert.date}</span>}
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!skip.has("training") && hasTraining(data.training)) {
    blocks.push(
      <section key="univ-training" className="space-y-1.5 break-inside-avoid">
        {renderHeading("Training & Coursework")}
        <div className="space-y-1 text-xs">
          {data.training!.map((tr, idx) => (
            <div key={tr.id || idx} className="flex justify-between items-baseline gap-2">
              <div>
                <strong className="text-[#0F172A]">{tr.name}</strong>
                {tr.institution && <span className="text-[#475569]"> — {tr.institution}</span>}
              </div>
              {tr.date && <span className="text-[10.5px] font-mono text-[#51607A]">{tr.date}</span>}
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!skip.has("publications") && hasPublications(data.publications)) {
    blocks.push(
      <section key="univ-pubs" className="space-y-1.5 break-inside-avoid">
        {renderHeading("Publications & Research")}
        <div className="space-y-1 text-xs">
          {data.publications!.map((pub, idx) => (
            <div key={pub.id || idx} className="flex justify-between items-baseline gap-2">
              <div>
                <strong className="text-[#0F172A]">&ldquo;{pub.title}&rdquo;</strong>
                {pub.publisher && <span className="text-[#475569]"> — {pub.publisher}</span>}
              </div>
              {pub.date && <span className="text-[10.5px] font-mono text-[#51607A]">{pub.date}</span>}
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!skip.has("awards") && hasAwards(data.awards)) {
    blocks.push(
      <section key="univ-awards" className="space-y-1.5 break-inside-avoid">
        {renderHeading("Awards & Honors")}
        <div className="space-y-1 text-xs">
          {data.awards!.map((aw, idx) => (
            <div key={aw.id || idx} className="flex justify-between items-baseline gap-2">
              <div>
                <strong className="text-[#0F172A]">{aw.title}</strong>
                {aw.issuer && <span className="text-[#475569]"> — {aw.issuer}</span>}
                {aw.description && <p className="text-[#334155] text-[11px]">{aw.description}</p>}
              </div>
              {aw.date && <span className="text-[10.5px] font-mono text-[#51607A]">{aw.date}</span>}
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!skip.has("volunteer") && hasVolunteer(data.volunteer)) {
    blocks.push(
      <section key="univ-volunteer" className="space-y-1.5 break-inside-avoid">
        {renderHeading("Volunteer Leadership")}
        <div className="space-y-1.5 text-xs">
          {data.volunteer!.map((vol, idx) => (
            <div key={vol.id || idx}>
              <div className="flex justify-between items-baseline gap-2">
                <div>
                  <strong className="text-[#0F172A]">{vol.role}</strong>
                  {vol.organization && <span className="text-[#475569]"> — {vol.organization}</span>}
                </div>
                {vol.date && <span className="text-[10.5px] font-mono text-[#51607A]">{vol.date}</span>}
              </div>
              {vol.description && <p className="text-[#334155] text-[11px] mt-0.5">{vol.description}</p>}
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!skip.has("languages") && hasLanguages(data.languages)) {
    blocks.push(
      <section key="univ-langs" className="break-inside-avoid">
        {renderHeading("Languages")}
        <p className="text-xs text-[#334155]">{data.languages!.join(" • ")}</p>
      </section>
    );
  }

  if (!skip.has("customSections") && hasCustomSections(data.customSections)) {
    blocks.push(
      <section key="univ-custom" className="space-y-3 break-inside-avoid">
        {data.customSections!.map((cs, idx) => (
          <div key={cs.id || idx} className="space-y-1">
            {renderHeading(cs.title || "Additional Information")}
            {cs.items && cs.items.length > 0 ? (
              <ul className="list-disc list-outside ml-4 space-y-0.5 text-xs text-[#334155]">
                {cs.items.map((it, i) => (
                  <li key={i}>{it}</li>
                ))}
              </ul>
            ) : (
              cs.content && <p className="text-xs text-[#334155] leading-relaxed">{cs.content}</p>
            )}
          </div>
        ))}
      </section>
    );
  }

  if (!skip.has("references") && hasReferences(data.references)) {
    blocks.push(
      <section key="univ-refs" className="space-y-1.5 break-inside-avoid">
        {renderHeading("References")}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {data.references!.map((ref, idx) => (
            <div key={ref.id || idx}>
              <strong className="text-[#0F172A]">{ref.name}</strong>
              {ref.title && (
                <div className="text-[#51607A] text-[11px]">
                  {ref.title}
                  {ref.company ? ` — ${ref.company}` : ""}
                </div>
              )}
              {ref.contact && <div className="text-[10.5px] font-mono text-[#64748B]">{ref.contact}</div>}
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (blocks.length === 0) return null;
  return <div className={className}>{blocks}</div>;
}

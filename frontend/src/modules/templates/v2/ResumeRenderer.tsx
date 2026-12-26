"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { ResumeData } from "../types/template-types";
import {
  PAPER_DIMENSIONS_PX,
  type ResumeRendererProps,
  type ResumeTemplateConfig,
  type V2SectionKey,
} from "./types";

const DEFAULT_SECTION_ORDER: readonly V2SectionKey[] = [
  "summary",
  "experience",
  "projects",
  "education",
  "skills",
  "certifications",
  "achievements",
  "languages",
];

function safeHref(raw?: string): string | null {
  if (!raw || !raw.trim()) return null;
  const trimmed = raw.trim();
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function displayLink(raw: string): string {
  return raw.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
}

function collectSkillGroups(data: ResumeData): Array<{ label: string; items: string[] }> {
  const s = data.skills;
  if (!s) return [];
  const groups: Array<{ label: string; items: string[] }> = [];
  const push = (label: string, arr?: string[]) => {
    const clean = Array.isArray(arr) ? arr.map((x) => x.trim()).filter(Boolean) : [];
    if (clean.length > 0) groups.push({ label, items: clean });
  };
  push("Technical", s.technical);
  push("Languages", s.languages);
  push("Frameworks", s.frameworks);
  push("Tools", s.tools);
  push("Soft Skills", s.soft);
  return groups;
}

function hasSectionContent(data: ResumeData, key: V2SectionKey): boolean {
  switch (key) {
    case "summary":
      return Boolean(data.summary && data.summary.trim().length > 0);
    case "experience":
      return Array.isArray(data.experience) && data.experience.length > 0;
    case "projects":
      return Array.isArray(data.projects) && data.projects.length > 0;
    case "education":
      return Array.isArray(data.education) && data.education.length > 0;
    case "skills":
      return collectSkillGroups(data).length > 0;
    case "certifications":
      return Array.isArray(data.certifications) && data.certifications.length > 0;
    case "achievements":
      return Array.isArray(data.achievements) && data.achievements.length > 0;
    case "languages":
      return Array.isArray(data.languages) && data.languages.some((l) => l.trim().length > 0);
  }
}

const SECTION_LABELS: Record<V2SectionKey, string> = {
  summary: "Summary",
  experience: "Experience",
  projects: "Projects",
  education: "Education",
  skills: "Skills",
  certifications: "Certifications",
  achievements: "Awards & Recognition",
  languages: "Languages",
};

interface ResolvedStyle {
  accentColor: string;
  bodyFont: string;
  headingFont: string;
  bodySizePt: number;
  marginMm: number;
  sectionGapPx: number;
  lineHeight: number;
  entryGapPx: number;
}

function Heading({
  label,
  config,
  style,
  onDarkSidebar = false,
}: {
  label: string;
  config: ResumeTemplateConfig;
  style: ResolvedStyle;
  onDarkSidebar?: boolean;
}) {
  const color = onDarkSidebar ? config.colors.sidebarText : config.colors.primary;
  const divider = onDarkSidebar ? "rgba(255,255,255,0.28)" : config.colors.divider;
  const accent = onDarkSidebar ? "#FFFFFF" : style.accentColor;

  const baseHeading: React.CSSProperties = {
    fontFamily: style.headingFont,
    color,
    breakAfter: "avoid",
    pageBreakAfter: "avoid",
    margin: 0,
    maxWidth: "none",
    width: "100%",
  };

  if (config.headingStyle === "small-caps-rule") {
    return (
      <h2
        style={{
          ...baseHeading,
          fontSize: `${style.bodySizePt + 2}pt`,
          fontWeight: 600,
          letterSpacing: "0.06em",
          fontVariant: "small-caps",
          textTransform: "none",
          borderBottom: `1px solid ${divider}`,
          paddingBottom: "2px",
          marginBottom: "8px",
        }}
      >
        {label}
      </h2>
    );
  }

  if (config.headingStyle === "left-bar") {
    return (
      <h2
        style={{
          ...baseHeading,
          fontSize: `${style.bodySizePt + 1}pt`,
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          borderLeft: `3px solid ${accent}`,
          paddingLeft: "8px",
          marginBottom: "9px",
        }}
      >
        {label}
      </h2>
    );
  }

  if (config.headingStyle === "underline-accent") {
    return (
      <h2
        style={{
          ...baseHeading,
          fontSize: `${style.bodySizePt + 1}pt`,
          fontWeight: 700,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          borderBottom: `2px solid ${accent}`,
          paddingBottom: "3px",
          marginBottom: "8px",
        }}
      >
        {label}
      </h2>
    );
  }

  if (config.headingStyle === "pill-tag") {
    return (
      <h2
        style={{
          ...baseHeading,
          display: "inline-block",
          width: "auto",
          fontSize: `${style.bodySizePt - 0.25}pt`,
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          backgroundColor: onDarkSidebar ? "rgba(255,255,255,0.16)" : `${accent}14`,
          color: onDarkSidebar ? "#FFFFFF" : accent,
          padding: "2px 8px",
          borderRadius: "4px",
          marginBottom: "8px",
        }}
      >
        {label}
      </h2>
    );
  }

  return (
    <h2
      style={{
        ...baseHeading,
        fontSize: `${style.bodySizePt + 0.8}pt`,
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        borderBottom: config.headingStyle === "underline-solid" ? `1.5px solid ${divider}` : "none",
        paddingBottom: config.headingStyle === "underline-solid" ? "3px" : 0,
        marginBottom: "8px",
      }}
    >
      {label}
    </h2>
  );
}

function ContactLinks({
  data,
  textColor,
  mutedColor,
  centered = false,
  stacked = false,
  onDark = false,
}: {
  data: ResumeData;
  textColor: string;
  mutedColor: string;
  centered?: boolean;
  stacked?: boolean;
  onDark?: boolean;
}) {
  const info = data.personalInfo;
  const items: Array<{ label: string; href: string | null }> = [];
  if (info.email) items.push({ label: info.email.trim(), href: `mailto:${info.email.trim()}` });
  if (info.phone) items.push({ label: info.phone.trim(), href: `tel:${info.phone.replace(/\s+/g, "")}` });
  if (info.location) items.push({ label: info.location.trim(), href: null });
  if (info.linkedin) items.push({ label: displayLink(info.linkedin), href: safeHref(info.linkedin) });
  if (info.github) items.push({ label: displayLink(info.github), href: safeHref(info.github) });
  if (info.portfolio) items.push({ label: displayLink(info.portfolio), href: safeHref(info.portfolio) });

  if (items.length === 0) return null;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: stacked ? "column" : "row",
        flexWrap: "wrap",
        justifyContent: centered ? "center" : "flex-start",
        gap: stacked ? "4px" : "4px 12px",
        color: mutedColor,
        fontSize: "0.9em",
        fontFamily: "inherit",
        overflowWrap: "anywhere",
        wordBreak: "break-word",
        maxWidth: "none",
        width: "100%",
      }}
    >
      {items.map((item, idx) =>
        item.href ? (
          <a
            key={`${item.label}-${idx}`}
            href={item.href}
            data-v2-on-dark={onDark ? "true" : "false"}
            style={{
              color: textColor,
              textDecoration: "none",
              fontFamily: "inherit",
              overflowWrap: "anywhere",
            }}
          >
            {item.label}
          </a>
        ) : (
          <span key={`${item.label}-${idx}`} style={{ fontFamily: "inherit" }}>
            {item.label}
          </span>
        )
      )}
    </div>
  );
}

function renderSectionBody(
  key: V2SectionKey,
  data: ResumeData,
  config: ResumeTemplateConfig,
  style: ResolvedStyle,
  onDarkSidebar: boolean
): React.ReactNode {
  const textColor = onDarkSidebar ? config.colors.sidebarText : config.colors.text;
  const mutedColor = onDarkSidebar ? "rgba(248,250,252,0.78)" : config.colors.muted;
  const accentColor = onDarkSidebar ? "#FFFFFF" : style.accentColor;
  const isAcademic = config.layout === "academic";

  if (key === "summary") {
    return (
      <p
        style={{
          margin: 0,
          width: "100%",
          maxWidth: "none",
          fontFamily: "inherit",
          color: textColor,
          overflowWrap: "anywhere",
        }}
      >
        {data.summary}
      </p>
    );
  }

  if (key === "experience") {
    const isTimeline = config.layout === "timeline";
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: `${style.entryGapPx}px`, width: "100%" }}>
        {data.experience.map((exp, idx) => (
          <article
            key={exp.id || `exp-${idx}`}
            data-v2-entry="experience"
            style={{
              breakInside: "avoid",
              pageBreakInside: "avoid",
              paddingLeft: isTimeline ? "14px" : 0,
              borderLeft: isTimeline ? `2px solid ${config.colors.divider}` : "none",
              width: "100%",
              maxWidth: "none",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: "12px",
                flexWrap: "wrap",
                width: "100%",
              }}
            >
              <div style={{ minWidth: 0, flex: "1 1 200px" }}>
                <div style={{ fontWeight: 700, color: textColor, fontFamily: "inherit", overflowWrap: "anywhere" }}>
                  {exp.position || "Role"}
                </div>
                <div style={{ fontWeight: 500, color: accentColor, fontSize: "0.94em", fontFamily: "inherit", overflowWrap: "anywhere" }}>
                  {exp.company}
                  {exp.location ? ` · ${exp.location}` : ""}
                </div>
              </div>
              <div
                style={{
                  color: mutedColor,
                  fontSize: "0.88em",
                  whiteSpace: "nowrap",
                  fontFamily: "inherit",
                }}
              >
                {[exp.startDate, exp.current ? "Present" : exp.endDate].filter(Boolean).join(" – ")}
              </div>
            </div>
            {Array.isArray(exp.achievements) && exp.achievements.length > 0 && (
              <ul
                style={{
                  margin: "4px 0 0 16px",
                  padding: 0,
                  listStyleType: "disc",
                  color: textColor,
                  fontFamily: "inherit",
                  maxWidth: "none",
                }}
              >
                {exp.achievements.filter((a) => a.trim().length > 0).map((bullet, bIdx) => (
                  <li key={bIdx} style={{ marginBottom: "2px", fontFamily: "inherit", maxWidth: "none", overflowWrap: "anywhere" }}>
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    );
  }

  if (key === "projects") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: `${style.entryGapPx}px`, width: "100%" }}>
        {data.projects.map((proj, idx) => (
          <article
            key={proj.id || `proj-${idx}`}
            data-v2-entry="project"
            style={{ breakInside: "avoid", pageBreakInside: "avoid", width: "100%", maxWidth: "none" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", flexWrap: "wrap", width: "100%" }}>
              <span style={{ fontWeight: 700, color: textColor, fontFamily: "inherit", overflowWrap: "anywhere" }}>
                {proj.name}
              </span>
              {proj.url && (
                <a
                  href={safeHref(proj.url) || "#"}
                  style={{ fontSize: "0.86em", color: accentColor, fontFamily: "inherit", textDecoration: "none", overflowWrap: "anywhere" }}
                >
                  {displayLink(proj.url)}
                </a>
              )}
            </div>
            {proj.description && (
              <p
                style={{
                  margin: "2px 0 0",
                  width: "100%",
                  maxWidth: "none",
                  fontFamily: "inherit",
                  color: textColor,
                  overflowWrap: "anywhere",
                }}
              >
                {proj.description}
              </p>
            )}
            {Array.isArray(proj.achievements) && proj.achievements.length > 0 && (
              <ul style={{ margin: "3px 0 0 16px", padding: 0, listStyleType: "disc", color: textColor, fontFamily: "inherit", maxWidth: "none" }}>
                {proj.achievements.filter((a) => a.trim().length > 0).map((a, aIdx) => (
                  <li key={aIdx} style={{ marginBottom: "2px", fontFamily: "inherit", maxWidth: "none", overflowWrap: "anywhere" }}>
                    {a}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    );
  }

  if (key === "education") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: `${style.entryGapPx}px`, width: "100%" }}>
        {data.education.map((edu, idx) => {
          const dateRange = [edu.startDate, edu.endDate].filter(Boolean).join(" – ");
          if (isAcademic) {
            return (
              <article
                key={edu.id || `edu-${idx}`}
                data-v2-entry="education"
                style={{ breakInside: "avoid", pageBreakInside: "avoid", width: "100%", maxWidth: "none" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: "12px",
                    flexWrap: "wrap",
                    width: "100%",
                  }}
                >
                  <div style={{ fontWeight: 700, color: textColor, fontFamily: "inherit", overflowWrap: "anywhere" }}>
                    {edu.institution}
                    {edu.location ? `, ${edu.location}` : ""}
                  </div>
                  <div style={{ color: mutedColor, fontSize: "0.9em", whiteSpace: "nowrap", fontFamily: "inherit" }}>
                    {dateRange}
                  </div>
                </div>
                <div style={{ fontStyle: "italic", color: textColor, fontSize: "0.96em", fontFamily: "inherit", overflowWrap: "anywhere" }}>
                  {edu.degree}
                  {edu.field ? ` in ${edu.field}` : ""}
                  {edu.grade ? ` · ${edu.grade}` : ""}
                </div>
              </article>
            );
          }

          return (
            <article
              key={edu.id || `edu-${idx}`}
              data-v2-entry="education"
              style={{ breakInside: "avoid", pageBreakInside: "avoid", width: "100%", maxWidth: "none" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "12px",
                  flexWrap: "wrap",
                  width: "100%",
                }}
              >
                <div style={{ fontWeight: 700, color: textColor, fontFamily: "inherit", overflowWrap: "anywhere" }}>
                  {edu.degree}
                  {edu.field ? ` — ${edu.field}` : ""}
                </div>
                <div style={{ color: mutedColor, fontSize: "0.88em", whiteSpace: "nowrap", fontFamily: "inherit" }}>
                  {dateRange}
                </div>
              </div>
              <div style={{ color: accentColor, fontSize: "0.94em", fontFamily: "inherit", overflowWrap: "anywhere" }}>
                {edu.institution}
                {edu.location ? ` · ${edu.location}` : ""}
                {edu.grade ? ` · ${edu.grade}` : ""}
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  if (key === "skills") {
    const groups = collectSkillGroups(data);
    if (config.skillStyle === "chips") {
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "7px", width: "100%" }}>
          {groups.map((grp) => (
            <div key={grp.label} style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
              <div style={{ fontSize: "0.86em", fontWeight: 600, color: mutedColor, marginBottom: "3px", fontFamily: "inherit" }}>
                {grp.label}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                {grp.items.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontSize: "0.84em",
                      padding: "2px 7px",
                      borderRadius: "4px",
                      fontFamily: "inherit",
                      backgroundColor: onDarkSidebar ? "rgba(255,255,255,0.14)" : `${accentColor}12`,
                      color: textColor,
                      border: onDarkSidebar ? "1px solid rgba(255,255,255,0.22)" : `1px solid ${accentColor}26`,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "4px", width: "100%" }}>
        {groups.map((grp) => (
          <div key={grp.label} style={{ breakInside: "avoid", pageBreakInside: "avoid", overflowWrap: "anywhere", fontFamily: "inherit" }}>
            <span style={{ fontWeight: 700, color: textColor }}>{grp.label}: </span>
            <span style={{ color: mutedColor }}>{grp.items.join(", ")}</span>
          </div>
        ))}
      </div>
    );
  }

  if (key === "certifications") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
        {data.certifications.map((cert, idx) => (
          <article key={cert.id || `cert-${idx}`} style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
            <div style={{ fontWeight: 600, color: textColor, fontFamily: "inherit", overflowWrap: "anywhere" }}>
              {cert.name}
            </div>
            <div style={{ fontSize: "0.86em", color: mutedColor, fontFamily: "inherit" }}>
              {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
            </div>
          </article>
        ))}
      </div>
    );
  }

  if (key === "achievements") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
        {data.achievements.map((ach, idx) => (
          <article key={ach.id || `ach-${idx}`} style={{ breakInside: "avoid", pageBreakInside: "avoid" }}>
            <div style={{ fontWeight: 600, color: textColor, fontFamily: "inherit", overflowWrap: "anywhere" }}>
              {ach.title}
              {ach.date ? <span style={{ color: mutedColor, fontWeight: 400 }}> ({ach.date})</span> : null}
            </div>
            {ach.description && (
              <p style={{ margin: "1px 0 0", width: "100%", maxWidth: "none", fontSize: "0.92em", color: mutedColor, fontFamily: "inherit", overflowWrap: "anywhere" }}>
                {ach.description}
              </p>
            )}
          </article>
        ))}
      </div>
    );
  }

  if (key === "languages") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "3px", width: "100%" }}>
        {(data.languages || []).filter((l) => l.trim().length > 0).map((lang, idx) => (
          <div key={`${lang}-${idx}`} style={{ color: textColor, fontFamily: "inherit", overflowWrap: "anywhere" }}>
            {lang}
          </div>
        ))}
      </div>
    );
  }

  return null;
}

export function ResumeRenderer({
  data,
  config,
  pageSize = "a4",
  customizations,
  scale = 1,
  isThumbnail = false,
  className = "",
}: ResumeRendererProps) {
  const dims = PAPER_DIMENSIONS_PX[pageSize];
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [pageCount, setPageCount] = useState(1);

  const resolvedStyle: ResolvedStyle = useMemo(
    () => ({
      accentColor: customizations?.accentColor || config.colors.accent,
      bodyFont: customizations?.fontBody || config.fonts.body,
      headingFont: customizations?.fontHeading || config.fonts.heading,
      bodySizePt: customizations?.bodySizePt || config.fonts.bodySizePt,
      marginMm: customizations?.marginMm ?? config.spacing.marginMm,
      sectionGapPx: customizations?.sectionGapPx ?? config.spacing.sectionGapPx,
      lineHeight: config.fonts.lineHeight,
      entryGapPx: config.spacing.entryGapPx,
    }),
    [config, customizations]
  );

  const hiddenSet = useMemo(
    () => new Set<V2SectionKey>(customizations?.hiddenSections || []),
    [customizations?.hiddenSections]
  );

  const visibleOrderedSections = useMemo(() => {
    const order = customizations?.sectionOrder?.length
      ? customizations.sectionOrder
      : config.sectionOrder?.length
        ? config.sectionOrder
        : DEFAULT_SECTION_ORDER;
    return order.filter((k) => !hiddenSet.has(k) && hasSectionContent(data, k));
  }, [customizations?.sectionOrder, config.sectionOrder, data, hiddenSet]);

  const showPhoto = Boolean(
    (customizations?.showPhoto ?? config.photo) && data.personalInfo.profileImage
  );

  const isSidebarLayout = config.layout === "left-sidebar" || config.layout === "right-sidebar";
  const sidebarPct = config.sidebarRatioPct ?? 33;

  const sidebarKeys = useMemo(() => {
    const preferred = config.leftSections || ["skills", "languages"];
    return visibleOrderedSections.filter((k) => preferred.includes(k));
  }, [config.leftSections, visibleOrderedSections]);

  const mainKeys = useMemo(() => {
    if (!isSidebarLayout) return visibleOrderedSections;
    const sidebarSet = new Set(sidebarKeys);
    return visibleOrderedSections.filter((k) => !sidebarSet.has(k));
  }, [isSidebarLayout, sidebarKeys, visibleOrderedSections]);

  useEffect(() => {
    if (!rootRef.current || isThumbnail) return;
    const el = rootRef.current;
    const updatePages = () => {
      const h = el.scrollHeight || dims.height;
      setPageCount(Math.max(1, Math.ceil((h - 4) / dims.height)));
    };
    updatePages();
    const ro = new ResizeObserver(updatePages);
    ro.observe(el);
    return () => ro.disconnect();
  }, [dims.height, isThumbnail, data, config, resolvedStyle]);

  const renderHeader = (onDark = false) => {
    const centered = config.headerStyle === "classic-center" || config.headerStyle === "academic-ruled";
    const info = data.personalInfo;
    return (
      <header
        data-v2-header={config.headerStyle}
        style={{
          textAlign: centered ? "center" : "left",
          borderBottom:
            config.headerStyle === "academic-ruled"
              ? `1.5px solid ${config.colors.divider}`
              : config.headerStyle === "classic-center"
                ? `1.5px solid ${config.colors.divider}`
                : "none",
          paddingBottom: centered ? "10px" : "8px",
          marginBottom: `${resolvedStyle.sectionGapPx}px`,
          borderLeft: config.headerStyle === "left-accent" && !onDark ? `4px solid ${resolvedStyle.accentColor}` : "none",
          paddingLeft: config.headerStyle === "left-accent" && !onDark ? "12px" : 0,
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: centered ? "column" : "row",
            alignItems: centered ? "center" : "flex-start",
            gap: "12px",
            width: "100%",
          }}
        >
          {showPhoto && info.profileImage && (
            <img
              src={info.profileImage}
              alt={info.fullName || "Candidate portrait"}
              style={{
                width: "68px",
                height: "68px",
                borderRadius: config.layout === "academic" ? "4px" : "9999px",
                objectFit: "cover",
                flexShrink: 0,
              }}
            />
          )}
          <div style={{ minWidth: 0, width: "100%" }}>
            <h1
              style={{
                margin: 0,
                fontFamily: resolvedStyle.headingFont,
                fontSize: `${resolvedStyle.bodySizePt * 2.05}pt`,
                fontWeight: 700,
                lineHeight: 1.12,
                color: onDark ? config.colors.sidebarText : config.colors.primary,
                overflowWrap: "anywhere",
              }}
            >
              {info.fullName || "Your Name"}
            </h1>
            {info.professionalTitle && (
              <div
                style={{
                  marginTop: "3px",
                  fontSize: `${resolvedStyle.bodySizePt * 1.08}pt`,
                  fontWeight: 500,
                  fontFamily: "inherit",
                  color: onDark ? "rgba(248,250,252,0.88)" : resolvedStyle.accentColor,
                  overflowWrap: "anywhere",
                }}
              >
                {info.professionalTitle}
              </div>
            )}
            <div style={{ marginTop: "6px" }}>
              <ContactLinks
                data={data}
                textColor={onDark ? "#FFFFFF" : config.colors.text}
                mutedColor={onDark ? "rgba(248,250,252,0.82)" : config.colors.muted}
                centered={centered}
                stacked={onDark}
                onDark={onDark}
              />
            </div>
          </div>
        </div>
      </header>
    );
  };

  const renderSection = (key: V2SectionKey, onDarkSidebar = false) => {
    const keepIntact =
      key === "languages" ||
      key === "certifications" ||
      key === "achievements" ||
      key === "summary";
    return (
      <section
        key={key}
        data-v2-section={key}
        style={{
          marginBottom: `${resolvedStyle.sectionGapPx}px`,
          width: "100%",
          maxWidth: "none",
          breakInside: keepIntact ? "avoid" : "auto",
          pageBreakInside: keepIntact ? "avoid" : "auto",
        }}
      >
        <Heading
          label={SECTION_LABELS[key]}
          config={config}
          style={resolvedStyle}
          onDarkSidebar={onDarkSidebar}
        />
        {renderSectionBody(key, data, config, resolvedStyle, onDarkSidebar)}
      </section>
    );
  };

  // Full-height continuous sidebar gradient (works seamlessly across page 2+ in preview & print!)
  const sidebarGradient =
    config.layout === "left-sidebar"
      ? `linear-gradient(to right, ${config.colors.sidebarBg} 0%, ${config.colors.sidebarBg} ${sidebarPct}%, ${config.colors.surface} ${sidebarPct}%, ${config.colors.surface} 100%)`
      : config.layout === "right-sidebar"
        ? `linear-gradient(to left, ${config.colors.sidebarBg} 0%, ${config.colors.sidebarBg} ${sidebarPct}%, ${config.colors.surface} ${sidebarPct}%, ${config.colors.surface} 100%)`
        : "none";

  const pageCssMargin = isSidebarLayout ? "0mm" : `${resolvedStyle.marginMm}mm`;

  const innerDocument = (
    <div
      ref={rootRef}
      data-v2-template-id={config.id}
      data-v2-layout={config.layout}
      data-v2-ats-safe={String(config.atsSafe)}
      data-resume-paper="true"
      className={`hirevix-paper-preserve relative bg-white ${className}`}
      style={{
        width: `${dims.width}px`,
        minHeight: `${dims.height}px`,
        boxSizing: "border-box",
        fontFamily: resolvedStyle.bodyFont,
        fontSize: `${resolvedStyle.bodySizePt}pt`,
        lineHeight: resolvedStyle.lineHeight,
        color: config.colors.text,
        backgroundColor: config.colors.surface,
        backgroundImage: isSidebarLayout ? sidebarGradient : "none",
        padding: isSidebarLayout ? 0 : `${resolvedStyle.marginMm}mm`,
        WebkitPrintColorAdjust: "exact",
        printColorAdjust: "exact",
        display: isSidebarLayout ? "flex" : "block",
        flexDirection: config.layout === "right-sidebar" ? "row-reverse" : "row",
      }}
    >
      <style>{`
        @page {
          size: ${dims.cssSize};
          margin: ${pageCssMargin};
        }
        @media print {
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: ${isSidebarLayout ? sidebarGradient : "#ffffff"} !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          [data-v2-template-id="${config.id}"] {
            width: 100% !important;
            min-height: ${isSidebarLayout ? "297mm" : "0"} !important;
            padding: 0 !important;
            box-shadow: none !important;
            margin: 0 !important;
            background: ${isSidebarLayout ? sidebarGradient : "#ffffff"} !important;
          }
          [data-v2-template-id="${config.id}"] a {
            text-decoration: none !important;
            color: ${config.colors.text} !important;
          }
          [data-v2-template-id="${config.id}"] a[data-v2-on-dark="true"] {
            color: #FFFFFF !important;
            text-decoration: none !important;
          }
          [data-v2-template-id="${config.id}"] [data-v2-entry] {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          [data-v2-template-id] h2 {
            break-after: avoid !important;
            page-break-after: avoid !important;
          }
          .v2-page-boundary-guide {
            display: none !important;
          }
        }
      `}</style>

      {isSidebarLayout ? (
        <>
          <aside
            data-v2-sidebar="true"
            style={{
              width: `${sidebarPct}%`,
              flexShrink: 0,
              boxSizing: "border-box",
              color: config.colors.sidebarText,
              padding: `${resolvedStyle.marginMm}mm ${Math.max(8, resolvedStyle.marginMm - 2)}mm`,
            }}
          >
            {renderHeader(true)}
            {sidebarKeys.map((k) => renderSection(k, true))}
          </aside>
          <main
            style={{
              flex: 1,
              minWidth: 0,
              boxSizing: "border-box",
              padding: `${resolvedStyle.marginMm}mm`,
            }}
          >
            {mainKeys.map((k) => renderSection(k, false))}
          </main>
        </>
      ) : (
        <div style={{ width: "100%" }}>
          {renderHeader(false)}
          {config.layout === "two-column" ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: `${config.spacing.columnGapPx}px`,
                width: "100%",
              }}
            >
              <div>{visibleOrderedSections.filter((_, i) => i % 2 === 0).map((k) => renderSection(k, false))}</div>
              <div>{visibleOrderedSections.filter((_, i) => i % 2 === 1).map((k) => renderSection(k, false))}</div>
            </div>
          ) : (
            <div style={{ width: "100%" }}>{visibleOrderedSections.map((k) => renderSection(k, false))}</div>
          )}
        </div>
      )}

      {/* Real A4 / Letter page-boundary guides in preview (hidden in print & thumbnails) */}
      {!isThumbnail &&
        pageCount > 1 &&
        Array.from({ length: pageCount - 1 }, (_, i) => {
          const topPx = (i + 1) * dims.height;
          return (
            <div
              key={topPx}
              className="v2-page-boundary-guide print:hidden pointer-events-none"
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: `${topPx}px`,
                borderTop: "1.5px dashed #94A3B8",
                zIndex: 20,
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <span
                style={{
                  backgroundColor: "#475569",
                  color: "#FFFFFF",
                  fontSize: "9px",
                  fontWeight: 600,
                  padding: "1px 6px",
                  borderRadius: "0 0 0 4px",
                  letterSpacing: "0.04em",
                }}
              >
                Page {i + 2} starts
              </span>
            </div>
          );
        })}
    </div>
  );

  if (isThumbnail) {
    const thumbScale = scale === 1 ? 0.24 : scale;
    return (
      <div
        style={{
          width: `${Math.round(dims.width * thumbScale)}px`,
          height: `${Math.round(dims.height * thumbScale)}px`,
          overflow: "hidden",
          position: "relative",
          backgroundColor: "#FFFFFF",
        }}
        className="pointer-events-none select-none"
      >
        <div
          style={{
            transform: `scale(${thumbScale})`,
            transformOrigin: "top left",
            width: `${dims.width}px`,
          }}
        >
          {innerDocument}
        </div>
      </div>
    );
  }

  return innerDocument;
}

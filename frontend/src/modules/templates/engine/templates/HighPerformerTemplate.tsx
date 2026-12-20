"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, PhotoAvatar,
  MissingContactLinks, UniversalExtraSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function HighPerformerTemplate({ data, theme, font, spacing }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-transparent text-[#171717] ${spc.containerPadding} ${spc.fontSizeClass}`}
    >
      {/* ── HIGH PERFORMER METRIC HEADER ── */}
      <header className="border-b-2 pb-4 mb-5" style={{ borderColor: theme.primary }}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <PhotoAvatar imageUrl={info.profileImage} name={info.fullName} size={72} borderColor={theme.primary} />
            <div>
              <span
                style={{ backgroundColor: `${theme.primary}15`, color: theme.primary }}
                className="text-[10px] font-bold font-mono px-2 py-0.5 rounded uppercase tracking-wider inline-block mb-1"
              >
                High Performer • Quantified Results
              </span>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#171717]">
                {info.fullName || "Your Full Name"}
              </h1>
              {info.professionalTitle && (
                <p className="text-xs font-bold uppercase tracking-wider mt-0.5" style={{ color: theme.primary }}>
                  {info.professionalTitle}
                </p>
              )}
            </div>
          </div>
          <div className="text-right text-[11px] font-mono text-[#5F5F5F] space-y-0.5">
            {info.email && <div>{info.email}</div>}
            <div>{info.phone} {info.location && `• ${info.location}`}</div>
            {info.linkedin && <div className="text-[#171717]">{info.linkedin}</div>}
            {info.github && <div className="text-[#171717]">{info.github}</div>}
            {info.portfolio && <div style={{ color: theme.primary }} className="font-semibold">{info.portfolio}</div>}
            <MissingContactLinks
              info={info}
              alreadyHasGithub={Boolean(info.github)}
              alreadyHasLinkedin={Boolean(info.linkedin)}
              alreadyHasPortfolio={Boolean(info.portfolio)}
              accentColor={theme.primary}
              className="justify-end"
            />
          </div>
        </div>
      </header>

      {/* Summary */}
      {hasSummary(data.summary) && (
        <section className="mb-5 p-3 rounded-lg bg-[#FAF9F7] border border-[#EBE8E3]">
          <h2 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: theme.primary }}>
            High-Impact Executive Profile
          </h2>
          <p className="text-xs leading-relaxed text-[#2C2C2C]">{data.summary}</p>
        </section>
      )}

      {/* ── HIGH-PERFORMER METRIC & ACHIEVEMENT CALLOUT BLOCKS ── */}
      {hasAchievements(data.achievements) && (
        <section className="mb-5 space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
            Key Quantifiable Achievements & KPIs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {data.achievements.map((ach, idx) => (
              <div
                key={ach.id || idx}
                style={{ borderColor: `${theme.primary}30` }}
                className="p-3 rounded-xl border bg-white shadow-2xs space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <strong className="text-xs text-[#171717]">{ach.title}</strong>
                  {ach.date && <span className="text-[10px] font-mono text-[#5F5F5F]">{ach.date}</span>}
                </div>
                <p className="text-[11px] text-[#4A4A4A] leading-snug">{ach.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── EXPERIENCE WITH STRUCTURED IMPACT BLOCKS ── */}
      {hasExperience(data.experience) && (
        <section className="space-y-4 mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
            Career Experience & Measurable Outcomes
          </h2>
          {data.experience.map((exp, idx) => (
            <div key={exp.id || idx} className="space-y-1.5 border-b border-[#F0EFEB] pb-3 last:border-b-0">
              <div className="flex justify-between items-baseline text-xs">
                <div>
                  <strong className="text-[#171717] text-[13px]">{exp.position}</strong>
                  <span className="text-[#5F5F5F]"> - {exp.company}</span>
                  {exp.location && <span className="text-[#73706D] text-[11px]"> ({exp.location})</span>}
                </div>
                <span className="text-[10.5px] font-mono text-[#5F5F5F] whitespace-nowrap ml-2">
                  {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                </span>
              </div>
              {exp.description && <p className="text-xs text-[#3A3A3A] leading-relaxed">{exp.description}</p>}
              {exp.achievements && exp.achievements.length > 0 && (
                <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-[#2D2D2D] pt-0.5">
                  {exp.achievements.map((ach, i) => (
                    <li key={i}>{ach}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* ── PROJECTS / LEADERSHIP ── */}
      {hasProjects(data.projects) && (
        <section className="space-y-2.5 mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
            High-Impact Projects & Systems
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.projects.map((proj, idx) => (
              <div key={proj.id || idx} className="p-2.5 rounded-lg border border-[#EBE8E3] bg-[#FAF9F7] text-xs space-y-1">
                <div className="flex justify-between items-center">
                  <strong className="text-[#171717]">{proj.name}</strong>
                  {proj.url && (
                    <span className="text-[10px] font-mono" style={{ color: theme.primary }}>
                      {proj.url.replace(/^https?:\/\//, "")}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#4A4A4A]">{proj.description}</p>
                {proj.technologies && (
                  <div className="text-[10px] font-mono text-[#5F5F5F]">
                    Stack: {proj.technologies.join(", ")}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── EDUCATION & SKILLS FOOTER ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
        {hasEducation(data.education) && (
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
              Education & Credentials
            </h2>
            {data.education.map((edu, idx) => (
              <div key={edu.id || idx} className="text-xs">
                <strong className="text-[#171717]">{edu.degree}</strong>
                <div className="text-[#5F5F5F]">{edu.institution} {edu.endDate ? `(${edu.endDate})` : ""}</div>
              </div>
            ))}
          </section>
        )}

        {hasSkills(data.skills) && (
          <section className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
              Technical Stack & Competencies
            </h2>
            <div className="text-xs space-y-1 text-[#2D2D2D]">
              {data.skills.technical && <div><strong>Architecture: </strong>{data.skills.technical.join(", ")}</div>}
              {data.skills.languages && <div><strong>Languages: </strong>{data.skills.languages.join(", ")}</div>}
              {data.skills.frameworks && <div><strong>Frameworks: </strong>{data.skills.frameworks.concat(data.skills.tools || []).join(", ")}</div>}
            </div>
          </section>
        )}

        <UniversalExtraSections
          data={data}
          theme={theme}
          renderedSections={["summary", "achievements", "experience", "skills", "projects", "languages"]}
          headingCase="uppercase"
          dividerStyle="accent"
        />
      </div>
    </div>
  );
}

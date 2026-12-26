"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, UniversalExtraSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function ImprintTemplate({ data, theme, font, spacing, headingCase = "uppercase", dividerStyle = "accent" }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-transparent text-[#171717] ${spc.containerPadding} ${spc.fontSizeClass}`}
    >
      {/* ── HEADER ── */}
      <header className="border-b-2 pb-3 mb-4" style={{ borderColor: theme.primary }}>
        <div className="flex justify-between items-baseline flex-wrap gap-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#171717]">
              {info.fullName || "Your Full Name"}
            </h1>
            {info.professionalTitle && (
              <p className="text-xs font-bold uppercase tracking-wider mt-0.5" style={{ color: theme.primary }}>
                {info.professionalTitle}
              </p>
            )}
          </div>
          <div className="text-right text-[11px] font-mono text-[#5F5F5F] space-y-0.5">
            <div>{info.email} {info.phone && `• ${info.phone}`}</div>
            <div>{info.location} {info.linkedin && `• ${info.linkedin}`}</div>
            {(info.github || info.portfolio) && (
              <div style={{ color: theme.primary }}>
                {[info.github, info.portfolio].filter(Boolean).join(" • ")}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="space-y-4">
        {/* Summary: Prominent & readable */}
        {hasSummary(data.summary) && (
          <section className="p-3 rounded-lg bg-[#FAF9F7] border border-[#EBE8E3]">
            <h2 className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: theme.primary }}>
              Executive Career Profile
            </h2>
            <p className="text-xs leading-relaxed text-[#2B2B2B]">{data.summary}</p>
          </section>
        )}

        {/* Experience: Chronological with subtle colored headings */}
        {hasExperience(data.experience) && (
          <section className="space-y-3.5">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
              Experience & Achievements
            </h2>
            {data.experience.map((exp, idx) => (
              <div key={exp.id || idx} className="space-y-1">
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-[#171717]">{exp.position}</span>
                    <span className="text-[#5F5F5F]"> | {exp.company}</span>
                    {exp.location && <span className="text-[#73706D] text-[11px]"> - {exp.location}</span>}
                  </div>
                  <span className="text-[11px] font-mono text-[#5F5F5F] whitespace-nowrap ml-2">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                {exp.description && <p className="text-xs text-[#3A3A3A] leading-relaxed">{exp.description}</p>}
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-[#2B2B2B]">
                    {exp.achievements.map((ach, i) => (
                      <li key={i}>{ach}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Key Achievements */}
        {hasAchievements(data.achievements) && (
          <section className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
              Measurable Key Achievements
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {data.achievements.map((ach, idx) => (
                <div key={ach.id || idx} className="p-2 rounded border border-[#EBE8E3] bg-white">
                  <div className="font-bold text-[#171717]">{ach.title}</div>
                  <div className="text-[11px] text-[#4A4A4A] mt-0.5">{ach.description}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {hasEducation(data.education) && (
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
              Education & Academic Background
            </h2>
            {data.education.map((edu, idx) => (
              <div key={edu.id || idx} className="text-xs flex justify-between items-baseline">
                <div>
                  <strong className="text-[#171717]">{edu.degree}</strong>
                  <span className="text-[#4A4A4A]">, {edu.institution} {edu.location ? `• ${edu.location}` : ""}</span>
                  {edu.grade && <span className="text-[11px] text-[#5F5F5F]"> ({edu.grade})</span>}
                </div>
                <span className="text-[11px] font-mono text-[#5F5F5F]">{edu.endDate}</span>
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {hasSkills(data.skills) && (
          <section className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
              Core Competencies & Tools
            </h2>
            <div className="text-xs text-[#2B2B2B] space-y-0.5">
              {data.skills.technical && data.skills.technical.length > 0 && (
                <div><strong>Technical: </strong>{data.skills.technical.join(", ")}</div>
              )}
              {data.skills.languages && data.skills.languages.length > 0 && (
                <div><strong>Languages: </strong>{data.skills.languages.join(", ")}</div>
              )}
              {data.skills.frameworks && data.skills.frameworks.length > 0 && (
                <div><strong>Frameworks & Libraries: </strong>{data.skills.frameworks.concat(data.skills.tools || []).join(", ")}</div>
              )}
            </div>
          </section>
        )}

        {/* Certifications */}
        {hasCertifications(data.certifications) && (
          <section className="text-xs text-[#2B2B2B] space-y-1">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
              Certifications
            </h2>
            <div>
              {data.certifications.map((c) => `${c.name} (${c.issuer})`).join("; ")}
            </div>
          </section>
        )}

        {/* Languages */}
        {hasLanguages(data.languages) && (
          <section className="text-xs text-[#2B2B2B] space-y-1">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
              Languages
            </h2>
            <div>{data.languages!.join(", ")}</div>
          </section>
        )}

        <UniversalExtraSections
          data={data}
          theme={theme}
          renderedSections={["summary", "experience", "achievements", "education", "skills", "certifications", "languages"]}
          headingCase={headingCase}
          dividerStyle={dividerStyle}
        />
      </div>
    </div>
  );
}

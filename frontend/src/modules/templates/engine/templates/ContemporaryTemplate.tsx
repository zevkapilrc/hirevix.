"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, PhotoAvatar, UniversalExtraSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function ContemporaryTemplate({ data, theme, font, spacing, headingCase = "uppercase", dividerStyle = "accent" }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-transparent text-[#171717] ${spc.containerPadding} ${spc.fontSizeClass}`}
    >
      {/* ── CONTEMPORARY IDENTITY BANNER ── */}
      <header
        style={{
          backgroundColor: `${theme.primary}10`,
          borderColor: `${theme.primary}30`
        }}
        className="p-5 rounded-2xl border mb-6 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <PhotoAvatar imageUrl={info.profileImage} name={info.fullName} size={76} borderColor={theme.primary} />
          <div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: theme.dark }}>
              {info.fullName || "Your Full Name"}
            </h1>
            {info.professionalTitle && (
              <p className="text-xs font-bold uppercase tracking-wider mt-0.5" style={{ color: theme.primary }}>
                {info.professionalTitle}
              </p>
            )}
          </div>
        </div>
        <div className="text-right text-[11px] font-mono text-[#4A4A4A] space-y-0.5">
          {info.email && <div>{info.email}</div>}
          <div>{info.phone} {info.location && `• ${info.location}`}</div>
          {info.linkedin && <div className="text-[#171717]">{info.linkedin}</div>}
          {info.github && <div className="text-[#171717]">{info.github}</div>}
          {info.portfolio && <div className="font-semibold" style={{ color: theme.primary }}>{info.portfolio}</div>}
        </div>
      </header>

      {/* Summary */}
      {hasSummary(data.summary) && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b" style={{ borderColor: `${theme.primary}35`, color: theme.primary }}>
            Profile
          </h2>
          <p className="text-xs leading-relaxed text-[#2C2C2C]">{data.summary}</p>
        </section>
      )}

      {/* Experience */}
      {hasExperience(data.experience) && (
        <section className="space-y-4 mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b" style={{ borderColor: `${theme.primary}35`, color: theme.primary }}>
            Experience
          </h2>
          {data.experience.map((exp, idx) => (
            <div key={exp.id || idx} className="space-y-1">
              <div className="flex justify-between items-baseline text-xs">
                <div>
                  <strong className="text-[#171717]">{exp.position}</strong>
                  <span className="text-[#5F5F5F]"> - {exp.company}</span>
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

      {/* Two Column Grid for Supporting Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left Column: Skills & Education */}
        <div className="space-y-4">
          {hasSkills(data.skills) && (
            <section className="space-y-1.5">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}35`, color: theme.primary }}>
                Core Competencies
              </h2>
              <div className="text-xs space-y-1 text-[#2D2D2D]">
                {data.skills.technical && <div><strong>Technical: </strong>{data.skills.technical.join(", ")}</div>}
                {data.skills.languages && <div><strong>Languages: </strong>{data.skills.languages.join(", ")}</div>}
                {data.skills.frameworks && <div><strong>Frameworks: </strong>{data.skills.frameworks.concat(data.skills.tools || []).join(", ")}</div>}
              </div>
            </section>
          )}

          {hasEducation(data.education) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}35`, color: theme.primary }}>
                Education
              </h2>
              {data.education.map((edu, idx) => (
                <div key={edu.id || idx} className="text-xs">
                  <div className="font-bold text-[#171717]">{edu.degree}</div>
                  <div className="text-[#5F5F5F]">{edu.institution} {edu.endDate ? `(${edu.endDate})` : ""}</div>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Right Column: Achievements & Additional */}
        <div className="space-y-4">
          {hasAchievements(data.achievements) && (
            <section className="space-y-1.5">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}35`, color: theme.primary }}>
                Key Achievements
              </h2>
              {data.achievements.map((ach, idx) => (
                <div key={ach.id || idx} className="text-xs p-2 rounded-lg bg-[#FAF9F7] border border-[#EBE8E3]">
                  <strong className="text-[#171717] block">{ach.title}</strong>
                  <div className="text-[11px] text-[#4A4A4A] mt-0.5">{ach.description}</div>
                </div>
              ))}
            </section>
          )}

          {hasLanguages(data.languages) && (
            <section className="space-y-1">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}35`, color: theme.primary }}>
                Languages
              </h2>
              <div className="text-xs text-[#2D2D2D]">{data.languages!.join(" • ")}</div>
            </section>
          )}
        </div>
      </div>

      <UniversalExtraSections
        data={data}
        theme={theme}
        renderedSections={["summary", "experience", "skills", "education", "achievements", "languages"]}
        headingCase={headingCase}
        dividerStyle={dividerStyle}
      />
    </div>
  );
}

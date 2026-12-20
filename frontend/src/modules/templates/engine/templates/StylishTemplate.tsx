"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, PhotoAvatar, UniversalExtraSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function StylishTemplate({ data, theme, font, spacing, headingCase = "uppercase", dividerStyle = "subtle" }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-transparent text-[#171717] ${spc.containerPadding} ${spc.fontSizeClass}`}
    >
      {/* ── STYLISH HEADER: Recruiter-Focused ── */}
      <header className="border-b-2 pb-4 mb-5 flex justify-between items-end" style={{ borderColor: theme.primary }}>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#171717]">
            {info.fullName || "Your Full Name"}
          </h1>
          {info.professionalTitle && (
            <p className="text-xs font-bold uppercase tracking-widest mt-1" style={{ color: theme.primary }}>
              {info.professionalTitle}
            </p>
          )}
        </div>
        <div className="text-right text-[11px] font-mono text-[#5F5F5F] space-y-0.5">
          {info.email && <div>{info.email}</div>}
          <div>{info.phone} {info.location && `• ${info.location}`}</div>
          {info.linkedin && <div className="text-[#171717]">{info.linkedin}</div>}
          {info.github && <div className="text-[#171717]">{info.github}</div>}
          {info.portfolio && <div style={{ color: theme.primary }}>{info.portfolio}</div>}
        </div>
      </header>

      {/* ── TWO-COLUMN STRUCTURE ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Experience Primary (~65%) */}
        <div className="md:col-span-8 space-y-5">
          {hasSummary(data.summary) && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#E4E2DE]" style={{ color: theme.primary }}>
                Executive Overview
              </h2>
              <p className="text-xs leading-relaxed text-[#2C2C2C]">{data.summary}</p>
            </section>
          )}

          {hasExperience(data.experience) && (
            <section className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b border-[#E4E2DE]" style={{ color: theme.primary }}>
                Professional Experience
              </h2>
              {data.experience.map((exp, idx) => (
                <div key={exp.id || idx} className="space-y-1">
                  <div className="flex justify-between items-baseline text-xs">
                    <div>
                      <strong className="text-[#171717]">{exp.position}</strong>
                      <span className="text-[#5F5F5F]"> - {exp.company}</span>
                    </div>
                    <span className="text-[11px] font-mono text-[#5F5F5F] whitespace-nowrap ml-2">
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

          {hasProjects(data.projects) && (
            <section className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b border-[#E4E2DE]" style={{ color: theme.primary }}>
                Projects & Impact
              </h2>
              {data.projects.map((proj, idx) => (
                <div key={proj.id || idx} className="text-xs space-y-0.5">
                  <div className="flex justify-between items-center">
                    <strong className="text-[#171717]">{proj.name}</strong>
                    {proj.url && <span className="text-[10.5px] font-mono" style={{ color: theme.primary }}>{proj.url.replace(/^https?:\/\//, "")}</span>}
                  </div>
                  <p className="text-xs text-[#3A3A3A]">{proj.description}</p>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* RIGHT COLUMN: Supporting Rail (~35%) */}
        <div className="md:col-span-4 space-y-5 border-l border-[#E4E2DE] pl-5">
          {hasAchievements(data.achievements) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b border-[#E4E2DE]" style={{ color: theme.primary }}>
                Key Highlights
              </h2>
              <div className="space-y-2">
                {data.achievements.map((ach, idx) => (
                  <div key={ach.id || idx} className="p-2 rounded bg-[#FAF9F7] text-xs">
                    <strong className="text-[#171717] block">{ach.title}</strong>
                    <div className="text-[11px] text-[#4A4A4A] mt-0.5">{ach.description}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {hasSkills(data.skills) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b border-[#E4E2DE]" style={{ color: theme.primary }}>
                Skills & Stack
              </h2>
              <div className="space-y-2 text-xs">
                {data.skills.technical && (
                  <div>
                    <span className="font-bold text-[11px] block">Technical:</span>
                    <div className="text-[11px] text-[#4A4A4A]">{data.skills.technical.join(", ")}</div>
                  </div>
                )}
                {data.skills.frameworks && (
                  <div>
                    <span className="font-bold text-[11px] block">Frameworks:</span>
                    <div className="text-[11px] text-[#4A4A4A]">{data.skills.frameworks.join(", ")}</div>
                  </div>
                )}
                {data.skills.tools && (
                  <div>
                    <span className="font-bold text-[11px] block">Tools:</span>
                    <div className="text-[11px] text-[#4A4A4A]">{data.skills.tools.join(", ")}</div>
                  </div>
                )}
              </div>
            </section>
          )}

          {hasEducation(data.education) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b border-[#E4E2DE]" style={{ color: theme.primary }}>
                Education
              </h2>
              {data.education.map((edu, idx) => (
                <div key={edu.id || idx} className="text-xs">
                  <div className="font-bold text-[#171717]">{edu.degree}</div>
                  <div className="text-[#5F5F5F]">{edu.institution}</div>
                  <div className="text-[10.5px] font-mono text-[#73706D]">{edu.endDate}</div>
                </div>
              ))}
            </section>
          )}

          {hasLanguages(data.languages) && (
            <section className="space-y-1">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b border-[#E4E2DE]" style={{ color: theme.primary }}>
                Languages
              </h2>
              <div className="text-xs text-[#3A3A3A] space-y-0.5">
                {data.languages!.map((lang, idx) => (
                  <div key={idx}>• {lang}</div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <UniversalExtraSections
        data={data}
        theme={theme}
        renderedSections={["summary", "experience", "education", "skills", "achievements", "languages"]}
        headingCase={headingCase}
        dividerStyle={dividerStyle}
      />
    </div>
  );
}

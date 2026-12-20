"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, PhotoAvatar, UniversalExtraSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function CreativeTemplate({ data, theme, font, spacing, headingCase = "titlecase", dividerStyle = "accent" }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-transparent text-[#171717] ${spc.containerPadding} ${spc.fontSizeClass}`}
    >
      {/* ── CREATIVE TOP HEADER WITH BOLD COLOR ACCENT STRIP ── */}
      <header className="relative mb-5 pb-4 border-b-2" style={{ borderColor: theme.primary }}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <PhotoAvatar imageUrl={info.profileImage} name={info.fullName} size={76} borderColor={theme.primary} />
            <div>
              <span
                style={{ backgroundColor: `${theme.primary}18`, color: theme.primary }}
                className="text-[10px] font-bold font-mono px-2 py-0.5 rounded uppercase tracking-wider inline-block mb-1"
              >
                Creative & Product Lead
              </span>
              <h1 className="text-3xl font-black tracking-tight text-[#171717]">
                {info.fullName || "Your Full Name"}
              </h1>
              {info.professionalTitle && (
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.primary }}>
                  {info.professionalTitle}
                </p>
              )}
            </div>
          </div>
          <div className="text-right text-[11px] font-mono text-[#5F5F5F] space-y-0.5">
            {info.email && <div>{info.email}</div>}
            <div>{info.phone} {info.location && `• ${info.location}`}</div>
            {info.linkedin && <div className="text-[#171717]">{info.linkedin}</div>}
            {info.portfolio && <div className="font-bold underline" style={{ color: theme.primary }}>{info.portfolio}</div>}
            {info.github && <div>{info.github}</div>}
          </div>
        </div>
      </header>

      {/* ── TWO-COLUMN GRID ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Main Career Content (7 of 12 cols, ~58%) */}
        <div className="md:col-span-7 space-y-5">
          {/* Summary */}
          {hasSummary(data.summary) && (
            <section className="p-3 rounded-xl bg-[#FAF9F7] border border-[#EBE8E3]">
              <h2 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: theme.primary }}>
                Vision & Impact Philosophy
              </h2>
              <p className="text-xs leading-relaxed text-[#2C2C2C]">{data.summary}</p>
            </section>
          )}

          {/* Experience */}
          {hasExperience(data.experience) && (
            <section className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Work History & Projects Led
              </h2>
              {data.experience.map((exp, idx) => (
                <div key={exp.id || idx} className="space-y-1">
                  <div className="flex justify-between items-baseline text-xs">
                    <div>
                      <span className="font-bold text-[#171717]">{exp.position}</span>
                      <span className="text-[#5F5F5F]"> @ {exp.company}</span>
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

          {/* Projects */}
          {hasProjects(data.projects) && (
            <section className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Featured Portfolios & Open Source
              </h2>
              {data.projects.map((proj, idx) => (
                <div key={proj.id || idx} className="text-xs space-y-0.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#171717]">{proj.name}</span>
                    {proj.url && (
                      <span className="text-[10.5px] font-mono underline" style={{ color: theme.primary }}>
                        {proj.url.replace(/^https?:\/\//, "")}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#3A3A3A]">{proj.description}</p>
                  {proj.technologies && (
                    <div className="text-[10.5px] font-mono text-[#5F5F5F]">
                      Tools: {proj.technologies.join(", ")}
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>

        {/* RIGHT COLUMN: Supporting Rail (5 of 12 cols, ~42%) */}
        <div className="md:col-span-5 space-y-5 border-l border-[#EBE8E3] pl-5">
          {/* Key Achievements */}
          {hasAchievements(data.achievements) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Key Achievements
              </h2>
              <div className="space-y-2">
                {data.achievements.map((ach, idx) => (
                  <div key={ach.id || idx} className="p-2 rounded-lg bg-[#FAF9F7] border border-[#EBE8E3] text-xs">
                    <div className="font-bold text-[#171717]">{ach.title}</div>
                    <div className="text-[11px] text-[#4A4A4A] mt-0.5">{ach.description}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills with Pills */}
          {hasSkills(data.skills) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Creative & Tech Toolkit
              </h2>
              <div className="space-y-2 text-xs">
                {data.skills.technical && (
                  <div>
                    <span className="text-[10.5px] font-bold text-[#171717] block mb-1">Architecture & Strategy:</span>
                    <div className="flex flex-wrap gap-1">
                      {data.skills.technical.map((s, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-full text-[10px] bg-[#F1EBEF] text-[#171717]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {data.skills.frameworks && (
                  <div>
                    <span className="text-[10.5px] font-bold text-[#171717] block mb-1">Frameworks:</span>
                    <div className="text-[11px] text-[#4A4A4A]">{data.skills.frameworks.join(", ")}</div>
                  </div>
                )}
                {data.skills.tools && (
                  <div>
                    <span className="text-[10.5px] font-bold text-[#171717] block mb-1">Design & Tools:</span>
                    <div className="text-[11px] text-[#4A4A4A]">{data.skills.tools.join(", ")}</div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Education */}
          {hasEducation(data.education) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Education
              </h2>
              {data.education.map((edu, idx) => (
                <div key={edu.id || idx} className="text-xs">
                  <div className="font-bold text-[#171717]">{edu.degree}</div>
                  <div className="text-[#5F5F5F]">{edu.institution}</div>
                  <div className="text-[10.5px] font-mono text-[#73706D]">{edu.endDate} {edu.grade ? `• ${edu.grade}` : ""}</div>
                </div>
              ))}
            </section>
          )}

          {/* Languages */}
          {hasLanguages(data.languages) && (
            <section className="space-y-1">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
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
        renderedSections={["summary", "experience", "projects", "achievements", "skills", "education", "languages"]}
        headingCase={headingCase}
        dividerStyle={dividerStyle}
      />
    </div>
  );
}

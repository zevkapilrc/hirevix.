"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasSummary, UniversalExtraSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function CrestTemplate({ data, theme, font, spacing, headingCase = "uppercase", dividerStyle = "subtle" }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-transparent text-[#1A1A1A] ${spc.containerPadding} ${spc.fontSizeClass} leading-relaxed`}
    >
      {/* ── EXECUTIVE CREST HEADER: Large Name & Generous Spacing ── */}
      <header className="mb-7 pb-4 border-b border-[#D8D5D0]">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-3xl sm:text-4xl font-light tracking-wide uppercase text-[#0F172A]">
            {info.fullName || "Your Full Name"}
          </h1>
          {info.professionalTitle && (
            <p className="text-xs font-semibold tracking-widest uppercase mt-1.5" style={{ color: theme.primary }}>
              {info.professionalTitle}
            </p>
          )}
          <div className="text-[11px] text-[#51607A] font-mono mt-2.5 flex flex-wrap justify-center gap-x-3 gap-y-1">
            {info.location && <span>{info.location}</span>}
            {info.phone && <span>• {info.phone}</span>}
            {info.email && <span>• {info.email}</span>}
            {info.linkedin && <span>• {info.linkedin}</span>}
            {info.github && <span>• {info.github}</span>}
            {info.portfolio && <span>• {info.portfolio}</span>}
          </div>
        </div>
      </header>

      <div className="space-y-6">
        {/* Executive Summary */}
        {hasSummary(data.summary) && (
          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#0F172A] mb-2 pb-1 border-b border-[#E7E3F5]">
              Executive Profile & Mandate
            </h2>
            <p className="text-xs leading-relaxed text-[#334155]">{data.summary}</p>
          </section>
        )}

        {/* Selected Executive Experience */}
        {hasExperience(data.experience) && (
          <section className="space-y-4">
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#0F172A] mb-2 pb-1 border-b border-[#E7E3F5]">
              Selected Leadership Experience
            </h2>
            {data.experience.map((exp, idx) => (
              <div key={exp.id || idx} className="space-y-1.5">
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-[#0F172A] text-[13px]">{exp.position}</span>
                    <span className="text-[#51607A] font-medium"> - {exp.company}</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#51607A] whitespace-nowrap ml-2">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                {exp.location && <div className="text-[10.5px] text-[#94A3B8]">{exp.location}</div>}
                {exp.description && <p className="text-xs text-[#334155] leading-relaxed">{exp.description}</p>}
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-[#334155]">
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
          <section className="space-y-2">
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#0F172A] mb-2 pb-1 border-b border-[#E7E3F5]">
              Key Accomplishments & Governance
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.achievements.map((ach, idx) => (
                <div key={ach.id || idx} className="p-2.5 rounded bg-[#F8FAFC] border border-[#E7E3F5] text-xs">
                  <strong className="text-[#0F172A] block">{ach.title}</strong>
                  <p className="text-[11px] text-[#475569] mt-0.5 leading-snug">{ach.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Executive Education */}
        {hasEducation(data.education) && (
          <section className="space-y-2">
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#0F172A] mb-2 pb-1 border-b border-[#E7E3F5]">
              Education & Board Governance
            </h2>
            {data.education.map((edu, idx) => (
              <div key={edu.id || idx} className="text-xs flex justify-between items-baseline">
                <div>
                  <strong className="text-[#0F172A]">{edu.degree}</strong>
                  <span className="text-[#475569]">, {edu.institution} {edu.location ? `(${edu.location})` : ""}</span>
                </div>
                <span className="text-[11px] font-mono text-[#51607A]">{edu.endDate}</span>
              </div>
            ))}
          </section>
        )}

        {/* Core Competencies */}
        {hasSkills(data.skills) && (
          <section>
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#0F172A] mb-2 pb-1 border-b border-[#E7E3F5]">
              Executive Competencies & Technical Acumen
            </h2>
            <div className="text-xs text-[#334155] space-y-1">
              {data.skills.technical && data.skills.technical.length > 0 && (
                <div>
                  <strong className="text-[#0F172A]">Leadership & Strategy:</strong> {data.skills.technical.join(" • ")}
                </div>
              )}
              {data.skills.soft && data.skills.soft.length > 0 && (
                <div>
                  <strong className="text-[#0F172A]">Governance:</strong> {data.skills.soft.join(" • ")}
                </div>
              )}
              {data.skills.languages && data.skills.languages.length > 0 && (
                <div>
                  <strong className="text-[#0F172A]">Systems & Technologies:</strong> {data.skills.languages.concat(data.skills.frameworks || []).join(", ")}
                </div>
              )}
            </div>
          </section>
        )}

        <UniversalExtraSections
          data={data}
          theme={theme}
          renderedSections={["summary", "experience", "achievements", "education", "skills"]}
          headingCase={headingCase}
          dividerStyle={dividerStyle}
        />
      </div>
    </div>
  );
}

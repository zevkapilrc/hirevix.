"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function SingleColumnTemplate({ data, theme, font, spacing }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] ${spc.containerPadding} ${spc.fontSizeClass}`}
    >
      {/* ── 1. HEADER ── */}
      <header className="border-b-2 border-[#171717] pb-3 mb-4">
        <h1 className="text-2xl font-bold uppercase tracking-tight text-[#171717]">
          {info.fullName || "Your Full Name"}
        </h1>
        {info.professionalTitle && (
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4A4A4A] mt-0.5">
            {info.professionalTitle}
          </p>
        )}
        <div className="text-[11px] font-mono text-[#5F5F5F] flex flex-wrap gap-x-3 gap-y-0.5 pt-1.5">
          {info.location && <span>{info.location}</span>}
          {info.phone && <span>• {info.phone}</span>}
          {info.email && <span>• {info.email}</span>}
          {info.linkedin && <span>• {info.linkedin}</span>}
          {info.github && <span>• {info.github}</span>}
          {info.portfolio && <span>• {info.portfolio}</span>}
        </div>
      </header>

      <div className="space-y-4">
        {/* 2. Summary */}
        {hasSummary(data.summary) && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#171717]">
              Professional Summary
            </h2>
            <p className="text-xs leading-relaxed text-[#2A2A2A]">{data.summary}</p>
          </section>
        )}

        {/* 3. Key Achievements */}
        {hasAchievements(data.achievements) && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#171717]">
              Key Achievements
            </h2>
            <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-[#2A2A2A]">
              {data.achievements.map((ach, idx) => (
                <li key={ach.id || idx}>
                  <strong>{ach.title}</strong>: {ach.description}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 4. Experience */}
        {hasExperience(data.experience) && (
          <section className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#171717]">
              Professional Experience
            </h2>
            {data.experience.map((exp, idx) => (
              <div key={exp.id || idx} className="space-y-1">
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <strong className="text-[#171717]">{exp.position}</strong>
                    <span className="text-[#4A4A4A]"> - {exp.company}</span>
                    {exp.location && <span className="text-[#73706D] text-[11px]"> ({exp.location})</span>}
                  </div>
                  <span className="text-[11px] font-mono text-[#5F5F5F] whitespace-nowrap ml-2">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                {exp.description && <p className="text-xs text-[#3A3A3A] leading-relaxed">{exp.description}</p>}
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-0.5 text-xs text-[#2A2A2A]">
                    {exp.achievements.map((ach, i) => (
                      <li key={i}>{ach}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* 5. Education */}
        {hasEducation(data.education) && (
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#171717]">
              Education
            </h2>
            {data.education.map((edu, idx) => (
              <div key={edu.id || idx} className="text-xs flex justify-between items-baseline">
                <div>
                  <strong className="text-[#171717]">{edu.degree}</strong>
                  <span className="text-[#4A4A4A]">, {edu.institution} {edu.location ? `• ${edu.location}` : ""}</span>
                  {edu.grade && <span className="text-[#73706D] text-[11px]"> ({edu.grade})</span>}
                </div>
                <span className="text-[11px] font-mono text-[#5F5F5F]">{edu.endDate}</span>
              </div>
            ))}
          </section>
        )}

        {/* 6. Languages */}
        {hasLanguages(data.languages) && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#171717]">
              Languages
            </h2>
            <div className="text-xs text-[#2A2A2A]">
              {data.languages!.join(" • ")}
            </div>
          </section>
        )}

        {/* 7. Core Competencies & Skills */}
        {hasSkills(data.skills) && (
          <section className="space-y-1">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#171717]">
              Core Competencies & Technical Skills
            </h2>
            <div className="text-xs text-[#2A2A2A] space-y-0.5">
              {data.skills.technical && data.skills.technical.length > 0 && (
                <div><strong>Technical: </strong>{data.skills.technical.join(", ")}</div>
              )}
              {data.skills.languages && data.skills.languages.length > 0 && (
                <div><strong>Languages: </strong>{data.skills.languages.join(", ")}</div>
              )}
              {data.skills.frameworks && data.skills.frameworks.length > 0 && (
                <div><strong>Frameworks & Tools: </strong>{data.skills.frameworks.concat(data.skills.tools || []).join(", ")}</div>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

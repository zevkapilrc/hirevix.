"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function ClassicTemplate({ data, theme, font, spacing }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-white text-[#120D2B] ${spc.containerPadding} ${spc.fontSizeClass}`}
    >
      {/* ── CONSERVATIVE CLASSIC HEADER ── */}
      <header className="text-center pb-3 border-b-2 border-[#120D2B] mb-5">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-normal uppercase text-[#120D2B]">
          {info.fullName || "Your Full Name"}
        </h1>
        {info.professionalTitle && (
          <p className="text-xs font-semibold uppercase tracking-wider mt-0.5 text-[#333333]">
            {info.professionalTitle}
          </p>
        )}
        <div className="text-[11px] text-[#444444] font-mono mt-1.5 flex flex-wrap justify-center gap-x-2.5 gap-y-0.5">
          {info.location && <span>{info.location}</span>}
          {info.phone && <span>| {info.phone}</span>}
          {info.email && <span>| {info.email}</span>}
          {info.linkedin && <span>| {info.linkedin}</span>}
          {info.portfolio && <span>| {info.portfolio}</span>}
        </div>
      </header>

      <div className="space-y-4">
        {/* Summary */}
        {hasSummary(data.summary) && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Professional Summary
            </h2>
            <p className="text-xs leading-relaxed text-[#222222]">{data.summary}</p>
          </section>
        )}

        {/* Experience */}
        {hasExperience(data.experience) && (
          <section className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-0.5 mb-2 border-b border-[#120D2B]">
              Professional Experience
            </h2>
            {data.experience.map((exp, idx) => (
              <div key={exp.id || idx} className="space-y-1">
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <strong className="text-[#120D2B]">{exp.company}</strong>
                    {exp.location && <span className="text-[#444444]"> - {exp.location}</span>}
                  </div>
                  <span className="text-[11px] font-mono text-[#444444] whitespace-nowrap ml-2">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#333333]">{exp.position}</div>
                {exp.description && <p className="text-xs text-[#222222] leading-relaxed">{exp.description}</p>}
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-0.5 text-xs text-[#222222]">
                    {exp.achievements.map((ach, i) => (
                      <li key={i}>{ach}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {hasEducation(data.education) && (
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Education
            </h2>
            {data.education.map((edu, idx) => (
              <div key={edu.id || idx} className="text-xs flex justify-between items-baseline">
                <div>
                  <strong className="text-[#120D2B]">{edu.institution}</strong>
                  <span className="text-[#333333]"> - {edu.degree} {edu.location ? `(${edu.location})` : ""}</span>
                  {edu.grade && <span className="text-[#555555]"> • {edu.grade}</span>}
                </div>
                <span className="text-[11px] font-mono text-[#444444]">{edu.endDate}</span>
              </div>
            ))}
          </section>
        )}

        {/* Key Achievements */}
        {hasAchievements(data.achievements) && (
          <section className="space-y-1">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Key Achievements
            </h2>
            <ul className="list-disc list-outside ml-4 space-y-0.5 text-xs text-[#222222]">
              {data.achievements.map((ach, idx) => (
                <li key={ach.id || idx}>
                  <strong>{ach.title}</strong>: {ach.description}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Skills */}
        {hasSkills(data.skills) && (
          <section className="space-y-1">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Core Competencies & Technical Skills
            </h2>
            <div className="text-xs text-[#222222] space-y-0.5">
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

        {/* Certifications & Languages */}
        {(hasCertifications(data.certifications) || hasLanguages(data.languages)) && (
          <section className="text-xs text-[#222222] space-y-0.5">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Additional Credentials
            </h2>
            {hasCertifications(data.certifications) && (
              <div>
                <strong>Certifications: </strong>
                {data.certifications.map((c) => `${c.name} (${c.issuer})`).join("; ")}
              </div>
            )}
            {hasLanguages(data.languages) && (
              <div>
                <strong>Languages: </strong>
                {data.languages!.join(" • ")}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

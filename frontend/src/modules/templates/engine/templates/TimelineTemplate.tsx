"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, PhotoAvatar, UniversalExtraSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function TimelineTemplate({ data, theme, font, spacing, headingCase = "uppercase", dividerStyle = "left-bar" }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-transparent text-[#171717] ${spc.containerPadding} ${spc.fontSizeClass}`}
    >
      {/* ── HEADER ── */}
      <header className="border-b pb-4 mb-5" style={{ borderColor: `${theme.primary}40` }}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <PhotoAvatar imageUrl={info.profileImage} name={info.fullName} size={70} borderColor={theme.primary} />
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
          </div>
          <div className="text-right text-[11px] font-mono text-[#5F5F5F] space-y-0.5">
            {info.email && <div>{info.email}</div>}
            <div>{info.phone} {info.location && `• ${info.location}`}</div>
            {info.linkedin && <div className="text-[#171717]">{info.linkedin}</div>}
            {info.github && <div className="text-[#171717]">{info.github}</div>}
            {info.portfolio && <div style={{ color: theme.primary }}>{info.portfolio}</div>}
          </div>
        </div>
      </header>

      {/* Summary */}
      {hasSummary(data.summary) && (
        <section className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b" style={{ borderColor: `${theme.primary}30`, color: theme.primary }}>
            Career Snapshot
          </h2>
          <p className="text-xs leading-relaxed text-[#2C2C2C]">{data.summary}</p>
        </section>
      )}

      {/* ── VERTICAL TIMELINE SECTION: AUTO-GROWING ── */}
      {hasExperience(data.experience) && (
        <section className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-3 border-b" style={{ borderColor: `${theme.primary}30`, color: theme.primary }}>
            Career Progression Timeline
          </h2>
          <div className="relative pl-6 space-y-5 border-l-2 ml-2" style={{ borderColor: `${theme.primary}35` }}>
            {data.experience.map((exp, idx) => (
              <div key={exp.id || idx} className="relative group">
                {/* Timeline Node Dot */}
                <div
                  style={{ backgroundColor: theme.primary, borderColor: "#FFFFFF" }}
                  className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 shadow-xs transition-transform group-hover:scale-125"
                />

                <div className="space-y-1">
                  <div className="flex flex-wrap justify-between items-baseline gap-1">
                    <span className="font-bold text-xs text-[#171717]">
                      {exp.position} <span className="text-[#5F5F5F]">@ {exp.company}</span>
                    </span>
                    <span
                      style={{ color: theme.primary, backgroundColor: `${theme.primary}12` }}
                      className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full"
                    >
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>

                  {exp.location && <div className="text-[10.5px] text-[#73706D]">{exp.location}</div>}
                  {exp.description && <p className="text-xs text-[#3A3A3A] leading-relaxed pt-0.5">{exp.description}</p>}

                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-[#2D2D2D] pt-0.5">
                      {exp.achievements.map((ach, i) => (
                        <li key={i}>{ach}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Two Column Footer: Education & Skills */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
        {/* Education & Achievements */}
        <div className="space-y-4">
          {hasEducation(data.education) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}30`, color: theme.primary }}>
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

          {hasAchievements(data.achievements) && (
            <section className="space-y-1.5">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}30`, color: theme.primary }}>
                Key Achievements
              </h2>
              {data.achievements.map((ach, idx) => (
                <div key={ach.id || idx} className="text-xs">
                  <strong className="text-[#171717]">{ach.title}</strong>
                  <p className="text-[11px] text-[#4A4A4A]">{ach.description}</p>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Skills & Certifications */}
        <div className="space-y-4">
          {hasSkills(data.skills) && (
            <section className="space-y-1.5">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}30`, color: theme.primary }}>
                Skills & Technologies
              </h2>
              <div className="text-xs space-y-1 text-[#2D2D2D]">
                {data.skills.technical && data.skills.technical.length > 0 && (
                  <div><strong>Technical: </strong>{data.skills.technical.join(", ")}</div>
                )}
                {data.skills.languages && data.skills.languages.length > 0 && (
                  <div><strong>Languages: </strong>{data.skills.languages.join(", ")}</div>
                )}
                {data.skills.frameworks && data.skills.frameworks.length > 0 && (
                  <div><strong>Frameworks: </strong>{data.skills.frameworks.concat(data.skills.tools || []).join(", ")}</div>
                )}
              </div>
            </section>
          )}

          {hasCertifications(data.certifications) && (
            <section className="space-y-1 text-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}30`, color: theme.primary }}>
                Certifications
              </h2>
              {data.certifications.map((cert, idx) => (
                <div key={cert.id || idx}>
                  <strong>{cert.name}</strong> <span className="text-[#5F5F5F]">({cert.issuer})</span>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>

      <UniversalExtraSections
        data={data}
        theme={theme}
        renderedSections={["summary", "experience", "skills", "education", "certifications"]}
        headingCase={headingCase}
        dividerStyle={dividerStyle}
      />
    </div>
  );
}

"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, PhotoAvatar
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function ModernTemplate({ data, theme, font, spacing }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] ${spc.containerPadding} ${spc.fontSizeClass}`}
    >
      {/* ── MODERN EXECUTIVE HEADER ── */}
      <header className="border-b-2 pb-4 mb-5 flex justify-between items-start gap-4" style={{ borderColor: theme.primary }}>
        <div className="flex items-center gap-3.5">
          <PhotoAvatar imageUrl={info.profileImage} name={info.fullName} size={70} borderColor={theme.primary} />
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
        <div className="text-right text-[11px] font-mono text-[#5F5F5F] space-y-0.5">
          {info.email && <div>{info.email}</div>}
          <div>{info.phone} {info.location && `• ${info.location}`}</div>
          {info.linkedin && <div className="text-[#171717]">{info.linkedin}</div>}
          {info.portfolio && <div className="font-semibold" style={{ color: theme.primary }}>{info.portfolio}</div>}
        </div>
      </header>

      {/* Summary */}
      {hasSummary(data.summary) && (
        <section className="mb-5 p-3 rounded-lg bg-[#FAF9F7] border-l-4" style={{ borderColor: theme.primary }}>
          <p className="text-xs leading-relaxed text-[#2C2C2C]">{data.summary}</p>
        </section>
      )}

      {/* ── TWO-COLUMN STRUCTURE ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Main Experience & Achievements (~60%) */}
        <div className="md:col-span-7 space-y-5">
          {hasExperience(data.experience) && (
            <section className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Experience & Product Milestones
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

          {hasAchievements(data.achievements) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Key Strategic Achievements
              </h2>
              <div className="space-y-2">
                {data.achievements.map((ach, idx) => (
                  <div key={ach.id || idx} className="p-2 rounded border border-[#EBE8E3] bg-white text-xs">
                    <strong className="text-[#171717] block">{ach.title}</strong>
                    <div className="text-[11px] text-[#4A4A4A] mt-0.5">{ach.description}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* RIGHT COLUMN: Skills, Education, Training, Languages (~40%) */}
        <div className="md:col-span-5 space-y-5 border-l border-[#EBE8E3] pl-5">
          {hasSkills(data.skills) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Skills & Domains
              </h2>
              <div className="space-y-2 text-xs">
                {data.skills.technical && (
                  <div>
                    <span className="font-bold text-[11px] block text-[#171717]">Domain & Strategy:</span>
                    <div className="text-[11px] text-[#4A4A4A]">{data.skills.technical.join(", ")}</div>
                  </div>
                )}
                {data.skills.languages && (
                  <div>
                    <span className="font-bold text-[11px] block text-[#171717]">Languages & Backend:</span>
                    <div className="text-[11px] text-[#4A4A4A]">{data.skills.languages.join(", ")}</div>
                  </div>
                )}
                {data.skills.frameworks && (
                  <div>
                    <span className="font-bold text-[11px] block text-[#171717]">Frameworks & Tools:</span>
                    <div className="text-[11px] text-[#4A4A4A]">{data.skills.frameworks.concat(data.skills.tools || []).join(", ")}</div>
                  </div>
                )}
              </div>
            </section>
          )}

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

          {hasTraining(data.training) && (
            <section className="space-y-1.5">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Training & Courses
              </h2>
              {data.training!.map((train, idx) => (
                <div key={train.id || idx} className="text-xs">
                  <div className="font-bold text-[#171717]">{train.name}</div>
                  <div className="text-[11px] text-[#5F5F5F]">{train.institution}</div>
                </div>
              ))}
            </section>
          )}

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
    </div>
  );
}

"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, PhotoAvatar
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function DoubleColumnTemplate({ data, theme, font, spacing }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] ${spc.containerPadding} ${spc.fontSizeClass}`}
    >
      {/* ── HEADER ── */}
      <header className="border-b-2 pb-4 mb-5" style={{ borderColor: theme.primary }}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <PhotoAvatar imageUrl={info.profileImage} name={info.fullName} size={64} borderColor={theme.primary} />
            <div>
              <h1 className="text-2xl font-bold tracking-tight uppercase" style={{ color: theme.dark }}>
                {info.fullName || "Your Full Name"}
              </h1>
              {info.professionalTitle && (
                <p className="text-xs font-semibold tracking-wider uppercase mt-0.5" style={{ color: theme.primary }}>
                  {info.professionalTitle}
                </p>
              )}
            </div>
          </div>
          <div className="text-right text-[11px] text-[#5F5F5F] space-y-0.5 font-mono">
            {info.email && <div>{info.email}</div>}
            <div>
              {info.phone} {info.phone && info.location && "•"} {info.location}
            </div>
            {info.linkedin && <div className="text-[#171717]">{info.linkedin}</div>}
            {info.github && <div className="text-[#5F5F5F]">{info.github}</div>}
            {info.portfolio && <div className="font-semibold" style={{ color: theme.primary }}>{info.portfolio}</div>}
          </div>
        </div>
      </header>

      {/* ── TWO-COLUMN GRID (65% / 35%) ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Main Career Story (~65%) */}
        <div className="md:col-span-8 space-y-5">
          {/* Summary */}
          {hasSummary(data.summary) && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider mb-1.5 pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Professional Summary
              </h2>
              <p className="text-xs leading-relaxed text-[#2D2D2D]">{data.summary}</p>
            </section>
          )}

          {/* Experience */}
          {hasExperience(data.experience) && (
            <section className="space-y-3.5">
              <h2 className="text-xs font-bold uppercase tracking-wider mb-2 pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Work Experience
              </h2>
              {data.experience.map((exp, idx) => (
                <div key={exp.id || idx} className="space-y-1">
                  <div className="flex items-start justify-between text-xs">
                    <div>
                      <span className="font-bold text-[#171717]">{exp.position}</span>
                      <span className="text-[#5F5F5F]"> - {exp.company}</span>
                    </div>
                    <span className="text-[11px] font-mono text-[#5F5F5F] whitespace-nowrap ml-2">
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
              ))}
            </section>
          )}

          {/* Education */}
          {hasEducation(data.education) && (
            <section className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider mb-1.5 pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Education
              </h2>
              {data.education.map((edu, idx) => (
                <div key={edu.id || idx} className="text-xs">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-[#171717]">{edu.degree}</span>
                    <span className="text-[11px] font-mono text-[#5F5F5F]">{edu.endDate}</span>
                  </div>
                  <div className="text-[#4A4A4A]">{edu.institution} {edu.location ? `• ${edu.location}` : ""}</div>
                  {edu.grade && <div className="text-[11px] text-[#5F5F5F]">{edu.grade}</div>}
                </div>
              ))}
            </section>
          )}

          {/* Projects */}
          {hasProjects(data.projects) && (
            <section className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider mb-1.5 pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Key Projects
              </h2>
              {data.projects.map((proj, idx) => (
                <div key={proj.id || idx} className="text-xs space-y-0.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#171717]">{proj.name}</span>
                    {proj.url && (
                      <span className="text-[10.5px] font-mono" style={{ color: theme.primary }}>
                        {proj.url.replace(/^https?:\/\//, "")}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#3A3A3A]">{proj.description}</p>
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="text-[10.5px] font-mono text-[#5F5F5F]">
                      Stack: {proj.technologies.join(", ")}
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>

        {/* RIGHT COLUMN: Supporting Rail (~35%) */}
        <div className="md:col-span-4 space-y-5 border-l border-[#EBE8E3] pl-5">
          {/* Key Achievements */}
          {hasAchievements(data.achievements) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Key Achievements
              </h2>
              <div className="space-y-2">
                {data.achievements.map((ach, idx) => (
                  <div key={ach.id || idx} className="p-2 rounded bg-[#FAF9F7] border border-[#EBE8E3] text-xs">
                    <div className="font-bold text-[#171717]">{ach.title}</div>
                    <div className="text-[11px] text-[#4A4A4A] mt-0.5 leading-snug">{ach.description}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {hasSkills(data.skills) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Skills & Proficiencies
              </h2>
              <div className="space-y-2 text-xs">
                {data.skills.technical && data.skills.technical.length > 0 && (
                  <div>
                    <span className="font-bold text-[#171717] block text-[11px] mb-0.5">Technical:</span>
                    <div className="flex flex-wrap gap-1">
                      {data.skills.technical.map((s, i) => (
                        <span key={i} className="px-1.5 py-0.5 rounded text-[10.5px] bg-[#F4F3F0] text-[#171717]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {data.skills.languages && data.skills.languages.length > 0 && (
                  <div>
                    <span className="font-bold text-[#171717] block text-[11px] mb-0.5">Languages & Core:</span>
                    <div className="text-[11px] text-[#4A4A4A]">{data.skills.languages.join(", ")}</div>
                  </div>
                )}
                {data.skills.frameworks && data.skills.frameworks.length > 0 && (
                  <div>
                    <span className="font-bold text-[#171717] block text-[11px] mb-0.5">Frameworks:</span>
                    <div className="text-[11px] text-[#4A4A4A]">{data.skills.frameworks.join(", ")}</div>
                  </div>
                )}
                {data.skills.tools && data.skills.tools.length > 0 && (
                  <div>
                    <span className="font-bold text-[#171717] block text-[11px] mb-0.5">Cloud & Tools:</span>
                    <div className="text-[11px] text-[#4A4A4A]">{data.skills.tools.join(", ")}</div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Training & Courses */}
          {hasTraining(data.training) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Training / Courses
              </h2>
              {data.training!.map((train, idx) => (
                <div key={train.id || idx} className="text-xs">
                  <div className="font-bold text-[#171717]">{train.name}</div>
                  <div className="text-[11px] text-[#5F5F5F]">{train.institution} {train.date ? `• ${train.date}` : ""}</div>
                </div>
              ))}
            </section>
          )}

          {/* Certifications */}
          {hasCertifications(data.certifications) && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 border-b" style={{ borderColor: `${theme.primary}40`, color: theme.primary }}>
                Certifications
              </h2>
              {data.certifications.map((cert, idx) => (
                <div key={cert.id || idx} className="text-xs">
                  <div className="font-bold text-[#171717]">{cert.name}</div>
                  <div className="text-[11px] text-[#5F5F5F]">{cert.issuer} {cert.date ? `• ${cert.date}` : ""}</div>
                </div>
              ))}
            </section>
          )}

          {/* Languages */}
          {hasLanguages(data.languages) && (
            <section className="space-y-1.5">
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

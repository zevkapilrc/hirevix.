"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, PhotoAvatar, UniversalExtraSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function PolishedTemplate({ data, theme, font, spacing, headingCase = "uppercase", dividerStyle = "left-bar" }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;
  const sidebarColor = theme.id === "burgundy" ? "#10152C" : theme.dark || "#172554";

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-transparent text-[#171717] min-h-[1050px] grid grid-cols-1 md:grid-cols-12 shadow-sm border border-[#E4E2DE] ${spc.fontSizeClass}`}
    >
      {/* ── LEFT SIDEBAR: Sophisticated Dark/Colored Column (4 of 12 cols, ~33%) ── */}
      <aside
        style={{ backgroundColor: sidebarColor }}
        className="md:col-span-4 p-5 sm:p-6 text-white space-y-5"
      >
        {/* Profile Photo */}
        {info.profileImage && (
          <div className="flex justify-center pb-1">
            <PhotoAvatar imageUrl={info.profileImage} name={info.fullName} size={88} borderColor="#FFFFFF40" />
          </div>
        )}

        {/* Contact Data in Sidebar */}
        <div className="text-[11px] font-mono space-y-1 text-white/80 border-b border-white/20 pb-3">
          {info.email && <div className="truncate">{info.email}</div>}
          {info.phone && <div>{info.phone}</div>}
          {info.location && <div>{info.location}</div>}
          {info.linkedin && <div className="truncate text-white/90">{info.linkedin}</div>}
          {info.github && <div className="truncate text-white/90">{info.github}</div>}
          {info.portfolio && <div className="truncate font-semibold text-white">{info.portfolio}</div>}
        </div>

        {/* Key Achievements */}
        {hasAchievements(data.achievements) && (
          <section className="space-y-2">
            <h2 className="text-[11px] font-bold uppercase tracking-wider pb-1 border-b border-white/20 text-white">
              Key Achievements
            </h2>
            <div className="space-y-2">
              {data.achievements.map((ach, idx) => (
                <div key={ach.id || idx} className="text-xs">
                  <div className="font-bold text-white text-[11.5px]">{ach.title}</div>
                  <div className="text-[10.5px] text-white/70 leading-snug mt-0.5">{ach.description}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {hasSkills(data.skills) && (
          <section className="space-y-2">
            <h2 className="text-[11px] font-bold uppercase tracking-wider pb-1 border-b border-white/20 text-white">
              Core Skills
            </h2>
            <div className="space-y-2 text-xs">
              {data.skills.technical && data.skills.technical.length > 0 && (
                <div>
                  <span className="text-[10px] text-white/60 uppercase block font-semibold">Technical</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {data.skills.technical.map((s, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded text-[10px] bg-white/15 text-white">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {data.skills.frameworks && data.skills.frameworks.length > 0 && (
                <div>
                  <span className="text-[10px] text-white/60 uppercase block font-semibold">Frameworks</span>
                  <div className="text-[11px] text-white/85">{data.skills.frameworks.join(", ")}</div>
                </div>
              )}
              {data.skills.tools && data.skills.tools.length > 0 && (
                <div>
                  <span className="text-[10px] text-white/60 uppercase block font-semibold">Tools & Cloud</span>
                  <div className="text-[11px] text-white/85">{data.skills.tools.join(", ")}</div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Education */}
        {hasEducation(data.education) && (
          <section className="space-y-2">
            <h2 className="text-[11px] font-bold uppercase tracking-wider pb-1 border-b border-white/20 text-white">
              Education
            </h2>
            {data.education.map((edu, idx) => (
              <div key={edu.id || idx} className="text-xs space-y-0.5">
                <div className="font-bold text-white text-[11.5px]">{edu.degree}</div>
                <div className="text-[11px] text-white/80">{edu.institution}</div>
                <div className="text-[10px] text-white/60 font-mono">{edu.endDate} {edu.grade ? `• ${edu.grade}` : ""}</div>
              </div>
            ))}
          </section>
        )}

        {/* Training */}
        {hasTraining(data.training) && (
          <section className="space-y-1.5">
            <h2 className="text-[11px] font-bold uppercase tracking-wider pb-1 border-b border-white/20 text-white">
              Training
            </h2>
            {data.training!.map((train, idx) => (
              <div key={train.id || idx} className="text-xs">
                <div className="font-bold text-white text-[11px]">{train.name}</div>
                <div className="text-[10px] text-white/70">{train.institution}</div>
              </div>
            ))}
          </section>
        )}

        {/* Languages */}
        {hasLanguages(data.languages) && (
          <section className="space-y-1">
            <h2 className="text-[11px] font-bold uppercase tracking-wider pb-1 border-b border-white/20 text-white">
              Languages
            </h2>
            <div className="text-xs text-white/85 space-y-0.5">
              {data.languages!.map((lang, idx) => (
                <div key={idx}>• {lang}</div>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* ── MAIN COLUMN: Career Narrative (8 of 12 cols, ~67%) ── */}
      <main className="md:col-span-8 p-6 sm:p-7 space-y-5">
        {/* Header Block */}
        <header className="border-b pb-3 mb-4" style={{ borderColor: `${theme.primary}40` }}>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#171717]">
            {info.fullName || "Your Full Name"}
          </h1>
          {info.professionalTitle && (
            <p className="text-xs font-bold uppercase tracking-wider mt-1" style={{ color: theme.primary }}>
              {info.professionalTitle}
            </p>
          )}
        </header>

        {/* Summary */}
        {hasSummary(data.summary) && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b" style={{ borderColor: theme.primary, color: theme.primary }}>
              Executive Summary
            </h2>
            <p className="text-xs leading-relaxed text-[#2C2C2C]">{data.summary}</p>
          </section>
        )}

        {/* Experience */}
        {hasExperience(data.experience) && (
          <section className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b" style={{ borderColor: theme.primary, color: theme.primary }}>
              Experience
            </h2>
            {data.experience.map((exp, idx) => (
              <div key={exp.id || idx} className="space-y-1">
                <div className="flex justify-between items-start text-xs">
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

        {/* Projects */}
        {hasProjects(data.projects) && (
          <section className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b" style={{ borderColor: theme.primary, color: theme.primary }}>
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

        <UniversalExtraSections
          data={data}
          theme={theme}
          renderedSections={["summary", "experience", "projects", "achievements", "skills", "education", "training", "languages"]}
          headingCase={headingCase}
          dividerStyle={dividerStyle}
        />
      </main>
    </div>
  );
}

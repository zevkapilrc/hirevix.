"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, MissingContactLinks, UniversalExtraSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function IvyLeagueTemplate({ data, theme, font, spacing, headingCase = "uppercase", dividerStyle = "solid" }: TemplateProps) {
  const effectiveFont = font || "Georgia";
  const fontStyle = { fontFamily: getFontFamilyCSS(effectiveFont) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-transparent text-[#120D2B] ${spc.containerPadding} ${spc.fontSizeClass}`}
    >
      {/* ── HEADER: Prestigious Centered Format ── */}
      <header className="text-center pb-3 border-b-2 border-[#120D2B] mb-5">
        <h1 className="text-3xl font-serif font-bold tracking-tight text-[#120D2B] uppercase">
          {info.fullName || "Your Full Name"}
        </h1>
        {info.professionalTitle && (
          <p className="text-xs font-serif font-medium uppercase tracking-widest mt-1 text-[#333333]">
            {info.professionalTitle}
          </p>
        )}
        <div className="text-[11px] font-serif text-[#444444] mt-1.5 flex flex-wrap justify-center gap-x-2.5 gap-y-0.5">
          {info.location && <span>{info.location}</span>}
          {info.phone && <span>• {info.phone}</span>}
          {info.email && <span>• {info.email}</span>}
          {info.linkedin && <span>• {info.linkedin}</span>}
          {info.github && <span>• {info.github}</span>}
          {info.portfolio && <span>• {info.portfolio}</span>}
        </div>
      </header>

      <div className="space-y-4">
        {/* 1. Summary */}
        {hasSummary(data.summary) && (
          <section>
            <h2 className="text-xs font-serif font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Professional Summary
            </h2>
            <p className="text-xs leading-relaxed text-[#222222] font-serif">{data.summary}</p>
          </section>
        )}

        {/* 2. Professional Experience */}
        {hasExperience(data.experience) && (
          <section className="space-y-3">
            <h2 className="text-xs font-serif font-bold uppercase tracking-wider pb-0.5 mb-2 border-b border-[#120D2B]">
              Professional Experience
            </h2>
            {data.experience.map((exp, idx) => (
              <div key={exp.id || idx} className="space-y-1">
                <div className="flex justify-between items-baseline text-xs font-serif">
                  <div>
                    <strong className="text-[#120D2B]">{exp.company}</strong>
                    {exp.location && <span className="text-[#444444]">, {exp.location}</span>}
                  </div>
                  <span className="text-[11px] text-[#444444] italic">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <div className="text-xs font-serif italic text-[#333333]">{exp.position}</div>
                {exp.description && <p className="text-xs text-[#222222] leading-relaxed">{exp.description}</p>}
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-[#222222] font-serif">
                    {exp.achievements.map((ach, i) => (
                      <li key={i}>{ach}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* 3. Core Competencies & Skills */}
        {hasSkills(data.skills) && (
          <section>
            <h2 className="text-xs font-serif font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Skills & Areas of Expertise
            </h2>
            <div className="text-xs font-serif space-y-1 text-[#222222]">
              {data.skills.technical && data.skills.technical.length > 0 && (
                <div>
                  <strong>Core Competencies:</strong> {data.skills.technical.join(", ")}
                </div>
              )}
              {data.skills.languages && data.skills.languages.length > 0 && (
                <div>
                  <strong>Languages & Systems:</strong> {data.skills.languages.join(", ")}
                </div>
              )}
              {data.skills.frameworks && data.skills.frameworks.length > 0 && (
                <div>
                  <strong>Frameworks & Tools:</strong> {data.skills.frameworks.concat(data.skills.tools || []).join(", ")}
                </div>
              )}
            </div>
          </section>
        )}

        {/* 4. Training / Courses */}
        {hasTraining(data.training) && (
          <section className="space-y-1.5">
            <h2 className="text-xs font-serif font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Professional Development & Executive Training
            </h2>
            {data.training!.map((train, idx) => (
              <div key={train.id || idx} className="flex justify-between items-baseline text-xs font-serif">
                <div>
                  <strong>{train.name}</strong> - {train.institution}
                </div>
                {train.date && <span className="text-[11px] text-[#444444] italic">{train.date}</span>}
              </div>
            ))}
          </section>
        )}

        {/* 5. Education */}
        {hasEducation(data.education) && (
          <section className="space-y-2">
            <h2 className="text-xs font-serif font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Education & Academic Credentials
            </h2>
            {data.education.map((edu, idx) => (
              <div key={edu.id || idx} className="text-xs font-serif space-y-0.5">
                <div className="flex justify-between items-baseline">
                  <strong>{edu.institution}</strong>
                  <span className="text-[11px] text-[#444444] italic">{edu.endDate}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="italic">{edu.degree} {edu.field ? `in ${edu.field}` : ""}</span>
                  {edu.grade && <span className="text-[11px] text-[#444444]">{edu.grade}</span>}
                </div>
                {edu.honors && edu.honors.length > 0 && (
                  <div className="text-[11px] text-[#444444] pl-2">• Honors: {edu.honors.join(", ")}</div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* 6. Key Achievements & Honors */}
        {hasAchievements(data.achievements) && (
          <section className="space-y-1.5">
            <h2 className="text-xs font-serif font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Key Achievements & Honors
            </h2>
            <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-[#222222] font-serif">
              {data.achievements.map((ach, idx) => (
                <li key={ach.id || idx}>
                  <strong>{ach.title}</strong>: {ach.description} {ach.date ? `(${ach.date})` : ""}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 7. Certifications */}
        {hasCertifications(data.certifications) && (
          <section className="space-y-1 text-xs font-serif">
            <h2 className="text-xs font-serif font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Certifications
            </h2>
            <div>
              {data.certifications.map((c) => `${c.name} (${c.issuer})`).join("; ")}
            </div>
          </section>
        )}

        {/* 8. Languages */}
        {hasLanguages(data.languages) && (
          <section className="space-y-1 text-xs font-serif">
            <h2 className="text-xs font-serif font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Languages
            </h2>
            <div>{data.languages!.join(", ")}</div>
          </section>
        )}

        <UniversalExtraSections
          data={data}
          theme={theme}
          renderedSections={["summary", "experience", "skills", "education", "achievements", "certifications", "languages", "training"]}
          headingCase={headingCase}
          dividerStyle={dividerStyle}
        />
      </div>
    </div>
  );
}

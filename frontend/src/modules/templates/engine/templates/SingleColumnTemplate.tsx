"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, hasPublications, hasAwards,
  hasVolunteer, hasReferences, hasCustomSections, WatermarkBadge,
  UniversalExtraSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";
import { useTemplateEngineStore } from "../../store/useTemplateEngineStore";

export function SingleColumnTemplate({ data, theme, font, spacing, headingCase = "uppercase", dividerStyle = "solid", isThumbnail }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;
  const storeSectionOrder = useTemplateEngineStore((s) => s.sectionOrder);
  const getOrder = (key: string) => {
    if (isThumbnail) return 99;
    const idx = (storeSectionOrder as string[]).indexOf(key);
    return idx === -1 ? 99 : idx;
  };

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-transparent text-[#171717] ${spc.containerPadding} ${spc.fontSizeClass}`}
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

      <div className="flex flex-col gap-4">
        {/* 2. Summary */}
        {hasSummary(data.summary) && (
          <section style={{ order: getOrder("summary") }}>
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#171717]">
              Professional Summary
            </h2>
            <p className="text-xs leading-relaxed text-[#2A2A2A]">{data.summary}</p>
          </section>
        )}

        {/* 3. Key Achievements */}
        {hasAchievements(data.achievements) && (
          <section style={{ order: getOrder("achievements") }}>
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
          <section style={{ order: getOrder("experience") }} className="space-y-3">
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
          <section style={{ order: getOrder("education") }} className="space-y-2">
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
          <section style={{ order: getOrder("languages") }}>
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
          <section style={{ order: getOrder("skills") }} className="space-y-1">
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

        {/* 8. Certifications */}
        {hasCertifications(data.certifications) && (
          <section style={{ order: getOrder("certifications") }} className="space-y-1.5 break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#171717]">
              Licenses & Certifications
            </h2>
            <div className="space-y-1 text-xs">
              {data.certifications.map((cert, idx) => (
                <div key={cert.id || idx} className="flex justify-between items-baseline">
                  <div>
                    <strong className="text-[#171717]">{cert.name}</strong>
                    {cert.issuer && <span className="text-[#4A4A4A]"> - {cert.issuer}</span>}
                  </div>
                  {cert.date && <span className="text-[11px] font-mono text-[#5F5F5F]">{cert.date}</span>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 9. Publications */}
        {hasPublications(data.publications) && (
          <section style={{ order: getOrder("publications") }} className="space-y-1.5 break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#171717]">
              Publications & Research
            </h2>
            <div className="space-y-1 text-xs">
              {data.publications!.map((pub, idx) => (
                <div key={pub.id || idx} className="flex justify-between items-baseline">
                  <div>
                    <strong className="text-[#171717]">&ldquo;{pub.title}&rdquo;</strong>
                    {pub.publisher && <span className="text-[#4A4A4A]"> - {pub.publisher}</span>}
                  </div>
                  {pub.date && <span className="text-[11px] font-mono text-[#5F5F5F]">{pub.date}</span>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 10. Volunteer Experience */}
        {hasVolunteer(data.volunteer) && (
          <section style={{ order: getOrder("volunteer") }} className="space-y-1.5 break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#171717]">
              Volunteer & Community Leadership
            </h2>
            <div className="space-y-1 text-xs">
              {data.volunteer!.map((vol, idx) => (
                <div key={vol.id || idx} className="flex justify-between items-baseline">
                  <div>
                    <strong className="text-[#171717]">{vol.role}</strong>
                    {vol.organization && <span className="text-[#4A4A4A]">, {vol.organization}</span>}
                    {vol.description && <p className="text-[#3A3A3A] mt-0.5">{vol.description}</p>}
                  </div>
                  {vol.date && <span className="text-[11px] font-mono text-[#5F5F5F]">{vol.date}</span>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 11. Custom Sections */}
        {hasCustomSections(data.customSections) && (
          <section style={{ order: getOrder("customSections") }} className="space-y-2 break-inside-avoid">
            {data.customSections!.map((cs, idx) => (
              <div key={cs.id || idx} className="space-y-1">
                <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#171717]">
                  {cs.title}
                </h2>
                {cs.items && cs.items.length > 0 ? (
                  <ul className="list-disc list-outside ml-4 space-y-0.5 text-xs text-[#2A2A2A]">
                    {cs.items.map((it, i) => (
                      <li key={i}>{it}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[#3A3A3A] leading-relaxed">{cs.content}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {/* 12. References */}
        {hasReferences(data.references) && (
          <section style={{ order: getOrder("references") }} className="space-y-1 break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-1.5 border-b border-[#171717]">
              Professional References
            </h2>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {data.references!.map((ref, idx) => (
                <div key={ref.id || idx}>
                  <strong className="text-[#171717]">{ref.name}</strong>
                  {ref.title && <div className="text-[#5F5F5F] text-[11px]">{ref.title}{ref.company ? ` at ${ref.company}` : ""}</div>}
                  {ref.contact && <div className="text-[10.5px] font-mono text-[#73706D]">{ref.contact}</div>}
                </div>
              ))}
            </div>
          </section>
        )}

        <UniversalExtraSections
          data={data}
          theme={theme}
          renderedSections={[
            "summary",
            "achievements",
            "experience",
            "education",
            "languages",
            "skills",
            "certifications",
            "publications",
            "volunteer",
            "customSections",
            "references",
          ]}
          headingCase={headingCase}
          dividerStyle={dividerStyle}
        />

        <WatermarkBadge isPro={Boolean(data.preferences?.isPro)} />
      </div>
    </div>
  );
}

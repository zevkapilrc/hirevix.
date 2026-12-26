"use client";

import React from "react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, UniversalExtraSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";
import { InlineEditableText, useInlineEdit } from "@/src/modules/builder/components/InlineEditContext";
import { useTemplateEngineStore } from "../../store/useTemplateEngineStore";

export function ClassicTemplate({ data, theme, font, spacing, isThumbnail }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;
  const { isInteractive, updateResumeData, onFocusSection } = useInlineEdit();
  const storeSectionOrder = useTemplateEngineStore((s) => s.sectionOrder);
  const getOrder = (key: string) => {
    if (isThumbnail) return 99;
    const idx = (storeSectionOrder as string[]).indexOf(key);
    return idx === -1 ? 99 : idx;
  };

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-transparent text-[#120D2B] ${spc.containerPadding} ${spc.fontSizeClass}`}
    >
      {/* ── CONSERVATIVE CLASSIC HEADER ── */}
      <header className="text-center pb-3 border-b-2 border-[#120D2B] mb-5">
        <InlineEditableText
          as="h1"
          value={info.fullName || ""}
          placeholder="Your Full Name"
          sectionKey="personalInfo"
          onCommit={(val) =>
            updateResumeData((prev) => ({
              ...prev,
              personalInfo: { ...prev.personalInfo, fullName: val },
            }))
          }
          className="text-2xl sm:text-3xl font-bold tracking-normal uppercase text-[#120D2B] block"
        />
        {(info.professionalTitle || isInteractive) && (
          <InlineEditableText
            as="p"
            value={info.professionalTitle || ""}
            placeholder="Professional Title"
            sectionKey="personalInfo"
            onCommit={(val) =>
              updateResumeData((prev) => ({
                ...prev,
                personalInfo: { ...prev.personalInfo, professionalTitle: val },
              }))
            }
            className="text-xs font-semibold uppercase tracking-wider mt-0.5 text-[#333333] block"
          />
        )}
        <div className="text-[11px] text-[#444444] font-mono mt-1.5 flex flex-wrap justify-center gap-x-2.5 gap-y-0.5">
          {(info.location || isInteractive) && (
            <InlineEditableText
              value={info.location || ""}
              placeholder="Location"
              sectionKey="personalInfo"
              onCommit={(val) =>
                updateResumeData((prev) => ({
                  ...prev,
                  personalInfo: { ...prev.personalInfo, location: val },
                }))
              }
            />
          )}
          {(info.phone || isInteractive) && (
            <span>
              |{" "}
              <InlineEditableText
                value={info.phone || ""}
                placeholder="Phone"
                sectionKey="personalInfo"
                onCommit={(val) =>
                  updateResumeData((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, phone: val },
                  }))
                }
              />
            </span>
          )}
          {(info.email || isInteractive) && (
            <span>
              |{" "}
              <InlineEditableText
                value={info.email || ""}
                placeholder="Email"
                sectionKey="personalInfo"
                onCommit={(val) =>
                  updateResumeData((prev) => ({
                    ...prev,
                    personalInfo: { ...prev.personalInfo, email: val },
                  }))
                }
              />
            </span>
          )}
          {info.linkedin && <span>| {info.linkedin}</span>}
          {info.github && <span>| {info.github}</span>}
          {info.portfolio && <span>| {info.portfolio}</span>}
        </div>
      </header>

      <div className="flex flex-col gap-4">
        {/* Summary */}
        {(hasSummary(data.summary) || isInteractive) && (
          <section style={{ order: getOrder("summary") }}>
            <h2
              onClick={() => isInteractive && onFocusSection?.("summary")}
              className="text-xs font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B] cursor-pointer"
            >
              Professional Summary
            </h2>
            <InlineEditableText
              as="p"
              multiline
              value={data.summary || ""}
              placeholder="Write a concise career summary..."
              sectionKey="summary"
              onCommit={(val) => updateResumeData((prev) => ({ ...prev, summary: val }))}
              className="text-xs leading-relaxed text-[#222222] block"
            />
          </section>
        )}

        {/* Experience */}
        {hasExperience(data.experience) && (
          <section style={{ order: getOrder("experience") }} className="space-y-3">
            <h2
              onClick={() => isInteractive && onFocusSection?.("experience")}
              className="text-xs font-bold uppercase tracking-wider pb-0.5 mb-2 border-b border-[#120D2B] cursor-pointer"
            >
              Professional Experience
            </h2>
            {data.experience.map((exp, idx) => (
              <div key={exp.id || idx} className="space-y-1">
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <InlineEditableText
                      value={exp.company || ""}
                      placeholder="Company"
                      sectionKey="experience"
                      onCommit={(val) =>
                        updateResumeData((prev) => ({
                          ...prev,
                          experience: (prev.experience || []).map((item, i) =>
                            (exp.id ? item.id === exp.id : i === idx) ? { ...item, company: val } : item
                          ),
                        }))
                      }
                      className="font-bold text-[#120D2B]"
                    />
                    {exp.location && <span className="text-[#444444]"> - {exp.location}</span>}
                  </div>
                  <span className="text-[11px] font-mono text-[#444444] whitespace-nowrap ml-2">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <InlineEditableText
                  value={exp.position || ""}
                  placeholder="Position"
                  sectionKey="experience"
                  onCommit={(val) =>
                    updateResumeData((prev) => ({
                      ...prev,
                      experience: (prev.experience || []).map((item, i) =>
                        (exp.id ? item.id === exp.id : i === idx) ? { ...item, position: val } : item
                      ),
                    }))
                  }
                  className="text-xs font-semibold text-[#333333] block"
                />
                {exp.description && (
                  <InlineEditableText
                    as="p"
                    multiline
                    value={exp.description}
                    placeholder="Description..."
                    sectionKey="experience"
                    onCommit={(val) =>
                      updateResumeData((prev) => ({
                        ...prev,
                        experience: (prev.experience || []).map((item, i) =>
                          (exp.id ? item.id === exp.id : i === idx) ? { ...item, description: val } : item
                        ),
                      }))
                    }
                    className="text-xs text-[#222222] leading-relaxed block"
                  />
                )}
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-0.5 text-xs text-[#222222]">
                    {exp.achievements.map((ach, i) => (
                      <li key={i}>
                        <InlineEditableText
                          multiline
                          value={ach}
                          placeholder="Achievement..."
                          sectionKey="experience"
                          onCommit={(val) =>
                            updateResumeData((prev) => ({
                              ...prev,
                              experience: (prev.experience || []).map((item, ei) => {
                                if (!(exp.id ? item.id === exp.id : ei === idx)) return item;
                                const next = [...(item.achievements || [])];
                                next[i] = val;
                                return { ...item, achievements: next };
                              }),
                            }))
                          }
                          className="inline-block w-full"
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {hasEducation(data.education) && (
          <section style={{ order: getOrder("education") }} className="space-y-2">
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
          <section style={{ order: getOrder("achievements") }} className="space-y-1">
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
          <section style={{ order: getOrder("skills") }} className="space-y-1">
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

        {/* Certifications */}
        {hasCertifications(data.certifications) && (
          <section style={{ order: getOrder("certifications") }} className="text-xs text-[#222222] space-y-0.5">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Certifications
            </h2>
            <div>
              {data.certifications.map((c) => `${c.name} (${c.issuer})`).join("; ")}
            </div>
          </section>
        )}

        {/* Languages */}
        {hasLanguages(data.languages) && (
          <section style={{ order: getOrder("languages") }} className="text-xs text-[#222222] space-y-0.5">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-0.5 mb-1.5 border-b border-[#120D2B]">
              Languages
            </h2>
            <div>
              {data.languages!.join(" • ")}
            </div>
          </section>
        )}

        <UniversalExtraSections
          data={data}
          theme={theme}
          renderedSections={["summary", "experience", "education", "achievements", "skills", "certifications", "languages"]}
          headingCase="uppercase"
          dividerStyle="solid"
        />
      </div>
    </div>
  );
}

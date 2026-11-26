"use client";

import React from "react";
import {
  Phone,
  Mail,
  Link as LinkIcon,
  MapPin,
  Calendar,
  Plus,
  Trash2,
  Sparkles,
} from "lucide-react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, hasPublications, hasAwards,
  hasVolunteer, hasReferences, hasCustomSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";
import { InlineEditableText, useInlineEdit } from "@/src/modules/builder/components/InlineEditContext";

export function DoubleColumnTemplate({
  data,
  theme,
  font,
  spacing,
  pageNumber = 1,
  columnLayout = "two-col-left",
}: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;
  const { isInteractive, updateResumeData, onFocusSection, onOpenAIAssistant } = useInlineEdit();

  const isFirstPage = pageNumber === 1;
  const showEmpty = isInteractive && isFirstPage;
  const accentColor = theme.primary || "#2563EB";

  const hasSidebarData =
    isFirstPage ||
    hasAchievements(data.achievements) ||
    hasSkills(data.skills) ||
    hasEducation(data.education) ||
    hasTraining(data.training) ||
    hasCertifications(data.certifications) ||
    hasLanguages(data.languages) ||
    hasAwards(data.awards) ||
    hasReferences(data.references);

  // Column layout logic driven directly by Design & Font "Column Layout" cards
  const isSingle = columnLayout === "single" || !hasSidebarData;
  const isRightPrimary = columnLayout === "two-col-right" && hasSidebarData;
  const isBalanced = columnLayout === "two-col-balanced" && hasSidebarData;

  const mainColClass = isSingle
    ? "md:col-span-12"
    : isBalanced
    ? "md:col-span-6"
    : isRightPrimary
    ? "md:col-span-7 md:order-2"
    : "md:col-span-7";

  const sideColClass = isSingle
    ? "md:col-span-12 pt-4 border-t border-[#E2E8F0]"
    : isBalanced
    ? "md:col-span-6"
    : isRightPrimary
    ? "md:col-span-5 md:order-1"
    : "md:col-span-5";

  const flatSkills = Object.entries(data.skills || {})
    .flatMap(([cat, list]) => (Array.isArray(list) ? list.map((name, idx) => ({ cat, name, idx })) : []))
    .filter((s) => Boolean(s.name));

  const updatePersonalField = (field: keyof typeof info, val: string) => {
    updateResumeData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: val },
    }));
  };

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-white text-[#1E293B] ${spc.fontSizeClass}`}
    >
      {/* ── CLEAN WHITE EDITORIAL HEADER (Matching Uploaded Reference) ── */}
      {isFirstPage && (
        <header className="pb-4 mb-4">
          <InlineEditableText
            as="h1"
            value={info.fullName || ""}
            placeholder="YOUR NAME"
            sectionKey="personalInfo"
            ariaLabel="Full Name"
            onCommit={(val) => updatePersonalField("fullName", val)}
            className="text-2xl sm:text-[26px] font-bold tracking-tight uppercase text-[#334155] block leading-tight"
          />
          {(info.professionalTitle || showEmpty) && (
            <InlineEditableText
              as="p"
              value={info.professionalTitle || ""}
              placeholder="The role you are applying for?"
              sectionKey="personalInfo"
              ariaLabel="Professional Title"
              onCommit={(val) => updatePersonalField("professionalTitle", val)}
              className="text-[12.5px] font-semibold mt-0.5 block"
              style={{ color: accentColor }}
            />
          )}

          {/* Crisp Single-Row Contact Strip with Accent Icons */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10.5px] text-[#475569] pt-2">
            {(info.phone || showEmpty) && (
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3 h-3 shrink-0" style={{ color: accentColor }} />
                <InlineEditableText
                  value={info.phone || ""}
                  placeholder="Phone"
                  sectionKey="personalInfo"
                  onCommit={(val) => updatePersonalField("phone", val)}
                />
              </span>
            )}
            {(info.email || showEmpty) && (
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3 h-3 shrink-0" style={{ color: accentColor }} />
                <InlineEditableText
                  value={info.email || ""}
                  placeholder="Email"
                  sectionKey="personalInfo"
                  onCommit={(val) => updatePersonalField("email", val)}
                />
              </span>
            )}
            {(info.linkedin || info.portfolio || showEmpty) && (
              <span className="inline-flex items-center gap-1">
                <LinkIcon className="w-3 h-3 shrink-0" style={{ color: accentColor }} />
                <InlineEditableText
                  value={(info.linkedin || info.portfolio || "").replace(/^https?:\/\//, "")}
                  placeholder="LinkedIn/Portfolio"
                  sectionKey="personalInfo"
                  onCommit={(val) =>
                    updatePersonalField(info.linkedin ? "linkedin" : "portfolio", val)
                  }
                />
              </span>
            )}
            {(info.location || showEmpty) && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 shrink-0" style={{ color: accentColor }} />
                <InlineEditableText
                  value={info.location || ""}
                  placeholder="Location"
                  sectionKey="personalInfo"
                  onCommit={(val) => updatePersonalField("location", val)}
                />
              </span>
            )}
          </div>
        </header>
      )}

      {/* ── MAIN TWO-COLUMN WHITE GRID (Zero Boxy Backgrounds) ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* LEFT / PRIMARY STORY COLUMN */}
        <div className={`${mainColClass} space-y-4`}>
          {/* Summary */}
          {(hasSummary(data.summary) || showEmpty) && (
            <section className="group/sec">
              <div className="flex items-center justify-between border-b-2 border-[#0F172A] pb-0.5 mb-2">
                <h2
                  onClick={() => isInteractive && onFocusSection?.("summary")}
                  className="text-[11.5px] font-bold uppercase tracking-wider text-[#0F172A] cursor-pointer"
                >
                  SUMMARY
                </h2>
                {isInteractive && onOpenAIAssistant && (
                  <button
                    type="button"
                    data-html2pdf-ignore="true"
                    onClick={() =>
                      onOpenAIAssistant(
                        data.summary || "",
                        "Professional Summary",
                        "executive_summary",
                        (improved) => updateResumeData((prev) => ({ ...prev, summary: improved }))
                      )
                    }
                    className="opacity-0 group-hover/sec:opacity-100 transition-opacity inline-flex items-center gap-1 text-[10px] font-semibold text-[#2563EB] bg-transparent border-none cursor-pointer print:hidden"
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>AI Polish</span>
                  </button>
                )}
              </div>
              <InlineEditableText
                as="p"
                multiline
                value={data.summary || ""}
                placeholder="Briefly explain why you're a great fit for the role..."
                sectionKey="summary"
                onCommit={(val) => updateResumeData((prev) => ({ ...prev, summary: val }))}
                className="text-[11px] leading-relaxed text-[#334155] block"
              />
            </section>
          )}

          {/* Experience */}
          {(hasExperience(data.experience) || showEmpty) && (
            <section className="space-y-3 group/expsec">
              <div className="flex items-center justify-between border-b-2 border-[#0F172A] pb-0.5 mb-2">
                <h2
                  onClick={() => isInteractive && onFocusSection?.("experience")}
                  className="text-[11.5px] font-bold uppercase tracking-wider text-[#0F172A] cursor-pointer"
                >
                  EXPERIENCE
                </h2>
                {isInteractive && (
                  <button
                    type="button"
                    data-html2pdf-ignore="true"
                    onClick={() =>
                      updateResumeData((prev) => ({
                        ...prev,
                        experience: [
                          {
                            id: `exp_${Date.now()}`,
                            company: "Company Name",
                            position: "Role / Job Title",
                            location: "City, Country",
                            startDate: "2024",
                            endDate: "Present",
                            current: true,
                            description: "",
                            achievements: ["Highlight your accomplishments using measurable metrics."],
                          },
                          ...(prev.experience || []),
                        ],
                      }))
                    }
                    className="opacity-0 group-hover/expsec:opacity-100 transition-opacity inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#2563EB] bg-transparent border-none cursor-pointer print:hidden"
                  >
                    <Plus className="w-2.5 h-2.5" />
                    <span>Add Role</span>
                  </button>
                )}
              </div>

              {(data.experience || []).map((exp, idx) => (
                <div
                  key={exp.id || idx}
                  className={`space-y-1 group/expitem ${
                    idx > 0 ? "pt-2.5 border-t border-dashed border-[#E2E8F0]" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <InlineEditableText
                        value={exp.position || ""}
                        placeholder="Title"
                        sectionKey="experience"
                        onCommit={(val) =>
                          updateResumeData((prev) => ({
                            ...prev,
                            experience: (prev.experience || []).map((item, i) =>
                              (exp.id ? item.id === exp.id : i === idx) ? { ...item, position: val } : item
                            ),
                          }))
                        }
                        className="font-bold text-[12px] text-[#0F172A] block"
                      />
                      <InlineEditableText
                        value={exp.company || ""}
                        placeholder="Company Name"
                        sectionKey="experience"
                        onCommit={(val) =>
                          updateResumeData((prev) => ({
                            ...prev,
                            experience: (prev.experience || []).map((item, i) =>
                              (exp.id ? item.id === exp.id : i === idx) ? { ...item, company: val } : item
                            ),
                          }))
                        }
                        className="font-semibold text-[11px] block"
                        style={{ color: accentColor }}
                      />
                    </div>
                  </div>

                  {/* Date & Location row */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[10px] text-[#64748B]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-2.5 h-2.5 text-[#94A3B8]" />
                      <InlineEditableText
                        value={exp.startDate || ""}
                        placeholder="Start"
                        sectionKey="experience"
                        onCommit={(val) =>
                          updateResumeData((prev) => ({
                            ...prev,
                            experience: (prev.experience || []).map((item, i) =>
                              (exp.id ? item.id === exp.id : i === idx) ? { ...item, startDate: val } : item
                            ),
                          }))
                        }
                      />
                      <span>-</span>
                      <InlineEditableText
                        value={exp.current ? "Present" : exp.endDate || ""}
                        placeholder="End"
                        sectionKey="experience"
                        onCommit={(val) =>
                          updateResumeData((prev) => ({
                            ...prev,
                            experience: (prev.experience || []).map((item, i) =>
                              (exp.id ? item.id === exp.id : i === idx)
                                ? { ...item, current: val.toLowerCase() === "present", endDate: val }
                                : item
                            ),
                          }))
                        }
                      />
                    </span>
                    {(exp.location || isInteractive) && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-2.5 h-2.5 text-[#94A3B8]" />
                        <InlineEditableText
                          value={exp.location || ""}
                          placeholder="Location"
                          sectionKey="experience"
                          onCommit={(val) =>
                            updateResumeData((prev) => ({
                              ...prev,
                              experience: (prev.experience || []).map((item, i) =>
                                (exp.id ? item.id === exp.id : i === idx) ? { ...item, location: val } : item
                              ),
                            }))
                          }
                        />
                      </span>
                    )}
                  </div>

                  {exp.description && (
                    <InlineEditableText
                      as="p"
                      multiline
                      value={exp.description}
                      placeholder="Role summary..."
                      sectionKey="experience"
                      onCommit={(val) =>
                        updateResumeData((prev) => ({
                          ...prev,
                          experience: (prev.experience || []).map((item, i) =>
                            (exp.id ? item.id === exp.id : i === idx) ? { ...item, description: val } : item
                          ),
                        }))
                      }
                      className="text-[11px] text-[#334155] leading-relaxed block"
                    />
                  )}

                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="list-disc list-outside ml-4 space-y-0.5 text-[11px] text-[#334155]">
                      {exp.achievements.map((ach, i) => (
                        <li key={i} className="group/bullet relative pr-9">
                          <InlineEditableText
                            multiline
                            value={ach}
                            placeholder="Highlight your accomplishments..."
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
                          {isInteractive && (
                            <span
                              data-html2pdf-ignore="true"
                              className="opacity-0 group-hover/bullet:opacity-100 transition-opacity inline-flex items-center gap-0.5 absolute right-0 top-0 print:hidden"
                            >
                              {onOpenAIAssistant && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenAIAssistant(ach, "Experience Bullet", "star_bullet", (improved) =>
                                      updateResumeData((prev) => ({
                                        ...prev,
                                        experience: (prev.experience || []).map((item, ei) => {
                                          if (!(exp.id ? item.id === exp.id : ei === idx)) return item;
                                          const next = [...(item.achievements || [])];
                                          next[i] = improved;
                                          return { ...item, achievements: next };
                                        }),
                                      }))
                                    )
                                  }
                                  className="p-0.5 text-[#2563EB] bg-transparent border-none cursor-pointer"
                                  title="AI Rewrite"
                                >
                                  <Sparkles className="w-2.5 h-2.5" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() =>
                                  updateResumeData((prev) => ({
                                    ...prev,
                                    experience: (prev.experience || []).map((item, ei) => {
                                      if (!(exp.id ? item.id === exp.id : ei === idx)) return item;
                                      return {
                                        ...item,
                                        achievements: (item.achievements || []).filter((_, bi) => bi !== i),
                                      };
                                    }),
                                  }))
                                }
                                className="p-0.5 text-rose-500 bg-transparent border-none cursor-pointer"
                                title="Remove bullet"
                              >
                                <Trash2 className="w-2.5 h-2.5" />
                              </button>
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}

                  {isInteractive && (
                    <div
                      data-html2pdf-ignore="true"
                      className="opacity-0 group-hover/expitem:opacity-100 transition-opacity flex items-center gap-2.5 pt-0.5 print:hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          updateResumeData((prev) => ({
                            ...prev,
                            experience: (prev.experience || []).map((item, i) =>
                              (exp.id ? item.id === exp.id : i === idx)
                                ? { ...item, achievements: [...(item.achievements || []), "New measurable achievement."] }
                                : item
                            ),
                          }))
                        }
                        className="text-[10px] font-semibold text-[#2563EB] hover:underline bg-transparent border-none cursor-pointer p-0"
                      >
                        + Add bullet
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateResumeData((prev) => ({
                            ...prev,
                            experience: (prev.experience || []).filter(
                              (item, i) => !(exp.id ? item.id === exp.id : i === idx)
                            ),
                          }))
                        }
                        className="text-[10px] font-semibold text-rose-500 hover:underline bg-transparent border-none cursor-pointer p-0"
                      >
                        Remove role
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Key Projects */}
          {hasProjects(data.projects) && (
            <section className="space-y-2.5">
              <h2
                onClick={() => isInteractive && onFocusSection?.("projects")}
                className="text-[11.5px] font-bold uppercase tracking-wider text-[#0F172A] pb-0.5 border-b-2 border-[#0F172A] cursor-pointer"
              >
                KEY PROJECTS
              </h2>
              {data.projects.map((proj, idx) => (
                <div
                  key={proj.id || idx}
                  className={`text-[11px] space-y-0.5 ${idx > 0 ? "pt-2 border-t border-dashed border-[#E2E8F0]" : ""}`}
                >
                  <div className="flex justify-between items-center gap-2">
                    <InlineEditableText
                      value={proj.name || ""}
                      placeholder="Project Name"
                      sectionKey="projects"
                      onCommit={(val) =>
                        updateResumeData((prev) => ({
                          ...prev,
                          projects: (prev.projects || []).map((p, pi) =>
                            (proj.id ? p.id === proj.id : pi === idx) ? { ...p, name: val } : p
                          ),
                        }))
                      }
                      className="font-bold text-[#0F172A]"
                    />
                    {proj.url && (
                      <span className="text-[10px] font-mono" style={{ color: accentColor }}>
                        {proj.url.replace(/^https?:\/\//, "")}
                      </span>
                    )}
                  </div>
                  <InlineEditableText
                    as="p"
                    multiline
                    value={proj.description || ""}
                    placeholder="Project summary..."
                    sectionKey="projects"
                    onCommit={(val) =>
                      updateResumeData((prev) => ({
                        ...prev,
                        projects: (prev.projects || []).map((p, pi) =>
                          (proj.id ? p.id === proj.id : pi === idx) ? { ...p, description: val } : p
                        ),
                      }))
                    }
                    className="text-[11px] text-[#334155] block"
                  />
                </div>
              ))}
            </section>
          )}

          {/* Publications / Volunteer / Custom */}
          {hasPublications(data.publications) && (
            <section className="space-y-2 break-inside-avoid">
              <h2 className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2 border-[#0F172A] text-[#0F172A]">
                PUBLICATIONS
              </h2>
              {data.publications!.map((pub, idx) => (
                <div key={pub.id || idx} className="text-[11px]">
                  <div className="font-bold text-[#0F172A]">&quot;{pub.title}&quot;</div>
                  <div className="text-[10px] text-[#64748B]">
                    {pub.publisher} {pub.date ? `• ${pub.date}` : ""}
                  </div>
                </div>
              ))}
            </section>
          )}

          {hasVolunteer(data.volunteer) && (
            <section className="space-y-2 break-inside-avoid">
              <h2 className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2 border-[#0F172A] text-[#0F172A]">
                VOLUNTEER EXPERIENCE
              </h2>
              {data.volunteer!.map((vol, idx) => (
                <div key={vol.id || idx} className="text-[11px]">
                  <div className="font-bold text-[#0F172A]">
                    {vol.role} — <span className="font-normal text-[#475569]">{vol.organization}</span>
                  </div>
                  {vol.description && <div className="text-[10.5px] text-[#334155] mt-0.5">{vol.description}</div>}
                </div>
              ))}
            </section>
          )}

          {hasCustomSections(data.customSections) && (
            <div className="space-y-3 break-inside-avoid">
              {data.customSections!.map((cs, idx) => (
                <section key={cs.id || idx} className="space-y-1">
                  <h2 className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2 border-[#0F172A] text-[#0F172A]">
                    {cs.title}
                  </h2>
                  {cs.items && cs.items.length > 0 ? (
                    <ul className="list-disc list-outside ml-4 space-y-0.5 text-[11px] text-[#334155]">
                      {cs.items.map((it, i) => (
                        <li key={i}>{it}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[11px] text-[#334155] leading-relaxed">{cs.content}</p>
                  )}
                </section>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT / SUPPORTING CLEAN WHITE COLUMN (Zero Box Backgrounds) */}
        {hasSidebarData && (
          <div className={`${sideColClass} space-y-4`}>
            {/* Key Achievements */}
            {(hasAchievements(data.achievements) || showEmpty) && (
              <section className="space-y-2 group/achsec">
                <div className="flex items-center justify-between border-b-2 border-[#0F172A] pb-0.5">
                  <h2
                    onClick={() => isInteractive && onFocusSection?.("achievements")}
                    className="text-[11.5px] font-bold uppercase tracking-wider text-[#0F172A] cursor-pointer"
                  >
                    KEY ACHIEVEMENTS
                  </h2>
                  {isInteractive && (
                    <button
                      type="button"
                      data-html2pdf-ignore="true"
                      onClick={() =>
                        updateResumeData((prev) => ({
                          ...prev,
                          achievements: [
                            ...(prev.achievements || []),
                            {
                              id: `ach_${Date.now()}`,
                              title: "Your Achievement",
                              description: "Describe what you did and the impact it had.",
                              date: "2024",
                            },
                          ],
                        }))
                      }
                      className="opacity-0 group-hover/achsec:opacity-100 transition-opacity inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#2563EB] bg-transparent border-none cursor-pointer print:hidden"
                    >
                      <Plus className="w-2.5 h-2.5" />
                      <span>Add</span>
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  {(data.achievements || []).map((ach, idx) => (
                    <div
                      key={ach.id || idx}
                      className={`text-[11px] ${idx > 0 ? "pt-2 border-t border-dashed border-[#E2E8F0]" : ""}`}
                    >
                      <InlineEditableText
                        value={ach.title || ""}
                        placeholder="Your Achievement"
                        sectionKey="achievements"
                        onCommit={(val) =>
                          updateResumeData((prev) => ({
                            ...prev,
                            achievements: (prev.achievements || []).map((a, ai) =>
                              (ach.id ? a.id === ach.id : ai === idx) ? { ...a, title: val } : a
                            ),
                          }))
                        }
                        className="font-bold text-[#0F172A] block"
                      />
                      <InlineEditableText
                        multiline
                        value={ach.description || ""}
                        placeholder="Describe what you did and the impact it had."
                        sectionKey="achievements"
                        onCommit={(val) =>
                          updateResumeData((prev) => ({
                            ...prev,
                            achievements: (prev.achievements || []).map((a, ai) =>
                              (ach.id ? a.id === ach.id : ai === idx) ? { ...a, description: val } : a
                            ),
                          }))
                        }
                        className="text-[10.5px] text-[#475569] mt-0.5 leading-snug block"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Skills (Clean Underline Typography — No Gray Boxes) */}
            {(hasSkills(data.skills) || showEmpty) && (
              <section className="space-y-2 group/skillsec">
                <div className="flex items-center justify-between border-b-2 border-[#0F172A] pb-0.5">
                  <h2
                    onClick={() => isInteractive && onFocusSection?.("technicalSkills")}
                    className="text-[11.5px] font-bold uppercase tracking-wider text-[#0F172A] cursor-pointer"
                  >
                    SKILLS
                  </h2>
                  {isInteractive && (
                    <button
                      type="button"
                      data-html2pdf-ignore="true"
                      onClick={() =>
                        updateResumeData((prev) => ({
                          ...prev,
                          skills: {
                            ...prev.skills,
                            technical: [...(prev.skills?.technical || []), "New Skill"],
                          },
                        }))
                      }
                      className="opacity-0 group-hover/skillsec:opacity-100 transition-opacity inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#2563EB] bg-transparent border-none cursor-pointer print:hidden"
                    >
                      <Plus className="w-2.5 h-2.5" />
                      <span>Add</span>
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-x-2.5 gap-y-1.5">
                  {flatSkills.slice(0, 18).map((skill, i) => (
                    <span
                      key={`${skill.cat}-${skill.idx}-${i}`}
                      className="group/chip inline-flex items-center gap-1 pb-0.5 border-b border-[#CBD5E1] text-[10.5px] font-semibold text-[#1E293B]"
                    >
                      <InlineEditableText
                        value={skill.name}
                        placeholder="Skill"
                        sectionKey="technicalSkills"
                        onCommit={(val) =>
                          updateResumeData((prev) => {
                            const catKey = skill.cat as keyof typeof prev.skills;
                            const list = [...(prev.skills?.[catKey] || [])];
                            if (!val.trim()) list.splice(skill.idx, 1);
                            else list[skill.idx] = val.trim();
                            return { ...prev, skills: { ...prev.skills, [catKey]: list } };
                          })
                        }
                      />
                      {isInteractive && (
                        <button
                          type="button"
                          data-html2pdf-ignore="true"
                          onClick={() =>
                            updateResumeData((prev) => {
                              const catKey = skill.cat as keyof typeof prev.skills;
                              const list = [...(prev.skills?.[catKey] || [])];
                              list.splice(skill.idx, 1);
                              return { ...prev, skills: { ...prev.skills, [catKey]: list } };
                            })
                          }
                          className="hidden group-hover/chip:inline-flex text-slate-400 hover:text-rose-600 text-[10px] font-bold leading-none border-none bg-transparent cursor-pointer p-0 print:hidden"
                        >
                          ×
                        </button>
                      )}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {(hasEducation(data.education) || showEmpty) && (
              <section className="space-y-2 group/edusec">
                <div className="flex items-center justify-between border-b-2 border-[#0F172A] pb-0.5">
                  <h2
                    onClick={() => isInteractive && onFocusSection?.("education")}
                    className="text-[11.5px] font-bold uppercase tracking-wider text-[#0F172A] cursor-pointer"
                  >
                    EDUCATION
                  </h2>
                  {isInteractive && (
                    <button
                      type="button"
                      data-html2pdf-ignore="true"
                      onClick={() =>
                        updateResumeData((prev) => ({
                          ...prev,
                          education: [
                            ...(prev.education || []),
                            {
                              id: `edu_${Date.now()}`,
                              degree: "Degree and Field of Study",
                              field: "Computer Science",
                              institution: "School or University",
                              startDate: "2018",
                              endDate: "2022",
                              location: "Location",
                            },
                          ],
                        }))
                      }
                      className="opacity-0 group-hover/edusec:opacity-100 transition-opacity inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#2563EB] bg-transparent border-none cursor-pointer print:hidden"
                    >
                      <Plus className="w-2.5 h-2.5" />
                      <span>Add</span>
                    </button>
                  )}
                </div>
                {(data.education || []).map((edu, idx) => (
                  <div
                    key={edu.id || idx}
                    className={`text-[11px] space-y-0.5 ${idx > 0 ? "pt-2 border-t border-dashed border-[#E2E8F0]" : ""}`}
                  >
                    <InlineEditableText
                      value={edu.degree || ""}
                      placeholder="Degree and Field of Study"
                      sectionKey="education"
                      onCommit={(val) =>
                        updateResumeData((prev) => ({
                          ...prev,
                          education: (prev.education || []).map((e, ei) =>
                            (edu.id ? e.id === edu.id : ei === idx) ? { ...e, degree: val } : e
                          ),
                        }))
                      }
                      className="font-bold text-[#0F172A] block"
                    />
                    <InlineEditableText
                      value={edu.institution || ""}
                      placeholder="School or University"
                      sectionKey="education"
                      onCommit={(val) =>
                        updateResumeData((prev) => ({
                          ...prev,
                          education: (prev.education || []).map((e, ei) =>
                            (edu.id ? e.id === edu.id : ei === idx) ? { ...e, institution: val } : e
                          ),
                        }))
                      }
                      className="font-semibold text-[10.5px] block"
                      style={{ color: accentColor }}
                    />
                    <div className="flex flex-wrap items-center gap-x-2 text-[10px] text-[#64748B]">
                      <span>
                        {edu.startDate ? `${edu.startDate} - ` : ""}
                        {edu.endDate}
                      </span>
                      {edu.location && <span>• {edu.location}</span>}
                    </div>
                  </div>
                ))}
              </section>
            )}

            {/* Training / Courses */}
            {hasTraining(data.training) && (
              <section className="space-y-2">
                <h2
                  onClick={() => isInteractive && onFocusSection?.("internships")}
                  className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2 border-[#0F172A] text-[#0F172A] cursor-pointer"
                >
                  TRAINING / COURSES
                </h2>
                {data.training!.map((train, idx) => (
                  <div
                    key={train.id || idx}
                    className={`text-[11px] ${idx > 0 ? "pt-1.5 border-t border-dashed border-[#E2E8F0]" : ""}`}
                  >
                    <InlineEditableText
                      value={train.name || ""}
                      placeholder="Course Title"
                      sectionKey="internships"
                      onCommit={(val) =>
                        updateResumeData((prev) => ({
                          ...prev,
                          training: (prev.training || []).map((t, ti) =>
                            (train.id ? t.id === train.id : ti === idx) ? { ...t, name: val } : t
                          ),
                        }))
                      }
                      className="font-bold text-[#0F172A] block"
                    />
                    <InlineEditableText
                      value={train.institution || ""}
                      placeholder="Institution"
                      sectionKey="internships"
                      onCommit={(val) =>
                        updateResumeData((prev) => ({
                          ...prev,
                          training: (prev.training || []).map((t, ti) =>
                            (train.id ? t.id === train.id : ti === idx) ? { ...t, institution: val } : t
                          ),
                        }))
                      }
                      className="text-[10px] text-[#64748B] block"
                    />
                  </div>
                ))}
              </section>
            )}

            {/* Certifications */}
            {hasCertifications(data.certifications) && (
              <section className="space-y-1.5">
                <h2 className="text-[11.5px] font-bold uppercase tracking-wider pb-0.5 border-b-2 border-[#0F172A] text-[#0F172A]">
                  CERTIFICATIONS
                </h2>
                {data.certifications.map((cert, idx) => (
                  <div key={cert.id || idx} className="text-[11px]">
                    <div className="font-bold text-[#0F172A]">{cert.name}</div>
                    <div className="text-[10px] text-[#64748B]">
                      {cert.issuer} {cert.date ? `• ${cert.date}` : ""}
                    </div>
                  </div>
                ))}
              </section>
            )}

            {/* Languages (Vertical Bar Indicators Matching Uploaded Reference) */}
            {(hasLanguages(data.languages) || showEmpty) && (
              <section className="space-y-2 group/langsec">
                <div className="flex items-center justify-between border-b-2 border-[#0F172A] pb-0.5">
                  <h2
                    onClick={() => isInteractive && onFocusSection?.("languages")}
                    className="text-[11.5px] font-bold uppercase tracking-wider text-[#0F172A] cursor-pointer"
                  >
                    LANGUAGES
                  </h2>
                  {isInteractive && (
                    <button
                      type="button"
                      data-html2pdf-ignore="true"
                      onClick={() =>
                        updateResumeData((prev) => ({
                          ...prev,
                          languages: [...(prev.languages || []), "Language (Proficient)"],
                        }))
                      }
                      className="opacity-0 group-hover/langsec:opacity-100 transition-opacity inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#2563EB] bg-transparent border-none cursor-pointer print:hidden"
                    >
                      <Plus className="w-2.5 h-2.5" />
                      <span>Add</span>
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  {(data.languages || []).map((lang, idx) => {
                    const parts = lang.split("(");
                    const langName = parts[0].trim();
                    const langLevel = parts[1] ? parts[1].replace(")", "").trim() : "Fluent";
                    const levelCount = idx === 0 ? 5 : idx === 1 ? 4 : 3;
                    return (
                      <div key={idx} className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <InlineEditableText
                            value={lang}
                            placeholder="Language (Level)"
                            sectionKey="languages"
                            onCommit={(val) =>
                              updateResumeData((prev) => {
                                const next = [...(prev.languages || [])];
                                if (!val.trim()) next.splice(idx, 1);
                                else next[idx] = val.trim();
                                return { ...prev, languages: next };
                              })
                            }
                            className="font-semibold text-[11px] text-[#0F172A] block truncate"
                          />
                          {langName !== lang && (
                            <span className="text-[9.5px] text-[#64748B] block leading-none">{langLevel}</span>
                          )}
                        </div>
                        <div className="flex items-center gap-0.5 shrink-0">
                          {[1, 2, 3, 4, 5].map((bar) => (
                            <span
                              key={bar}
                              className="w-1 h-3 rounded-full"
                              style={{
                                backgroundColor: bar <= levelCount ? accentColor : "#CBD5E1",
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

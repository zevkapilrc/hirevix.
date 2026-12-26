"use client";

import React from "react";
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  Plus,
  Trash2,
  Sparkles,
  Camera,
} from "lucide-react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasAchievements, hasLanguages,
  hasTraining, hasSummary, PhotoAvatar, UniversalExtraSections
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";
import { InlineEditableText, useInlineEdit } from "@/src/modules/builder/components/InlineEditContext";

export function ElegantTemplate({
  data,
  theme,
  font,
  spacing,
  pageNumber = 1,
  headingCase = "uppercase",
  dividerStyle = "solid",
}: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;
  const sidebarBg = "#162238";

  const { isInteractive, updateResumeData, onOpenAIAssistant, onFocusSection } = useInlineEdit();
  const isFirstPage = pageNumber === 1;
  const showEmptyPlaceholders = isInteractive && isFirstPage;
  const hasSidebarContent =
    isFirstPage ||
    hasAchievements(data.achievements) ||
    hasLanguages(data.languages) ||
    hasEducation(data.education) ||
    hasTraining(data.training);

  // Helpers to update canonical full ResumeData safely across multi-page slices
  const updatePersonalField = (field: keyof typeof info, val: string | undefined) => {
    updateResumeData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: val },
    }));
  };

  const updateExperienceField = (expId: string | undefined, idxFallback: number, patch: Record<string, any>) => {
    updateResumeData((prev) => ({
      ...prev,
      experience: (prev.experience || []).map((item, i) =>
        (expId ? item.id === expId : i === idxFallback) ? { ...item, ...patch } : item
      ),
    }));
  };

  const updateExperienceBullet = (expId: string | undefined, idxFallback: number, bulletIdx: number, val: string) => {
    updateResumeData((prev) => ({
      ...prev,
      experience: (prev.experience || []).map((item, i) => {
        if (!(expId ? item.id === expId : i === idxFallback)) return item;
        const nextBullets = [...(item.achievements || [])];
        nextBullets[bulletIdx] = val;
        return { ...item, achievements: nextBullets };
      }),
    }));
  };

  const addExperienceBullet = (expId: string | undefined, idxFallback: number) => {
    updateResumeData((prev) => ({
      ...prev,
      experience: (prev.experience || []).map((item, i) => {
        if (!(expId ? item.id === expId : i === idxFallback)) return item;
        return {
          ...item,
          achievements: [...(item.achievements || []), "Delivered measurable impact by improving key system metric."],
        };
      }),
    }));
  };

  const removeExperienceBullet = (expId: string | undefined, idxFallback: number, bulletIdx: number) => {
    updateResumeData((prev) => ({
      ...prev,
      experience: (prev.experience || []).map((item, i) => {
        if (!(expId ? item.id === expId : i === idxFallback)) return item;
        return {
          ...item,
          achievements: (item.achievements || []).filter((_, bi) => bi !== bulletIdx),
        };
      }),
    }));
  };

  const handleAddExperience = () => {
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
          description: "Key responsibilities and scope of ownership.",
          achievements: ["Quantified achievement showing measurable business impact."],
          technologies: [],
        },
        ...(prev.experience || []),
      ],
    }));
  };

  const handleRemoveExperience = (expId: string | undefined, idxFallback: number) => {
    updateResumeData((prev) => ({
      ...prev,
      experience: (prev.experience || []).filter((item, i) => !(expId ? item.id === expId : i === idxFallback)),
    }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      updatePersonalField("profileImage", reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const flatSkills = Object.entries(data.skills || {}).flatMap(([cat, list]) =>
    Array.isArray(list) ? list.map((name, idx) => ({ cat, name, idx })) : []
  ).filter((s) => Boolean(s.name));

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-transparent text-[#171717] min-h-[1050px] grid grid-cols-1 md:grid-cols-12 ${spc.fontSizeClass}`}
    >
      {/* ── LEFT COLUMN: Main Career Story (~62% width, or full width on continuation page if sidebar is complete) ── */}
      <main className={`${hasSidebarContent ? "md:col-span-8" : "md:col-span-12"} p-6 sm:p-7 space-y-4`}>
        {/* Name & Title Header */}
        <header className="border-b pb-3 mb-3" style={{ borderColor: `${theme.primary}30` }}>
          <InlineEditableText
            as="h1"
            value={info.fullName || ""}
            placeholder="YOUR NAME"
            sectionKey="personalInfo"
            ariaLabel="Full Name"
            onCommit={(val) => updatePersonalField("fullName", val)}
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] uppercase block"
          />
          <div className="mt-0.5">
            <InlineEditableText
              as="p"
              value={info.professionalTitle || ""}
              placeholder="Target Role / Title"
              sectionKey="personalInfo"
              ariaLabel="Professional Title"
              onCommit={(val) => updatePersonalField("professionalTitle", val)}
              className="text-xs font-semibold text-[#2563EB] tracking-wide inline-block"
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#64748B] pt-2">
            {(info.phone || isInteractive) && (
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3 h-3 text-[#2563EB] shrink-0" />
                <InlineEditableText
                  value={info.phone || ""}
                  placeholder="Phone"
                  sectionKey="personalInfo"
                  onCommit={(val) => updatePersonalField("phone", val)}
                />
              </span>
            )}
            {(info.email || isInteractive) && (
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3 h-3 text-[#2563EB] shrink-0" />
                <InlineEditableText
                  value={info.email || ""}
                  placeholder="Email"
                  sectionKey="personalInfo"
                  onCommit={(val) => updatePersonalField("email", val)}
                />
              </span>
            )}
            {(info.portfolio || info.linkedin || isInteractive) && (
              <span className="inline-flex items-center gap-1">
                <Globe className="w-3 h-3 text-[#2563EB] shrink-0" />
                <InlineEditableText
                  value={(info.portfolio || info.linkedin || "").replace(/^https?:\/\//, "")}
                  placeholder="Website / LinkedIn"
                  sectionKey="personalInfo"
                  onCommit={(val) =>
                    updatePersonalField(info.portfolio ? "portfolio" : "linkedin", val)
                  }
                />
              </span>
            )}
            {(info.github || isInteractive) && (
              <span className="inline-flex items-center gap-1">
                <Globe className="w-3 h-3 text-[#2563EB] shrink-0" />
                <InlineEditableText
                  value={(info.github || "").replace(/^https?:\/\//, "")}
                  placeholder="GitHub"
                  sectionKey="personalInfo"
                  onCommit={(val) => updatePersonalField("github", val)}
                />
              </span>
            )}
            {(info.location || isInteractive) && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#2563EB] shrink-0" />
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

        {/* Professional Summary */}
        {(hasSummary(data.summary) || showEmptyPlaceholders) && (
          <section className="group/sec relative">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-1 mb-1.5">
              <h2
                onClick={() => isInteractive && onFocusSection?.("summary")}
                className="text-xs font-bold uppercase tracking-wider text-[#0F172A] cursor-pointer"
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
                      (newText) => updateResumeData((prev) => ({ ...prev, summary: newText }))
                    )
                  }
                  className="opacity-0 group-hover/sec:opacity-100 transition-opacity inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB] text-[10px] font-semibold cursor-pointer border-none print:hidden"
                  title="Enhance summary with AI"
                >
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>AI Rewrite</span>
                </button>
              )}
            </div>
            <InlineEditableText
              as="p"
              multiline
              value={data.summary || ""}
              placeholder="Write a concise 2-3 sentence summary highlighting your core expertise and measurable impact..."
              sectionKey="summary"
              onCommit={(val) => updateResumeData((prev) => ({ ...prev, summary: val }))}
              className="text-xs leading-relaxed text-[#334155] block"
            />
          </section>
        )}

        {/* Experience */}
        {(hasExperience(data.experience) || showEmptyPlaceholders) && (
          <section className="space-y-3 group/expsec">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-1 mb-1.5">
              <h2
                onClick={() => isInteractive && onFocusSection?.("experience")}
                className="text-xs font-bold uppercase tracking-wider text-[#0F172A] cursor-pointer"
              >
                EXPERIENCE
              </h2>
              {isInteractive && (
                <button
                  type="button"
                  data-html2pdf-ignore="true"
                  onClick={handleAddExperience}
                  className="opacity-0 group-hover/expsec:opacity-100 transition-opacity inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB] text-[10px] font-semibold cursor-pointer border-none print:hidden"
                >
                  <Plus className="w-2.5 h-2.5" />
                  <span>Add Role</span>
                </button>
              )}
            </div>
            {(data.experience || []).map((exp, idx) => (
              <div key={exp.id || idx} className="space-y-1 group/expitem relative rounded-sm">
                <div className="flex justify-between items-start text-xs gap-2">
                  <div className="min-w-0 flex-1">
                    <InlineEditableText
                      value={exp.position || ""}
                      placeholder="Position / Title"
                      sectionKey="experience"
                      onCommit={(val) => updateExperienceField(exp.id, idx, { position: val })}
                      className="font-bold text-[#0F172A] block"
                    />
                    <InlineEditableText
                      value={exp.company || ""}
                      placeholder="Company Name"
                      sectionKey="experience"
                      onCommit={(val) => updateExperienceField(exp.id, idx, { company: val })}
                      className="text-[#2563EB] font-semibold text-[11.5px] inline-block"
                    />
                  </div>
                  <div className="text-right shrink-0 flex flex-col items-end">
                    <div className="text-[10.5px] font-medium text-[#64748B] whitespace-nowrap flex items-center gap-1">
                      <InlineEditableText
                        value={exp.startDate || ""}
                        placeholder="Start"
                        sectionKey="experience"
                        onCommit={(val) => updateExperienceField(exp.id, idx, { startDate: val })}
                      />
                      <span>-</span>
                      <InlineEditableText
                        value={exp.current ? "Present" : exp.endDate || ""}
                        placeholder="End"
                        sectionKey="experience"
                        onCommit={(val) =>
                          updateExperienceField(exp.id, idx, {
                            current: val.toLowerCase() === "present",
                            endDate: val,
                          })
                        }
                      />
                    </div>
                    {(exp.location || isInteractive) && (
                      <InlineEditableText
                        value={exp.location || ""}
                        placeholder="Location"
                        sectionKey="experience"
                        onCommit={(val) => updateExperienceField(exp.id, idx, { location: val })}
                        className="text-[10px] text-[#94A3B8]"
                      />
                    )}
                  </div>
                </div>

                {(exp.description || isInteractive) && (
                  <InlineEditableText
                    as="p"
                    multiline
                    value={exp.description || ""}
                    placeholder="Brief scope of role..."
                    sectionKey="experience"
                    onCommit={(val) => updateExperienceField(exp.id, idx, { description: val })}
                    className="text-xs text-[#334155] leading-relaxed pt-0.5 block"
                  />
                )}

                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-0.5 text-xs text-[#334155] pt-0.5">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="group/bullet relative pr-10">
                        <InlineEditableText
                          multiline
                          value={ach}
                          placeholder="Achievement bullet with metric..."
                          sectionKey="experience"
                          onCommit={(val) => updateExperienceBullet(exp.id, idx, i, val)}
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
                                    updateExperienceBullet(exp.id, idx, i, improved)
                                  )
                                }
                                className="p-0.5 text-[#6941F5] hover:bg-[#F0ECFF] rounded border-none bg-transparent cursor-pointer"
                                title="AI Rewrite Bullet"
                              >
                                <Sparkles className="w-2.5 h-2.5" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => removeExperienceBullet(exp.id, idx, i)}
                              className="p-0.5 text-rose-500 hover:bg-rose-50 rounded border-none bg-transparent cursor-pointer"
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
                    className="opacity-0 group-hover/expitem:opacity-100 transition-opacity flex items-center gap-2 pt-0.5 print:hidden"
                  >
                    <button
                      type="button"
                      onClick={() => addExperienceBullet(exp.id, idx)}
                      className="text-[10px] font-semibold text-[#2563EB] hover:underline bg-transparent border-none cursor-pointer p-0"
                    >
                      + Add bullet
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveExperience(exp.id, idx)}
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

        {/* Skills */}
        {(hasSkills(data.skills) || showEmptyPlaceholders) && (
          <section className="space-y-1.5 group/skillsec">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-1 mb-1.5">
              <h2
                onClick={() => isInteractive && onFocusSection?.("technicalSkills")}
                className="text-xs font-bold uppercase tracking-wider text-[#0F172A] cursor-pointer"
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
                  className="opacity-0 group-hover/skillsec:opacity-100 transition-opacity inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB] text-[10px] font-semibold cursor-pointer border-none print:hidden"
                >
                  <Plus className="w-2.5 h-2.5" />
                  <span>Add Skill</span>
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {flatSkills.map((skill, i) => (
                <span
                  key={`${skill.cat}-${skill.idx}-${i}`}
                  className="group/chip inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F1F5F9] text-[#1E293B] text-[11px] font-medium border border-[#E2E8F0]"
                >
                  <InlineEditableText
                    value={skill.name}
                    placeholder="Skill"
                    sectionKey="technicalSkills"
                    onCommit={(val) =>
                      updateResumeData((prev) => {
                        const catKey = skill.cat as keyof typeof prev.skills;
                        const list = [...(prev.skills?.[catKey] || [])];
                        if (!val.trim()) {
                          list.splice(skill.idx, 1);
                        } else {
                          list[skill.idx] = val.trim();
                        }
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
                      title="Remove skill"
                    >
                      ×
                    </button>
                  )}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {hasProjects(data.projects) && (
          <section className="space-y-2.5 group/projsec">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-1 mb-1.5">
              <h2
                onClick={() => isInteractive && onFocusSection?.("projects")}
                className="text-xs font-bold uppercase tracking-wider text-[#0F172A] cursor-pointer"
              >
                KEY PROJECTS
              </h2>
              {isInteractive && (
                <button
                  type="button"
                  data-html2pdf-ignore="true"
                  onClick={() =>
                    updateResumeData((prev) => ({
                      ...prev,
                      projects: [
                        ...(prev.projects || []),
                        {
                          id: `proj_${Date.now()}`,
                          name: "Project Name",
                          description: "Brief description of the architecture and measurable outcome.",
                          technologies: ["TypeScript", "Next.js"],
                          achievements: [],
                        },
                      ],
                    }))
                  }
                  className="opacity-0 group-hover/projsec:opacity-100 transition-opacity inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB] text-[10px] font-semibold cursor-pointer border-none print:hidden"
                >
                  <Plus className="w-2.5 h-2.5" />
                  <span>Add Project</span>
                </button>
              )}
            </div>
            {data.projects.map((proj, idx) => (
              <div key={proj.id || idx} className="text-xs space-y-0.5">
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
                  {(proj.url || isInteractive) && (
                    <InlineEditableText
                      value={(proj.url || "").replace(/^https?:\/\//, "")}
                      placeholder="project.url"
                      sectionKey="projects"
                      onCommit={(val) =>
                        updateResumeData((prev) => ({
                          ...prev,
                          projects: (prev.projects || []).map((p, pi) =>
                            (proj.id ? p.id === proj.id : pi === idx) ? { ...p, url: val } : p
                          ),
                        }))
                      }
                      className="text-[10.5px] font-mono text-[#2563EB]"
                    />
                  )}
                </div>
                <InlineEditableText
                  as="p"
                  multiline
                  value={proj.description || ""}
                  placeholder="Project impact and technical highlights..."
                  sectionKey="projects"
                  onCommit={(val) =>
                    updateResumeData((prev) => ({
                      ...prev,
                      projects: (prev.projects || []).map((p, pi) =>
                        (proj.id ? p.id === proj.id : pi === idx) ? { ...p, description: val } : p
                      ),
                    }))
                  }
                  className="text-xs text-[#334155] block"
                />
                {proj.technologies && proj.technologies.length > 0 && (
                  <div className="text-[10px] text-[#64748B]">
                    Technologies: {proj.technologies.join(", ")}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        <UniversalExtraSections
          data={data}
          theme={theme}
          renderedSections={[
            "summary",
            "experience",
            "skills",
            "projects",
            "achievements",
            "languages",
            "education",
            "training",
          ]}
          headingCase={headingCase}
          dividerStyle={dividerStyle}
        />
      </main>

      {/* ── RIGHT SIDEBAR: Dark Navy Rail (~38% width, Page 1 or when sidebar items exist) ── */}
      {hasSidebarContent && (
      <aside
        style={{ backgroundColor: sidebarBg }}
        className="md:col-span-4 p-5 sm:p-6 text-white space-y-5"
      >
        {/* Circular Avatar (Click to upload/change photo) */}
        <div className="flex justify-center pb-1">
          <div className="relative group/avatar">
            {info.profileImage ? (
              <PhotoAvatar imageUrl={info.profileImage} name={info.fullName} size={84} borderColor="#FFFFFF40" />
            ) : (
              <div className="w-[84px] h-[84px] rounded-full border-2 border-white/20 bg-white/10 flex items-center justify-center text-white/50 shadow-inner">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
            )}
            {isInteractive && (
              <label
                data-html2pdf-ignore="true"
                className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover/avatar:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer text-white text-[10px] font-semibold print:hidden"
                title="Click to upload profile photo"
              >
                <Camera className="w-4 h-4 mb-0.5" />
                <span>Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        {/* Key Achievements with Gold Numbered Badges */}
        {(hasAchievements(data.achievements) || showEmptyPlaceholders) && (
          <section className="space-y-2.5 group/achsec">
            <div className="flex items-center justify-between border-b border-white/20 pb-1">
              <h2
                onClick={() => isInteractive && onFocusSection?.("achievements")}
                className="text-[11px] font-bold uppercase tracking-wider text-white cursor-pointer"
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
                          title: "Key Achievement Title",
                          description: "Describe the impact and outcome achieved.",
                          date: "2024",
                        },
                      ],
                    }))
                  }
                  className="opacity-0 group-hover/achsec:opacity-100 transition-opacity inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white/15 text-white text-[9.5px] font-semibold cursor-pointer border-none print:hidden"
                >
                  <Plus className="w-2.5 h-2.5" />
                  <span>Add</span>
                </button>
              )}
            </div>
            <div className="space-y-2.5">
              {(data.achievements || []).map((ach, idx) => (
                <div key={ach.id || idx} className="flex items-start gap-2.5 text-xs group/achitem relative">
                  <div className="w-5 h-5 rounded-xs bg-[#F59E0B] text-[#0F172A] text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    {idx + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <InlineEditableText
                      darkSurface
                      value={ach.title || ""}
                      placeholder="Achievement Title"
                      sectionKey="achievements"
                      onCommit={(val) =>
                        updateResumeData((prev) => ({
                          ...prev,
                          achievements: (prev.achievements || []).map((a, ai) =>
                            (ach.id ? a.id === ach.id : ai === idx) ? { ...a, title: val } : a
                          ),
                        }))
                      }
                      className="font-bold text-white text-[11.5px] leading-tight block"
                    />
                    <InlineEditableText
                      darkSurface
                      multiline
                      value={ach.description || ""}
                      placeholder="Impact description..."
                      sectionKey="achievements"
                      onCommit={(val) =>
                        updateResumeData((prev) => ({
                          ...prev,
                          achievements: (prev.achievements || []).map((a, ai) =>
                            (ach.id ? a.id === ach.id : ai === idx) ? { ...a, description: val } : a
                          ),
                        }))
                      }
                      className="text-[10px] text-white/75 leading-snug mt-0.5 block"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Languages with Cyan Proficiency Meters */}
        {(hasLanguages(data.languages) || showEmptyPlaceholders) && (
          <section className="space-y-2 group/langsec">
            <div className="flex items-center justify-between border-b border-white/20 pb-1">
              <h2
                onClick={() => isInteractive && onFocusSection?.("languages")}
                className="text-[11px] font-bold uppercase tracking-wider text-white cursor-pointer"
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
                      languages: [...(prev.languages || []), "Spanish (Conversational)"],
                    }))
                  }
                  className="opacity-0 group-hover/langsec:opacity-100 transition-opacity inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white/15 text-white text-[9.5px] font-semibold cursor-pointer border-none print:hidden"
                >
                  <Plus className="w-2.5 h-2.5" />
                  <span>Add</span>
                </button>
              )}
            </div>
            <div className="space-y-2 text-xs">
              {(data.languages || []).map((lang, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2">
                  <InlineEditableText
                    darkSurface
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
                    className="font-semibold text-white text-[11px] truncate"
                  />
                  {/* 5-segment cyan bar indicator */}
                  <div className="flex gap-0.5 shrink-0">
                    {[1, 2, 3, 4, 5].map((bar) => (
                      <div
                        key={bar}
                        className={`w-2 h-1 rounded-xs ${
                          bar <= (idx === 0 ? 5 : idx === 1 ? 4 : 3)
                            ? "bg-[#38BDF8]"
                            : "bg-white/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {(hasEducation(data.education) || showEmptyPlaceholders) && (
          <section className="space-y-2 group/edusec">
            <div className="flex items-center justify-between border-b border-white/20 pb-1">
              <h2
                onClick={() => isInteractive && onFocusSection?.("education")}
                className="text-[11px] font-bold uppercase tracking-wider text-white cursor-pointer"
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
                          degree: "Degree & Field of Study",
                          field: "Computer Science",
                          institution: "University Name",
                          startDate: "2018",
                          endDate: "2022",
                          location: "City, Country",
                        },
                      ],
                    }))
                  }
                  className="opacity-0 group-hover/edusec:opacity-100 transition-opacity inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white/15 text-white text-[9.5px] font-semibold cursor-pointer border-none print:hidden"
                >
                  <Plus className="w-2.5 h-2.5" />
                  <span>Add</span>
                </button>
              )}
            </div>
            {(data.education || []).map((edu, idx) => (
              <div key={edu.id || idx} className="text-xs space-y-0.5">
                <InlineEditableText
                  darkSurface
                  value={edu.degree || ""}
                  placeholder="Degree"
                  sectionKey="education"
                  onCommit={(val) =>
                    updateResumeData((prev) => ({
                      ...prev,
                      education: (prev.education || []).map((e, ei) =>
                        (edu.id ? e.id === edu.id : ei === idx) ? { ...e, degree: val } : e
                      ),
                    }))
                  }
                  className="font-bold text-white leading-tight block"
                />
                {edu.field && (
                  <InlineEditableText
                    darkSurface
                    value={edu.field}
                    placeholder="Field of Study"
                    sectionKey="education"
                    onCommit={(val) =>
                      updateResumeData((prev) => ({
                        ...prev,
                        education: (prev.education || []).map((e, ei) =>
                          (edu.id ? e.id === edu.id : ei === idx) ? { ...e, field: val } : e
                        ),
                      }))
                    }
                    className="text-[11px] text-white/80 leading-tight block"
                  />
                )}
                <InlineEditableText
                  darkSurface
                  value={edu.institution || ""}
                  placeholder="University / Institution"
                  sectionKey="education"
                  onCommit={(val) =>
                    updateResumeData((prev) => ({
                      ...prev,
                      education: (prev.education || []).map((e, ei) =>
                        (edu.id ? e.id === edu.id : ei === idx) ? { ...e, institution: val } : e
                      ),
                    }))
                  }
                  className="text-[11px] text-white/80 block"
                />
                <div className="text-[10px] text-white/60 font-mono flex items-center gap-1 flex-wrap">
                  <InlineEditableText
                    darkSurface
                    value={edu.startDate || ""}
                    placeholder="Start"
                    sectionKey="education"
                    onCommit={(val) =>
                      updateResumeData((prev) => ({
                        ...prev,
                        education: (prev.education || []).map((e, ei) =>
                          (edu.id ? e.id === edu.id : ei === idx) ? { ...e, startDate: val } : e
                        ),
                      }))
                    }
                  />
                  <span>-</span>
                  <InlineEditableText
                    darkSurface
                    value={edu.endDate || ""}
                    placeholder="End"
                    sectionKey="education"
                    onCommit={(val) =>
                      updateResumeData((prev) => ({
                        ...prev,
                        education: (prev.education || []).map((e, ei) =>
                          (edu.id ? e.id === edu.id : ei === idx) ? { ...e, endDate: val } : e
                        ),
                      }))
                    }
                  />
                  {edu.location && (
                    <>
                      <span>•</span>
                      <InlineEditableText
                        darkSurface
                        value={edu.location}
                        placeholder="Location"
                        sectionKey="education"
                        onCommit={(val) =>
                          updateResumeData((prev) => ({
                            ...prev,
                            education: (prev.education || []).map((e, ei) =>
                              (edu.id ? e.id === edu.id : ei === idx) ? { ...e, location: val } : e
                            ),
                          }))
                        }
                      />
                    </>
                  )}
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
              className="text-[11px] font-bold uppercase tracking-wider pb-1 border-b border-white/20 text-white cursor-pointer"
            >
              TRAINING / COURSES
            </h2>
            {data.training!.map((train, idx) => (
              <div key={train.id || idx} className="text-xs space-y-0.5">
                <InlineEditableText
                  darkSurface
                  value={train.name || ""}
                  placeholder="Course / Training Title"
                  sectionKey="internships"
                  onCommit={(val) =>
                    updateResumeData((prev) => ({
                      ...prev,
                      training: (prev.training || []).map((t, ti) =>
                        (train.id ? t.id === train.id : ti === idx) ? { ...t, name: val } : t
                      ),
                    }))
                  }
                  className="font-bold text-white text-[11px] block"
                />
                <InlineEditableText
                  darkSurface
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
                  className="text-[10px] text-white/70 block"
                />
              </div>
            ))}
          </section>
        )}
      </aside>
      )}
    </div>
  );
}

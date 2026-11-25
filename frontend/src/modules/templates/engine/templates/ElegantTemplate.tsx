"use client";

import React from "react";
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  Award,
  BookOpen,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import {
  TemplateProps, hasExperience, hasEducation, hasSkills,
  hasProjects, hasCertifications, hasAchievements, hasLanguages,
  hasTraining, hasSummary, PhotoAvatar
} from "./TemplateHelpers";
import { getFontFamilyCSS, getSpacingConfig } from "../../components/ResumeTemplateRenderer";

export function ElegantTemplate({ data, theme, font, spacing }: TemplateProps) {
  const fontStyle = { fontFamily: getFontFamilyCSS(font) };
  const spc = getSpacingConfig(spacing);
  const info = data.personalInfo;
  const sidebarBg = "#162238"; // Exact dark navy matching Enhancv Executive Reference

  return (
    <div
      style={fontStyle}
      className={`w-full max-w-[800px] mx-auto bg-white text-[#171717] min-h-[1050px] grid grid-cols-1 md:grid-cols-12 shadow-sm border border-[#E4E2DE] ${spc.fontSizeClass}`}
    >
      {/* ── LEFT COLUMN: Main Career Story (~62% width) ── */}
      <main className="md:col-span-8 p-6 sm:p-7 space-y-5">
        {/* Name & Title Header */}
        <header className="border-b pb-3 mb-4" style={{ borderColor: `${theme.primary}30` }}>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] uppercase">
            {info.fullName || "YOUR NAME"}
          </h1>
          <p className="text-xs font-semibold text-[#2563EB] mt-0.5 tracking-wide">
            {info.professionalTitle || "What role you are applying for?"}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#64748B] pt-2">
            {info.phone && (
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3 h-3 text-[#2563EB]" />
                <span>{info.phone}</span>
              </span>
            )}
            {info.email && (
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3 h-3 text-[#2563EB]" />
                <span>{info.email}</span>
              </span>
            )}
            {(info.portfolio || info.linkedin) && (
              <span className="inline-flex items-center gap-1">
                <Globe className="w-3 h-3 text-[#2563EB]" />
                <span>{(info.portfolio || info.linkedin || "").replace(/^https?:\/\//, "")}</span>
              </span>
            )}
            {info.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#2563EB]" />
                <span>{info.location}</span>
              </span>
            )}
          </div>
        </header>

        {/* Professional Summary */}
        {hasSummary(data.summary) && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b text-[#0F172A] border-[#E2E8F0]">
              SUMMARY
            </h2>
            <p className="text-xs leading-relaxed text-[#334155]">{data.summary}</p>
          </section>
        )}

        {/* Experience */}
        {hasExperience(data.experience) && (
          <section className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b text-[#0F172A] border-[#E2E8F0]">
              EXPERIENCE
            </h2>
            {data.experience.map((exp, idx) => (
              <div key={exp.id || idx} className="space-y-1">
                <div className="flex justify-between items-start text-xs">
                  <div>
                    <span className="font-bold text-[#0F172A]">{exp.position}</span>
                    <div className="text-[#2563EB] font-semibold text-[11.5px]">{exp.company}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10.5px] font-medium text-[#64748B] block whitespace-nowrap">
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </span>
                    {exp.location && <span className="text-[10px] text-[#94A3B8]">{exp.location}</span>}
                  </div>
                </div>
                {exp.description && <p className="text-xs text-[#334155] leading-relaxed pt-0.5">{exp.description}</p>}
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-[#334155] pt-0.5">
                    {exp.achievements.map((ach, i) => (
                      <li key={i}>{ach}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {hasSkills(data.skills) && (
          <section className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b text-[#0F172A] border-[#E2E8F0]">
              SKILLS
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {Object.values(data.skills).flat().filter(Boolean).map((skill, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded bg-[#F1F5F9] text-[#1E293B] text-[11px] font-medium border border-[#E2E8F0]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {hasProjects(data.projects) && (
          <section className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b text-[#0F172A] border-[#E2E8F0]">
              KEY PROJECTS
            </h2>
            {data.projects.map((proj, idx) => (
              <div key={proj.id || idx} className="text-xs space-y-0.5">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#0F172A]">{proj.name}</span>
                  {proj.url && (
                    <span className="text-[10.5px] font-mono text-[#2563EB]">
                      {proj.url.replace(/^https?:\/\//, "")}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#334155]">{proj.description}</p>
                {proj.technologies && proj.technologies.length > 0 && (
                  <div className="text-[10px] text-[#64748B]">
                    Technologies: {proj.technologies.join(", ")}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}
      </main>

      {/* ── RIGHT SIDEBAR: Dark Navy Rail (~38% width) ── */}
      <aside
        style={{ backgroundColor: sidebarBg }}
        className="md:col-span-4 p-5 sm:p-6 text-white space-y-5"
      >
        {/* Circular Avatar / Silhouette Placeholder */}
        <div className="flex justify-center pb-2">
          {info.profileImage ? (
            <PhotoAvatar imageUrl={info.profileImage} name={info.fullName} size={84} borderColor="#FFFFFF40" />
          ) : (
            <div className="w-[84px] h-[84px] rounded-full border-2 border-white/20 bg-white/10 flex items-center justify-center text-white/50 shadow-inner">
              <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
          )}
        </div>

        {/* Key Achievements with Gold Numbered Badges */}
        {hasAchievements(data.achievements) && (
          <section className="space-y-3">
            <h2 className="text-[11px] font-bold uppercase tracking-wider pb-1 border-b border-white/20 text-white">
              KEY ACHIEVEMENTS
            </h2>
            <div className="space-y-2.5">
              {data.achievements.map((ach, idx) => (
                <div key={ach.id || idx} className="flex items-start gap-2.5 text-xs">
                  <div className="w-5 h-5 rounded-xs bg-[#F59E0B] text-[#0F172A] text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    {idx + 1}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-white text-[11.5px] leading-tight">{ach.title}</div>
                    <div className="text-[10px] text-white/75 leading-snug mt-0.5">{ach.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Languages with Cyan Proficiency Meters */}
        {hasLanguages(data.languages) && (
          <section className="space-y-2">
            <h2 className="text-[11px] font-bold uppercase tracking-wider pb-1 border-b border-white/20 text-white">
              LANGUAGES
            </h2>
            <div className="space-y-2 text-xs">
              {data.languages!.map((lang, idx) => {
                const parts = lang.split("(");
                const name = parts[0].trim();
                const level = parts[1] ? parts[1].replace(")", "").trim() : "Native";
                return (
                  <div key={idx} className="flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-white text-[11px]">{name}</span>
                      <span className="text-[9.5px] text-white/60 ml-1.5">({level})</span>
                    </div>
                    {/* 5-segment cyan bar indicator */}
                    <div className="flex gap-0.5">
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
                );
              })}
            </div>
          </section>
        )}

        {/* Education */}
        {hasEducation(data.education) && (
          <section className="space-y-2">
            <h2 className="text-[11px] font-bold uppercase tracking-wider pb-1 border-b border-white/20 text-white">
              EDUCATION
            </h2>
            {data.education.map((edu, idx) => (
              <div key={edu.id || idx} className="text-xs space-y-0.5">
                <div className="font-bold text-white leading-tight">{edu.degree}</div>
                <div className="text-[11px] text-white/80">{edu.institution}</div>
                <div className="text-[10px] text-white/60 font-mono">
                  {edu.startDate ? `${edu.startDate} - ` : ""}{edu.endDate} {edu.location ? `• ${edu.location}` : ""}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Training / Courses */}
        {hasTraining(data.training) && (
          <section className="space-y-2">
            <h2 className="text-[11px] font-bold uppercase tracking-wider pb-1 border-b border-white/20 text-white">
              TRAINING / COURSES
            </h2>
            {data.training!.map((train, idx) => (
              <div key={train.id || idx} className="text-xs space-y-0.5">
                <div className="font-bold text-white text-[11px]">{train.name}</div>
                <div className="text-[10px] text-white/70">{train.institution}</div>
              </div>
            ))}
          </section>
        )}
      </aside>
    </div>
  );
}

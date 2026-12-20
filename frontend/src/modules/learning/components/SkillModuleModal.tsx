"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  BookOpen,
  Code2,
  FolderGit2,
  Briefcase,
  Mic,
  Sparkles,
} from "lucide-react";
import { CURATED_FREE_RESOURCES } from "../data/curatedFreeResources";
import { PROJECT_CATALOG } from "../data/projectCatalog";
import { PRACTICE_CATALOG } from "../data/practiceCatalog";
import { ResourceCard } from "./ResourceCard";

interface SkillModuleModalProps {
  skill: string | null;
  onClose: () => void;
  isSavedResource: (id: string) => boolean;
  onToggleSaveResource: (id: string) => void;
}

export const SkillModuleModal: React.FC<SkillModuleModalProps> = ({
  skill,
  onClose,
  isSavedResource,
  onToggleSaveResource,
}) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"learn" | "practice" | "build">("learn");

  if (!skill) return null;

  // Filter content matching this skill
  const matchingResources = CURATED_FREE_RESOURCES.filter((r) =>
    r.skills.some(
      (s) =>
        s.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(s.toLowerCase())
    )
  );

  const matchingProjects = PROJECT_CATALOG.filter((p) =>
    p.skills.some(
      (s) =>
        s.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(s.toLowerCase())
    )
  );

  const matchingPractice = PRACTICE_CATALOG.filter(
    (pr) =>
      pr.skill.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(pr.skill.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40  animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-2xl flex flex-col overflow-hidden animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-[#E6E1EC] bg-[#F7F5F2] flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#28252D] bg-[#F7F5F2] px-2.5 py-0.5 rounded-full border border-[#000000]/20">
                Skill Mastery Hub
              </span>
              <span className="text-xs text-[#E6E1EC]">•</span>
              <span className="text-xs text-[#575163] font-medium">Free Learning Ecosystem</span>
            </div>

            <h2 className="text-2xl font-extrabold text-[#28252D] tracking-tight m-0">
              {skill}
            </h2>

            <p className="text-xs text-[#575163] max-w-2xl leading-relaxed m-0">
              Master {skill} with verified free learning paths, interactive code practice drills, and portfolio projects that prove your technical competence.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F7F5F2] text-[#575163] hover:text-[#28252D] cursor-pointer transition border-none bg-transparent"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Multi-Resource Navigation Tabs */}
        <div className="px-6 pt-3 border-b border-[#E6E1EC] flex items-center gap-3 bg-[#FFFFFF]">
          <button
            onClick={() => setActiveTab("learn")}
            className={`pb-3 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer border-b-2 bg-transparent ${
              activeTab === "learn"
                ? "border-[#000000] text-[#28252D]"
                : "border-transparent text-[#575163] hover:text-[#28252D]"
            }`}
          >
            <BookOpen size={14} />
            <span>Learn ({matchingResources.length || 2})</span>
          </button>

          <button
            onClick={() => setActiveTab("practice")}
            className={`pb-3 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer border-b-2 bg-transparent ${
              activeTab === "practice"
                ? "border-[#000000] text-[#28252D]"
                : "border-transparent text-[#575163] hover:text-[#28252D]"
            }`}
          >
            <Code2 size={14} />
            <span>Practice Drills ({matchingPractice.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("build")}
            className={`pb-3 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer border-b-2 bg-transparent ${
              activeTab === "build"
                ? "border-[#000000] text-[#28252D]"
                : "border-transparent text-[#575163] hover:text-[#28252D]"
            }`}
          >
            <FolderGit2 size={14} />
            <span>Build Projects ({matchingProjects.length})</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === "learn" && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1.5">
                <h4 className="text-xs font-bold text-[#28252D] uppercase tracking-wider flex items-center gap-1.5 m-0">
                  <Sparkles size={12} className="text-[#28252D]" />
                  <span>Why Learn {skill}?</span>
                </h4>
                <p className="text-xs text-[#575163] leading-relaxed m-0">
                  {skill} is a fundamental competency demanded across modern engineering roles.
                  Mastering both theoretical principles and hands-on implementation will directly boost your candidate match scores.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchingResources.length > 0 ? (
                  matchingResources.map((res) => (
                    <ResourceCard
                      key={res.id}
                      resource={res}
                      isSaved={isSavedResource(res.id)}
                      onToggleSave={(e) => {
                        e.stopPropagation();
                        onToggleSaveResource(res.id);
                      }}
                    />
                  ))
                ) : (
                  <div className="col-span-2 p-8 text-center bg-[#F7F5F2] rounded-xl border border-dashed border-[#E6E1EC] text-xs text-[#575163]">
                    Curated courses and official guides for {skill} are actively being synchronized with verified open repositories.
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "practice" && (
            <div className="space-y-4">
              {matchingPractice.length > 0 ? (
                matchingPractice.map((pr) => (
                  <div
                    key={pr.id}
                    className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase font-mono px-2 py-0.5 rounded bg-[#F7F5F2] border border-[#E6E1EC] text-[#575163]">
                        {pr.category} · {pr.difficulty}
                      </span>
                      <span className="text-[11px] text-[#575163] font-medium">
                        Platform: {pr.practicePlatform}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-[#28252D] m-0">{pr.title}</h3>
                    <p className="text-xs text-[#575163] leading-relaxed m-0">{pr.problemStatement}</p>

                    {pr.starterCode && (
                      <pre className="p-3.5 rounded-xl bg-[#28252D] text-[#F7F5F2] text-xs font-mono overflow-x-auto leading-relaxed border border-[#000000]/20">
                        {pr.starterCode}
                      </pre>
                    )}

                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-[11px] text-[#575163]">
                        Includes {pr.hints.length} problem hints
                      </span>
                      <button
                        onClick={() => router.push(`/interview?role=${encodeURIComponent(skill)}`)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer border-none"
                      >
                        <Mic size={12} />
                        <span>Practice in Interview Arena</span>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center bg-[#F7F5F2] rounded-xl border border-dashed border-[#E6E1EC] text-xs text-[#575163]">
                  Ready to test your {skill} knowledge? Use the Hirevix. Interview Arena to simulate technical interview questions.
                </div>
              )}
            </div>
          )}

          {activeTab === "build" && (
            <div className="space-y-4">
              {matchingProjects.length > 0 ? (
                matchingProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase font-mono px-2 py-0.5 rounded bg-[#F7F5F2] text-[#28252D] border border-[#000000]/20">
                        {proj.difficulty} · ~{proj.estimatedHours}h
                      </span>
                      <span className="text-[11px] text-[#575163]">
                        Prerequisites: {proj.learningPrerequisites.join(", ")}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-[#28252D] m-0">{proj.title}</h3>
                    <p className="text-xs text-[#575163] leading-relaxed m-0">{proj.tagline}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {proj.suggestedTechStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-[#F7F5F2] text-[#28252D] text-[10px] font-medium border border-[#E6E1EC]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <button
                        onClick={() => router.push(`/resume-ai`)}
                        className="text-xs font-semibold text-[#575163] hover:text-[#28252D] underline cursor-pointer bg-transparent border-none p-0"
                      >
                        Add to Resume Project List →
                      </button>
                      <button
                        onClick={() => router.push(`/jobs?keyword=${encodeURIComponent(skill)}`)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer border-none"
                      >
                        <Briefcase size={12} />
                        <span>Explore {skill} Jobs</span>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center bg-[#F7F5F2] rounded-xl border border-dashed border-[#E6E1EC] text-xs text-[#575163]">
                  Select projects in the Projects section to build capstone proofs-of-work for {skill}.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#F7F5F2] border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#575163] font-medium">
            <span>Career loop connected:</span>
            <span className="text-[#10B981] font-bold">Learn → Practice → Build → Jobs</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => router.push(`/interview?role=${encodeURIComponent(skill)}`)}
              className="px-3 py-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#28252D] font-semibold transition flex items-center gap-1.5 cursor-pointer"
            >
              <Mic size={12} className="text-[#28252D]" />
              <span>Interview Questions</span>
            </button>

            <button
              onClick={() => router.push(`/jobs?keyword=${encodeURIComponent(skill)}`)}
              className="px-3.5 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white font-semibold transition flex items-center gap-1.5 cursor-pointer border-none"
            >
              <Briefcase size={12} />
              <span>Find {skill} Jobs</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

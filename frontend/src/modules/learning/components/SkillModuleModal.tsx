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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl border border-[#E9E2FF] shadow-2xl flex flex-col overflow-hidden animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-[#E9E2FF] bg-[#F5F7FC] flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-[#F5F7FC] px-2.5 py-0.5 rounded-full border border-[#120D2B]/20">
                Skill Mastery Hub
              </span>
              <span className="text-xs text-[#E9E2FF]">•</span>
              <span className="text-xs text-[#4A5578] font-medium">Free Learning Ecosystem</span>
            </div>

            <h2 className="text-2xl font-extrabold text-[#0B1535] tracking-tight m-0">
              {skill}
            </h2>

            <p className="text-xs text-[#4A5578] max-w-2xl leading-relaxed m-0">
              Master {skill} with verified free learning paths, interactive code practice drills, and portfolio projects that prove your technical competence.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F5F7FC] text-[#4A5578] hover:text-[#0B1535] cursor-pointer transition border-none bg-transparent"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Multi-Resource Navigation Tabs */}
        <div className="px-6 pt-3 border-b border-[#E9E2FF] flex items-center gap-3 bg-white">
          <button
            onClick={() => setActiveTab("learn")}
            className={`pb-3 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer border-b-2 bg-transparent ${
              activeTab === "learn"
                ? "border-[#120D2B] text-[#120D2B]"
                : "border-transparent text-[#4A5578] hover:text-[#0B1535]"
            }`}
          >
            <BookOpen size={14} />
            <span>Learn ({matchingResources.length || 2})</span>
          </button>

          <button
            onClick={() => setActiveTab("practice")}
            className={`pb-3 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer border-b-2 bg-transparent ${
              activeTab === "practice"
                ? "border-[#120D2B] text-[#120D2B]"
                : "border-transparent text-[#4A5578] hover:text-[#0B1535]"
            }`}
          >
            <Code2 size={14} />
            <span>Practice Drills ({matchingPractice.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("build")}
            className={`pb-3 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer border-b-2 bg-transparent ${
              activeTab === "build"
                ? "border-[#120D2B] text-[#120D2B]"
                : "border-transparent text-[#4A5578] hover:text-[#0B1535]"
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
              <div className="p-4 rounded-xl bg-[#F5F7FC] border border-[#E9E2FF] space-y-1.5">
                <h4 className="text-xs font-bold text-[#0B1535] uppercase tracking-wider flex items-center gap-1.5 m-0">
                  <Sparkles size={12} className="text-[#120D2B]" />
                  <span>Why Learn {skill}?</span>
                </h4>
                <p className="text-xs text-[#4A5578] leading-relaxed m-0">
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
                  <div className="col-span-2 p-8 text-center bg-[#F5F7FC] rounded-xl border border-dashed border-[#E9E2FF] text-xs text-[#4A5578]">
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
                    className="p-5 rounded-2xl border border-[#E9E2FF] bg-white space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase font-mono px-2 py-0.5 rounded bg-[#F5F7FC] border border-[#E9E2FF] text-[#4A5578]">
                        {pr.category} · {pr.difficulty}
                      </span>
                      <span className="text-[11px] text-[#4A5578] font-medium">
                        Platform: {pr.practicePlatform}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-[#0B1535] m-0">{pr.title}</h3>
                    <p className="text-xs text-[#4A5578] leading-relaxed m-0">{pr.problemStatement}</p>

                    {pr.starterCode && (
                      <pre className="p-3.5 rounded-xl bg-[#0B1D33] text-[#F5F7FC] text-xs font-mono overflow-x-auto leading-relaxed border border-[#120D2B]/20">
                        {pr.starterCode}
                      </pre>
                    )}

                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-[11px] text-[#4A5578]">
                        Includes {pr.hints.length} problem hints
                      </span>
                      <button
                        onClick={() => router.push(`/interview?role=${encodeURIComponent(skill)}`)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-white text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer border-none"
                      >
                        <Mic size={12} />
                        <span>Practice in Interview Arena</span>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center bg-[#F5F7FC] rounded-xl border border-dashed border-[#E9E2FF] text-xs text-[#4A5578]">
                  Ready to test your {skill} knowledge? Use the Hyrevix Interview Arena to simulate technical interview questions.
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
                    className="p-5 rounded-2xl border border-[#E9E2FF] bg-white space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase font-mono px-2 py-0.5 rounded bg-[#F5F7FC] text-[#120D2B] border border-[#120D2B]/20">
                        {proj.difficulty} · ~{proj.estimatedHours}h
                      </span>
                      <span className="text-[11px] text-[#4A5578]">
                        Prerequisites: {proj.learningPrerequisites.join(", ")}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-[#0B1535] m-0">{proj.title}</h3>
                    <p className="text-xs text-[#4A5578] leading-relaxed m-0">{proj.tagline}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {proj.suggestedTechStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-[#F5F7FC] text-[#0B1535] text-[10px] font-medium border border-[#E9E2FF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <button
                        onClick={() => router.push(`/resume-ai`)}
                        className="text-xs font-semibold text-[#4A5578] hover:text-[#120D2B] underline cursor-pointer bg-transparent border-none p-0"
                      >
                        Add to Resume Project List →
                      </button>
                      <button
                        onClick={() => router.push(`/jobs?keyword=${encodeURIComponent(skill)}`)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-white text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer border-none"
                      >
                        <Briefcase size={12} />
                        <span>Explore {skill} Jobs</span>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center bg-[#F5F7FC] rounded-xl border border-dashed border-[#E9E2FF] text-xs text-[#4A5578]">
                  Select projects in the Projects section to build capstone proofs-of-work for {skill}.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#F5F7FC] border-t border-[#E9E2FF] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#4A5578] font-medium">
            <span>Career loop connected:</span>
            <span className="text-[#10B981] font-bold">Learn → Practice → Build → Jobs</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => router.push(`/interview?role=${encodeURIComponent(skill)}`)}
              className="px-3 py-1.5 rounded-xl border border-[#E9E2FF] bg-white hover:bg-[#F5F7FC] text-[#0B1535] font-semibold transition flex items-center gap-1.5 cursor-pointer"
            >
              <Mic size={12} className="text-[#120D2B]" />
              <span>Interview Questions</span>
            </button>

            <button
              onClick={() => router.push(`/jobs?keyword=${encodeURIComponent(skill)}`)}
              className="px-3.5 py-1.5 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-white font-semibold transition flex items-center gap-1.5 cursor-pointer border-none"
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

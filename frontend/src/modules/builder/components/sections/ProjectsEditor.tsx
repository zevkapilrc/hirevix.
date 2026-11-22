"use client";

import React, { useState } from "react";
import {
  FolderGit2,
  Plus,
  Trash2,
  Copy,
  ChevronDown,
  ChevronUp,
  FileEdit,
  ExternalLink,
  Code2,
  X,
} from "lucide-react";
import { ProjectItem } from "@/src/modules/templates/types/template-types";

function GithubIcon({ className = "" }: { className?: string }) {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

interface ProjectsEditorProps {
  projects: ProjectItem[];
  onChange: (projects: ProjectItem[]) => void;
  onAIImprove?: (text: string, onApply: (improved: string) => void) => void;
}

export function ProjectsEditor({
  projects,
  onChange,
  onAIImprove,
}: ProjectsEditorProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    projects[0]?.id || null
  );
  const [techInputs, setTechInputs] = useState<Record<string, string>>({});

  const handleAddProject = () => {
    const newProject: ProjectItem = {
      id: "proj-" + Date.now().toString(36),
      name: "",
      description: "",
      technologies: [],
      url: "",
      github: "",
      achievements: [""],
    };
    onChange([...projects, newProject]);
    setExpandedId(newProject.id);
  };

  const handleUpdateProject = (id: string, updates: Partial<ProjectItem>) => {
    onChange(
      projects.map((proj) => (proj.id === id ? { ...proj, ...updates } : proj))
    );
  };

  const handleDeleteProject = (id: string) => {
    onChange(projects.filter((proj) => proj.id !== id));
    if (expandedId === id) setExpandedId(null);
  };

  const handleDuplicateProject = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const existing = projects.find((proj) => proj.id === id);
    if (!existing) return;
    const duplicated: ProjectItem = {
      ...existing,
      id: "proj-" + Date.now().toString(36),
      name: existing.name ? `${existing.name} (Copy)` : "Project (Copy)",
      technologies: [...(existing.technologies || [])],
      achievements: [...(existing.achievements || [""])],
    };
    const targetIdx = projects.findIndex((proj) => proj.id === id);
    const updated = [...projects];
    updated.splice(targetIdx + 1, 0, duplicated);
    onChange(updated);
    setExpandedId(duplicated.id);
  };

  const handleAddBullet = (projectId: string) => {
    const proj = projects.find((p) => p.id === projectId);
    if (!proj) return;
    const achievements = [...(proj.achievements || []), ""];
    handleUpdateProject(projectId, { achievements });
  };

  const handleUpdateBullet = (
    projectId: string,
    index: number,
    value: string
  ) => {
    const proj = projects.find((p) => p.id === projectId);
    if (!proj) return;
    const achievements = [...(proj.achievements || [])];
    achievements[index] = value;
    handleUpdateProject(projectId, { achievements });
  };

  const handleDeleteBullet = (projectId: string, index: number) => {
    const proj = projects.find((p) => p.id === projectId);
    if (!proj) return;
    const achievements = (proj.achievements || []).filter((_, i) => i !== index);
    handleUpdateProject(projectId, { achievements });
  };

  const handleAddTech = (projectId: string) => {
    const currentInput = (techInputs[projectId] || "").trim();
    if (!currentInput) return;
    const proj = projects.find((p) => p.id === projectId);
    if (!proj) return;
    const currentTech = proj.technologies || [];
    if (!currentTech.includes(currentInput)) {
      handleUpdateProject(projectId, {
        technologies: [...currentTech, currentInput],
      });
    }
    setTechInputs({ ...techInputs, [projectId]: "" });
  };

  const handleRemoveTech = (projectId: string, techToRemove: string) => {
    const proj = projects.find((p) => p.id === projectId);
    if (!proj) return;
    handleUpdateProject(projectId, {
      technologies: (proj.technologies || []).filter((t) => t !== techToRemove),
    });
  };

  return (
    <div className="space-y-3">
      {/* ── Top Header Bar ── */}
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs font-semibold text-[#51607A]">
          {projects.length} {projects.length === 1 ? "Project" : "Projects"} Added
        </span>
        <button
          type="button"
          onClick={handleAddProject}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#6941F5]/25 text-xs font-bold transition-all duration-150 cursor-pointer shadow-2xs"
        >
          <Plus size={13} strokeWidth={2.5} />
          <span>Add Project</span>
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="p-6 rounded-xl border border-dashed border-[#E9E2FF] bg-[#FAF8FF] text-center space-y-2">
          <FolderGit2 className="w-8 h-8 text-[#51607A]/40 mx-auto" />
          <p className="text-xs font-semibold text-[#17143F]">No projects added yet</p>
          <p className="text-[11px] text-[#51607A]">
            Highlight production systems, open-source repositories, or technical applications.
          </p>
          <button
            type="button"
            onClick={handleAddProject}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6941F5] text-white text-xs font-semibold hover:bg-[#5427D9] transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add First Project</span>
          </button>
        </div>
      ) : (
        projects.map((proj, index) => {
          const isExpanded = expandedId === proj.id;
          return (
            <div
              key={proj.id}
              className="rounded-xl border border-[#E9E2FF] bg-white transition-all overflow-hidden shadow-2xs"
            >
              {/* Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : proj.id)}
                className="flex items-center justify-between p-3 cursor-pointer select-none hover:bg-[#FAF8FF] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-[#F0ECFF] flex items-center justify-center text-[#6941F5] shrink-0 font-bold text-xs">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#17143F] truncate">
                      {proj.name || "Untitled Project"}
                    </p>
                    <p className="text-[11px] text-[#51607A] truncate">
                      {proj.technologies && proj.technologies.length > 0
                        ? proj.technologies.slice(0, 3).join(" • ") + (proj.technologies.length > 3 ? "..." : "")
                        : "No technologies specified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0 ml-2">
                  <button
                    type="button"
                    data-testid={`duplicate-project-${proj.id}`}
                    onClick={(e) => handleDuplicateProject(proj.id, e)}
                    className="p-1.5 rounded-lg text-[#51607A] hover:text-[#6941F5] hover:bg-[#F0ECFF] transition-colors cursor-pointer border-none bg-transparent"
                    title="Duplicate project"
                    aria-label="Duplicate project"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteProject(proj.id);
                    }}
                    className="p-1.5 rounded-lg text-[#51607A] hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete project"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <div className="p-1 text-[#51607A]">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </div>
              </div>

              {/* Collapsible Content */}
              {isExpanded && (
                <div className="p-3.5 pt-0 border-t border-[#E9E2FF] mt-1 space-y-3 bg-white">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                    <div className="sm:col-span-2">
                      <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                        Project Name <span className="text-[#6941F5] font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        value={proj.name}
                        onChange={(e) =>
                          handleUpdateProject(proj.id, { name: e.target.value })
                        }
                        placeholder="e.g. Distributed Stream Analytics Platform"
                        className="w-full h-11 px-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                        Live Demo URL
                      </label>
                      <div className="relative">
                        <ExternalLink className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#51607A]/70" />
                        <input
                          type="url"
                          value={proj.url || ""}
                          onChange={(e) =>
                            handleUpdateProject(proj.id, { url: e.target.value })
                          }
                          placeholder="https://..."
                          className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                        Source Code / GitHub
                      </label>
                      <div className="relative">
                        <GithubIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#51607A]/70" />
                        <input
                          type="url"
                          value={proj.github || ""}
                          onChange={(e) =>
                            handleUpdateProject(proj.id, { github: e.target.value })
                          }
                          placeholder="github.com/..."
                          className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Technologies Tags */}
                  <div>
                    <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                      Technologies & Tools
                    </label>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {(proj.technologies || []).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F0ECFF] text-[#6941F5] text-xs font-semibold"
                        >
                          {tech}
                          <button
                            type="button"
                            onClick={() => handleRemoveTech(proj.id, tech)}
                            className="hover:text-rose-600 transition-colors cursor-pointer bg-transparent border-none p-0"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Code2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#51607A]/70" />
                        <input
                          type="text"
                          value={techInputs[proj.id] || ""}
                          onChange={(e) =>
                            setTechInputs({ ...techInputs, [proj.id]: e.target.value })
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleAddTech(proj.id);
                            }
                          }}
                          placeholder="Type tech (e.g. Next.js, Redis) & press Enter"
                          className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAddTech(proj.id)}
                        className="h-11 px-4 rounded-xl bg-[#F0ECFF] text-[#6941F5] hover:bg-[#6941F5] hover:text-white border border-[#6941F5]/25 text-xs font-bold transition-colors cursor-pointer shrink-0 shadow-2xs"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {/* Summary / Description */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[13px] font-semibold text-[#17143F]">
                        Overview / Scope
                      </label>
                      {onAIImprove && (
                        <button
                          type="button"
                          onClick={() => {
                            if (proj.description) {
                              onAIImprove(proj.description, (improved) =>
                                handleUpdateProject(proj.id, { description: improved })
                              );
                            }
                          }}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6941F5] hover:underline cursor-pointer bg-transparent border-none"
                        >
                          <FileEdit className="w-3 h-3 text-[#6941F5]" />
                          Refine Phrasing
                        </button>
                      )}
                    </div>
                    <textarea
                      rows={3}
                      value={proj.description}
                      onChange={(e) =>
                        handleUpdateProject(proj.id, { description: e.target.value })
                      }
                      placeholder="Brief 1-2 sentence overview of the project architecture and goal..."
                      className="w-full p-3 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 resize-y font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                    />
                  </div>

                  {/* Bullet Points / Achievements */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[13px] font-semibold text-[#17143F]">
                        Key Features & Metrics
                      </label>
                      <button
                        type="button"
                        onClick={() => handleAddBullet(proj.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#6941F5] hover:underline cursor-pointer bg-transparent border-none"
                      >
                        <Plus className="w-3 h-3" />
                        Add Metric
                      </button>
                    </div>

                    <div className="space-y-2">
                      {(proj.achievements || []).map((bullet, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2 group">
                          <span className="w-2 h-2 rounded-full bg-[#6941F5] mt-3 shrink-0" />
                          <textarea
                            rows={2}
                            value={bullet}
                            onChange={(e) =>
                              handleUpdateBullet(proj.id, bIdx, e.target.value)
                            }
                            placeholder="Engineered real-time data ingestion pipeline handling 100K+ events/sec..."
                            className="flex-1 p-2.5 text-sm rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 resize-y font-medium placeholder:text-[#51607A]/50 shadow-2xs"
                          />
                          {onAIImprove && (
                            <button
                              type="button"
                              onClick={() => {
                                if (bullet.trim()) {
                                  onAIImprove(bullet, (improved) =>
                                    handleUpdateBullet(proj.id, bIdx, improved)
                                  );
                                }
                              }}
                              title="Refine bullet with STAR metrics"
                              className="p-2 rounded-lg text-[#51607A] hover:text-[#6941F5] hover:bg-[#F0ECFF] transition-colors shrink-0 cursor-pointer border-none bg-transparent mt-1"
                            >
                              <FileEdit className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteBullet(proj.id, bIdx)}
                            title="Remove bullet"
                            className="p-2 rounded-lg text-[#51607A] hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0 cursor-pointer border-none bg-transparent mt-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

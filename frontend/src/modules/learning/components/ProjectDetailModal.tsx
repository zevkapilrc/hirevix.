"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  X,
  FolderGit2,
  Clock,
  Layers,
  CheckCircle2,
  Briefcase,
  FileText,
  ArrowRight,
} from "lucide-react";
import { ProjectBrief } from "../types";
import toast from "react-hot-toast";

interface ProjectDetailModalProps {
  project: ProjectBrief | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const router = useRouter();

  if (!project) return null;

  const handleAddToResume = () => {
    toast.success(`Project "${project.title}" added to your resume draft!`);
    router.push("/resume-ai");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40  animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-2xl flex flex-col overflow-hidden animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E6E1EC] bg-[#F7F5F2] flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#28252D] bg-[#F7F5F2] px-2.5 py-0.5 rounded-full border border-[#000000]/20">
                Portfolio Proof-of-Work
              </span>
              <span className="text-xs text-[#E6E1EC]">•</span>
              <span className="text-xs text-[#575163] font-medium capitalize">
                {project.difficulty} · ~{project.estimatedHours} Hours
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-[#28252D] tracking-tight m-0">
              {project.title}
            </h2>

            <p className="text-xs text-[#575163] leading-relaxed m-0">
              {project.tagline}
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

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-xs text-[#28252D] leading-relaxed">
          {/* Objective */}
          <div className="space-y-2">
            <h4 className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] m-0">
              Project Objective
            </h4>
            <p className="text-[#575163] leading-relaxed m-0">
              {project.objective}
            </p>
          </div>

          {/* Core Technical Requirements */}
          <div className="space-y-2">
            <h4 className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] m-0">
              Key Requirements &amp; Deliverables
            </h4>
            <ul className="space-y-1.5 list-disc pl-4 text-[#575163] m-0">
              {project.requirements.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
          </div>

          {/* Architecture Specification */}
          <div className="space-y-2">
            <h4 className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] m-0">
              Suggested System Architecture
            </h4>
            <div className="space-y-1.5">
              {project.suggestedArchitecture.map((arch, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] font-mono text-[11px] text-[#28252D]"
                >
                  {arch}
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-Step Implementation Stages */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] m-0">
              Implementation Roadmap
            </h4>
            <div className="space-y-2">
              {project.implementationStages.map((stg, sIdx) => (
                <div key={sIdx} className="p-3.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-1.5">
                  <span className="font-bold text-xs text-[#28252D]">{stg.stage}</span>
                  <ul className="list-disc pl-4 text-[11px] text-[#575163] space-y-1 m-0">
                    {stg.tasks.map((task, tIdx) => (
                      <li key={tIdx}>{task}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Suggested Tech Stack */}
          <div className="space-y-2">
            <h4 className="font-bold text-[#28252D] uppercase tracking-wider text-[11px] m-0">
              Suggested Tech Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.suggestedTechStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-[#F7F5F2] border border-[#E6E1EC] font-mono font-medium text-xs text-[#28252D]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#F7F5F2] border-t border-[#E6E1EC] flex items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              router.push(`/jobs?keyword=${encodeURIComponent(project.relatedJobsQuery)}`);
            }}
            className="px-3 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#F7F5F2] text-xs font-semibold text-[#575163] hover:text-[#28252D] transition flex items-center gap-1.5 cursor-pointer"
          >
            <Briefcase size={13} />
            <span>Search Matching Jobs</span>
          </button>

          <button
            onClick={handleAddToResume}
            className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition shadow-xs flex items-center gap-1.5 cursor-pointer border-none"
          >
            <FileText size={13} />
            <span>Add to Resume Draft</span>
          </button>
        </div>
      </div>
    </div>
  );
};

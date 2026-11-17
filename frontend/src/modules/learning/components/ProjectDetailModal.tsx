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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl border border-[#E9E2FF] shadow-2xl flex flex-col overflow-hidden animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E9E2FF] bg-[#F5F7FC] flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-[#F5F7FC] px-2.5 py-0.5 rounded-full border border-[#120D2B]/20">
                Portfolio Proof-of-Work
              </span>
              <span className="text-xs text-[#E9E2FF]">•</span>
              <span className="text-xs text-[#4A5578] font-medium capitalize">
                {project.difficulty} · ~{project.estimatedHours} Hours
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1535] tracking-tight m-0">
              {project.title}
            </h2>

            <p className="text-xs text-[#4A5578] leading-relaxed m-0">
              {project.tagline}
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

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-xs text-[#0B1535] leading-relaxed">
          {/* Objective */}
          <div className="space-y-2">
            <h4 className="font-bold text-[#0B1535] uppercase tracking-wider text-[11px] m-0">
              Project Objective
            </h4>
            <p className="text-[#4A5578] leading-relaxed m-0">
              {project.objective}
            </p>
          </div>

          {/* Core Technical Requirements */}
          <div className="space-y-2">
            <h4 className="font-bold text-[#0B1535] uppercase tracking-wider text-[11px] m-0">
              Key Requirements &amp; Deliverables
            </h4>
            <ul className="space-y-1.5 list-disc pl-4 text-[#4A5578] m-0">
              {project.requirements.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
          </div>

          {/* Architecture Specification */}
          <div className="space-y-2">
            <h4 className="font-bold text-[#0B1535] uppercase tracking-wider text-[11px] m-0">
              Suggested System Architecture
            </h4>
            <div className="space-y-1.5">
              {project.suggestedArchitecture.map((arch, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#F5F7FC] border border-[#E9E2FF] font-mono text-[11px] text-[#0B1535]"
                >
                  {arch}
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-Step Implementation Stages */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#0B1535] uppercase tracking-wider text-[11px] m-0">
              Implementation Roadmap
            </h4>
            <div className="space-y-2">
              {project.implementationStages.map((stg, sIdx) => (
                <div key={sIdx} className="p-3.5 rounded-xl border border-[#E9E2FF] bg-white space-y-1.5">
                  <span className="font-bold text-xs text-[#0B1535]">{stg.stage}</span>
                  <ul className="list-disc pl-4 text-[11px] text-[#4A5578] space-y-1 m-0">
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
            <h4 className="font-bold text-[#0B1535] uppercase tracking-wider text-[11px] m-0">
              Suggested Tech Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.suggestedTechStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-[#F5F7FC] border border-[#E9E2FF] font-mono font-medium text-xs text-[#0B1535]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#F5F7FC] border-t border-[#E9E2FF] flex items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              router.push(`/jobs?keyword=${encodeURIComponent(project.relatedJobsQuery)}`);
            }}
            className="px-3 py-2 rounded-xl border border-[#E9E2FF] bg-white hover:bg-[#F5F7FC] text-xs font-semibold text-[#4A5578] hover:text-[#0B1535] transition flex items-center gap-1.5 cursor-pointer"
          >
            <Briefcase size={13} />
            <span>Search Matching Jobs</span>
          </button>

          <button
            onClick={handleAddToResume}
            className="px-4 py-2 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-white text-xs font-semibold transition shadow-xs flex items-center gap-1.5 cursor-pointer border-none"
          >
            <FileText size={13} />
            <span>Add to Resume Draft</span>
          </button>
        </div>
      </div>
    </div>
  );
};

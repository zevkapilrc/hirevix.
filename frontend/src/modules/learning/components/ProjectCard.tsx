"use client";

import React from "react";
import { FolderGit2, Clock, ArrowRight } from "lucide-react";
import { ProjectBrief } from "../types";

interface ProjectCardProps {
  project: ProjectBrief;
  onOpenDetail: () => void;
  onAddToResume: (e: React.MouseEvent) => void;
  onExploreJobs: (e: React.MouseEvent) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenDetail,
  onAddToResume,
  onExploreJobs,
}) => {
  return (
    <article
      onClick={onOpenDetail}
      className="group bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] hover:border-[#E6E1EC] hover:shadow-xs transition-all duration-200 p-5 flex flex-col justify-between cursor-pointer select-none"
    >
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-[#28252D] bg-[#F7F5F2] border border-[#000000]/20 px-2 py-0.5 rounded-md flex items-center gap-1">
            <FolderGit2 size={11} />
            <span>{project.difficulty} Project</span>
          </span>

          <span className="text-[11px] font-medium text-[#575163] flex items-center gap-1">
            <Clock size={11} className="text-[#575163]" />
            <span>~{project.estimatedHours}h</span>
          </span>
        </div>

        {/* Title & Tagline */}
        <h3 className="text-base font-bold text-[#28252D] group-hover:text-[#28252D] transition-colors leading-snug mb-1.5 m-0">
          {project.title}
        </h3>

        <p className="text-xs text-[#575163] leading-relaxed line-clamp-2 mb-3 m-0">
          {project.tagline}
        </p>

        {/* Suggested Tech Stack */}
        <div className="flex flex-wrap gap-1 mb-3.5">
          {project.suggestedTechStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md bg-[#F7F5F2] text-[#28252D] text-[10px] font-medium border border-[#E6E1EC]"
            >
              {tech}
            </span>
          ))}
          {project.suggestedTechStack.length > 4 && (
            <span className="text-[10px] text-[#575163] self-center">
              +{project.suggestedTechStack.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between gap-2 text-xs">
        <button
          onClick={onAddToResume}
          className="text-[11px] font-semibold text-[#575163] hover:text-[#28252D] transition cursor-pointer bg-transparent border-none p-0"
        >
          + Add to Resume Draft
        </button>

        <span className="text-xs font-bold text-[#28252D] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
          <span>View Spec</span>
          <ArrowRight size={12} />
        </span>
      </div>
    </article>
  );
};

"use client";

import React from "react";
import { Compass, Clock, Layers, ArrowRight, Sparkles } from "lucide-react";
import { CareerLearningPath } from "../types";

interface CareerPathSelectorProps {
  paths: CareerLearningPath[];
  activePathId: string;
  onSelectPath: (pathId: string) => void;
}

export const CareerPathSelector: React.FC<CareerPathSelectorProps> = ({
  paths,
  activePathId,
  onSelectPath,
}) => {
  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-[#28252D] tracking-tight flex items-center gap-2 m-0">
            <Compass size={20} className="text-[#28252D]" />
            <span>Structured Career Curricula</span>
          </h2>
          <p className="text-xs text-[#575163] mt-1 m-0">
            Choose a career path to view its sequenced milestone roadmap, verified free resources, and portfolio capstone projects.
          </p>
        </div>
      </div>

      {/* Grid of Career Paths */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {paths.map((path) => {
          const isActive = path.id === activePathId;
          return (
            <div
              key={path.id}
              onClick={() => onSelectPath(path.id)}
              className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between select-none ${
                isActive
                  ? "bg-[#FFFFFF] border-[#000000] shadow-sm ring-2 ring-[#000000]/15"
                  : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#E6E1EC] hover:shadow-xs"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#575163] font-mono">
                    {path.category}
                  </span>
                  {isActive ? (
                    <span className="text-[10px] font-bold font-mono text-[#28252D] bg-[#F7F5F2] px-2 py-0.5 rounded-full flex items-center gap-1 border border-[#000000]/20">
                      <Sparkles size={9} />
                      <span>Active Goal</span>
                    </span>
                  ) : (
                    <span className="text-[10px] text-[#575163] font-medium capitalize">
                      {path.difficulty}
                    </span>
                  )}
                </div>

                <h3
                  className={`text-base font-bold leading-snug mb-1.5 transition-colors ${
                    isActive ? "text-[#28252D]" : "text-[#28252D]"
                  }`}
                >
                  {path.shortTitle}
                </h3>

                <p className="text-xs text-[#575163] line-clamp-2 leading-relaxed mb-3">
                  {path.description}
                </p>

                {/* Key Skills Pills */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {path.skillsCovered.slice(0, 3).map((sk) => (
                    <span
                      key={sk}
                      className="px-2 py-0.5 rounded-md bg-[#F7F5F2] text-[#28252D] text-[10px] font-medium border border-[#E6E1EC]"
                    >
                      {sk}
                    </span>
                  ))}
                  {path.skillsCovered.length > 3 && (
                    <span className="text-[10px] text-[#575163] self-center">
                      +{path.skillsCovered.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Meta */}
              <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between text-[11px] text-[#575163]">
                <span className="flex items-center gap-1">
                  <Clock size={11} className="text-[#575163]" />
                  <span>~{path.totalEstimatedHours} hours</span>
                </span>
                <span className="flex items-center gap-1 font-semibold text-[#28252D]">
                  <span>{path.steps.length} Milestones</span>
                  <ArrowRight size={11} />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

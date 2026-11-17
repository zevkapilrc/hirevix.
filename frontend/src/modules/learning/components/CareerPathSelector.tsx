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
          <h2 className="text-xl font-bold text-[#0B1535] tracking-tight flex items-center gap-2 m-0">
            <Compass size={20} className="text-[#120D2B]" />
            <span>Structured Career Curricula</span>
          </h2>
          <p className="text-xs text-[#4A5578] mt-1 m-0">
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
                  ? "bg-white border-[#120D2B] shadow-sm ring-2 ring-[#120D2B]/15"
                  : "bg-white border-[#E9E2FF] hover:border-[#E9E2FF] hover:shadow-xs"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A5578] font-mono">
                    {path.category}
                  </span>
                  {isActive ? (
                    <span className="text-[10px] font-bold font-mono text-[#120D2B] bg-[#F5F7FC] px-2 py-0.5 rounded-full flex items-center gap-1 border border-[#120D2B]/20">
                      <Sparkles size={9} />
                      <span>Active Goal</span>
                    </span>
                  ) : (
                    <span className="text-[10px] text-[#4A5578] font-medium capitalize">
                      {path.difficulty}
                    </span>
                  )}
                </div>

                <h3
                  className={`text-base font-bold leading-snug mb-1.5 transition-colors ${
                    isActive ? "text-[#120D2B]" : "text-[#0B1535]"
                  }`}
                >
                  {path.shortTitle}
                </h3>

                <p className="text-xs text-[#4A5578] line-clamp-2 leading-relaxed mb-3">
                  {path.description}
                </p>

                {/* Key Skills Pills */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {path.skillsCovered.slice(0, 3).map((sk) => (
                    <span
                      key={sk}
                      className="px-2 py-0.5 rounded-md bg-[#F5F7FC] text-[#0B1535] text-[10px] font-medium border border-[#E9E2FF]"
                    >
                      {sk}
                    </span>
                  ))}
                  {path.skillsCovered.length > 3 && (
                    <span className="text-[10px] text-[#4A5578] self-center">
                      +{path.skillsCovered.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Meta */}
              <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between text-[11px] text-[#4A5578]">
                <span className="flex items-center gap-1">
                  <Clock size={11} className="text-[#4A5578]" />
                  <span>~{path.totalEstimatedHours} hours</span>
                </span>
                <span className="flex items-center gap-1 font-semibold text-[#120D2B]">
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

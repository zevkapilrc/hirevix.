"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  X,
  Sparkles,
  BookOpen,
  FolderGit2,
  Code2,
  ArrowRight,
  Compass,
} from "lucide-react";
import { searchLearningContent, CategorizedSearchResults } from "../services/learningEngine";

interface LearningSearchBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectSkill: (skill: string) => void;
  onSelectPath: (pathId: string) => void;
  onSelectResource: (resourceId: string) => void;
  onSelectProject: (projectId: string) => void;
}

export const LearningSearchBar: React.FC<LearningSearchBarProps> = ({
  searchQuery,
  onSearchChange,
  onSelectSkill,
  onSelectPath,
  onSelectResource,
  onSelectProject,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results: CategorizedSearchResults = searchLearningContent(searchQuery);

  // Keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const hasAnyResults =
    results.skills.length > 0 ||
    results.paths.length > 0 ||
    results.resources.length > 0 ||
    results.projects.length > 0;

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Search Input Box */}
      <div className="relative flex items-center bg-white rounded-2xl border border-[#E9E2FF] hover:border-[#E9E2FF] focus-within:border-[#120D2B] focus-within:ring-2 focus-within:ring-[#120D2B]/10 shadow-xs transition-all">
        <Search size={16} className="text-[#4A5578] ml-4 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => {
            onSearchChange(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search courses, skills, technologies, providers, or projects..."
          className="w-full py-3 pl-3 pr-20 bg-transparent text-xs sm:text-sm text-[#0B1535] placeholder:text-[#4A5578] outline-none font-medium"
        />

        <div className="flex items-center gap-1.5 mr-3 shrink-0">
          {searchQuery ? (
            <button
              onClick={() => {
                onSearchChange("");
                setIsOpen(false);
              }}
              className="p-1 rounded-full text-[#4A5578] hover:text-[#0B1535] hover:bg-[#F5F7FC] cursor-pointer"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          ) : (
            <span className="hidden sm:inline-flex items-center text-[10px] font-mono font-semibold text-[#4A5578] bg-[#F5F7FC] px-2 py-0.5 rounded-md border border-[#E9E2FF]">
              ⌘K
            </span>
          )}
        </div>
      </div>

      {/* Categorized Dropdown Suggestions */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-[#E9E2FF] shadow-xl z-50 overflow-hidden max-h-96 overflow-y-auto divide-y divide-[#E9E2FF]">
          {/* Quick Header */}
          <div className="p-3 bg-[#F5F7FC] flex items-center justify-between text-[11px] text-[#4A5578] font-medium">
            <span>
              {searchQuery ? `Search results for "${searchQuery}"` : "Suggested topics & pathways"}
            </span>
            <span className="font-mono text-[10px] text-[#4A5578]">ESC to close</span>
          </div>

          {/* 1. SKILLS */}
          {results.skills.length > 0 && (
            <div className="p-3 space-y-1.5">
              <span className="text-[10px] font-bold text-[#4A5578] uppercase tracking-wider block">
                Skills
              </span>
              <div className="flex flex-wrap gap-1.5">
                {results.skills.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => {
                      onSelectSkill(skill);
                      setIsOpen(false);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#F5F7FC] hover:bg-[#F5F7FC] hover:text-[#120D2B] border border-[#E9E2FF] text-xs font-semibold text-[#0B1535] transition cursor-pointer flex items-center gap-1"
                  >
                    <span>{skill}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 2. LEARNING PATHS */}
          {results.paths.length > 0 && (
            <div className="p-3 space-y-1.5">
              <span className="text-[10px] font-bold text-[#4A5578] uppercase tracking-wider block">
                Learning Paths
              </span>
              <div className="space-y-1">
                {results.paths.slice(0, 3).map((path) => (
                  <button
                    key={path.id}
                    onClick={() => {
                      onSelectPath(path.id);
                      setIsOpen(false);
                    }}
                    className="w-full text-left p-2 rounded-xl hover:bg-[#F5F7FC] transition cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-[#F5F7FC] text-[#120D2B] flex items-center justify-center shrink-0">
                        <Compass size={13} />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-[#0B1535] group-hover:text-[#120D2B] block">
                          {path.title}
                        </span>
                        <span className="text-[11px] text-[#4A5578]">
                          {path.steps.length} steps · {path.totalEstimatedHours} hours · {path.category}
                        </span>
                      </div>
                    </div>
                    <ArrowRight size={13} className="text-[#4A5578] group-hover:text-[#120D2B]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 3. FREE RESOURCES */}
          {results.resources.length > 0 && (
            <div className="p-3 space-y-1.5">
              <span className="text-[10px] font-bold text-[#4A5578] uppercase tracking-wider block">
                Free Learning Resources
              </span>
              <div className="space-y-1">
                {results.resources.slice(0, 3).map((res) => (
                  <button
                    key={res.id}
                    onClick={() => {
                      onSelectResource(res.id);
                      setIsOpen(false);
                    }}
                    className="w-full text-left p-2 rounded-xl hover:bg-[#F5F7FC] transition cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-[#EBF5EE] text-[#10B981] flex items-center justify-center shrink-0">
                        <BookOpen size={13} />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-[#0B1535] group-hover:text-[#120D2B] truncate block">
                          {res.title}
                        </span>
                        <span className="text-[11px] text-[#4A5578]">
                          {res.provider} · <strong className="text-[#10B981] uppercase">FREE</strong>
                        </span>
                      </div>
                    </div>
                    <ArrowRight size={13} className="text-[#4A5578] group-hover:text-[#120D2B] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 4. PROJECTS */}
          {results.projects.length > 0 && (
            <div className="p-3 space-y-1.5">
              <span className="text-[10px] font-bold text-[#4A5578] uppercase tracking-wider block">
                Hands-On Projects
              </span>
              <div className="space-y-1">
                {results.projects.slice(0, 2).map((proj) => (
                  <button
                    key={proj.id}
                    onClick={() => {
                      onSelectProject(proj.id);
                      setIsOpen(false);
                    }}
                    className="w-full text-left p-2 rounded-xl hover:bg-[#F5F7FC] transition cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-[#F5F7FC] text-[#120D2B] flex items-center justify-center shrink-0">
                        <FolderGit2 size={13} />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-[#0B1535] group-hover:text-[#120D2B] truncate block">
                          {proj.title}
                        </span>
                        <span className="text-[11px] text-[#4A5578]">
                          {proj.difficulty} · ~{proj.estimatedHours} hrs
                        </span>
                      </div>
                    </div>
                    <ArrowRight size={13} className="text-[#4A5578] group-hover:text-[#120D2B] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {!hasAnyResults && (
            <div className="p-6 text-center text-xs text-[#4A5578]">
              No learning resources or skills found for &quot;{searchQuery}&quot;. Try searching for Python, React, SQL, or Docker.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

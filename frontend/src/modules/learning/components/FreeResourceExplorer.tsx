"use client";

import React, { useState, useMemo } from "react";
import {
  BookOpen,
  Filter,
  Search,
  SlidersHorizontal,
  X,
  ArrowUpDown,
  RotateCcw,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { LearningResource } from "../types";
import { CURATED_FREE_RESOURCES } from "../data/curatedFreeResources";
import { ResourceCard } from "./ResourceCard";

interface FreeResourceExplorerProps {
  onOpenResourceDetail: (resource: LearningResource) => void;
  isResourceSaved: (id: string) => boolean;
  onToggleSaveResource: (id: string) => void;
  initialCategory?: string;
}

export const FreeResourceExplorer: React.FC<FreeResourceExplorerProps> = ({
  onOpenResourceDetail,
  isResourceSaved,
  onToggleSaveResource,
  initialCategory = "all",
}) => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedSkill, setSelectedSkill] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [selectedAccess, setSelectedAccess] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"recommended" | "verified" | "beginner" | "shortest" | "alpha">("recommended");

  const categories = [
    "all",
    "Programming",
    "Web Development",
    "Computer Science",
    "Databases",
    "Machine Learning",
    "Generative AI",
    "Cloud & DevOps",
    "Cybersecurity",
    "UI/UX Design",
  ];

  const skillFilters = [
    "all",
    "Python",
    "SQL",
    "JavaScript",
    "React",
    "Next.js",
    "TypeScript",
    "Machine Learning",
    "Deep Learning",
    "PyTorch",
    "Docker",
    "Kubernetes",
    "Linux",
  ];

  const typeFilters = ["all", "course", "documentation", "practice", "book", "article"];
  const difficultyFilters = ["all", "beginner", "intermediate", "advanced"];
  const accessFilters = ["all", "free", "free_with_account", "free_audit", "freemium"];

  const filteredResources = useMemo(() => {
    return CURATED_FREE_RESOURCES.filter((res) => {
      // Search term
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matchesTitle = res.title.toLowerCase().includes(q);
        const matchesDesc = res.description.toLowerCase().includes(q);
        const matchesProvider = res.provider.toLowerCase().includes(q);
        const matchesSkill = res.skills.some((s) => s.toLowerCase().includes(q));
        const matchesTopic = res.topics?.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesDesc && !matchesProvider && !matchesSkill && !matchesTopic) {
          return false;
        }
      }

      // Category
      if (selectedCategory !== "all" && res.category !== selectedCategory) {
        return false;
      }

      // Skill
      if (
        selectedSkill !== "all" &&
        !res.skills.some((s) => s.toLowerCase().includes(selectedSkill.toLowerCase()))
      ) {
        return false;
      }

      // Resource Type
      if (selectedType !== "all" && res.resourceType !== selectedType) {
        return false;
      }

      // Difficulty
      if (selectedDifficulty !== "all" && res.difficulty !== selectedDifficulty) {
        return false;
      }

      // Access Type
      if (selectedAccess !== "all" && res.accessType !== selectedAccess) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "verified") {
        return (b.verifiedAt || "").localeCompare(a.verifiedAt || "");
      }
      if (sortBy === "beginner") {
        const order = { beginner: 0, intermediate: 1, advanced: 2 };
        return order[a.difficulty] - order[b.difficulty];
      }
      if (sortBy === "shortest") {
        const hA = parseInt(a.duration) || 0;
        const hB = parseInt(b.duration) || 0;
        return hA - hB;
      }
      if (sortBy === "alpha") {
        return a.title.localeCompare(b.title);
      }
      return 0; // Natural curated order
    });
  }, [
    searchTerm,
    selectedCategory,
    selectedSkill,
    selectedType,
    selectedDifficulty,
    selectedAccess,
    sortBy,
  ]);

  const activeFilterCount =
    (searchTerm.trim() ? 1 : 0) +
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedSkill !== "all" ? 1 : 0) +
    (selectedType !== "all" ? 1 : 0) +
    (selectedDifficulty !== "all" ? 1 : 0) +
    (selectedAccess !== "all" ? 1 : 0);

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSelectedSkill("all");
    setSelectedType("all");
    setSelectedDifficulty("all");
    setSelectedAccess("all");
    setSortBy("recommended");
  };

  return (
    <section className="space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#28252D] tracking-tight flex items-center gap-2 m-0">
            <BookOpen size={20} className="text-[#28252D]" />
            <span>Explore Free Learning Resources</span>
          </h2>
          <p className="text-xs text-[#575163] mt-1 m-0">
            Verified official documentation, open courseware from Harvard/MIT, interactive sandboxes, and project repos.
          </p>
        </div>

        {/* Sort & Count */}
        <div className="flex items-center gap-3 self-start md:self-auto text-xs text-[#575163]">
          <span className="font-medium text-[#575163]">
            Showing <strong className="text-[#28252D]">{filteredResources.length}</strong> of {CURATED_FREE_RESOURCES.length}
          </span>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="appearance-none bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#E6E1EC] rounded-xl pl-3 pr-8 py-1.5 text-xs font-semibold text-[#28252D] outline-none cursor-pointer shadow-2xs"
            >
              <option value="recommended">Curated / Relevance</option>
              <option value="verified">Recently Verified</option>
              <option value="beginner">Beginner Friendly First</option>
              <option value="shortest">Shortest Estimated Duration</option>
              <option value="alpha">Alphabetical (A–Z)</option>
            </select>
            <ArrowUpDown
              size={12}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#575163] pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Filter Control Box */}
      <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-4 sm:p-5 shadow-xs space-y-3.5">
        {/* Search row inside explorer */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#575163]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by keyword, technology, or provider..."
              className="w-full pl-9 pr-8 py-2 bg-[#F7F5F2] border border-[#E6E1EC] rounded-xl text-xs text-[#28252D] placeholder:text-[#575163] outline-none focus:border-[#000000] focus:bg-[#FFFFFF]"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#575163] hover:text-[#28252D]"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {activeFilterCount > 0 && (
            <button
              onClick={handleResetFilters}
              className="px-3 py-2 rounded-xl border border-[#E6E1EC] hover:bg-[#F7F5F2] text-xs font-semibold text-[#575163] hover:text-[#28252D] transition flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
            >
              <RotateCcw size={12} />
              <span>Reset Filters ({activeFilterCount})</span>
            </button>
          )}
        </div>

        {/* Category Filter Row */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="font-bold text-[#575163] text-[10px] uppercase tracking-wider mr-1 shrink-0">
            Subject:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
                selectedCategory === cat
                  ? "bg-[#5F4A8B] text-white border-[#000000]"
                  : "bg-[#F7F5F2] hover:bg-[#F7F5F2] text-[#575163] border-[#E6E1EC]"
              }`}
            >
              {cat === "all" ? "All Subjects" : cat}
            </button>
          ))}
        </div>

        {/* Skill Filter Row */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs pt-1 border-t border-[#E6E1EC]">
          <span className="font-bold text-[#575163] text-[10px] uppercase tracking-wider mr-1 shrink-0">
            Skill:
          </span>
          {skillFilters.map((sk) => (
            <button
              key={sk}
              onClick={() => setSelectedSkill(sk)}
              className={`px-2.5 py-0.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition cursor-pointer border ${
                selectedSkill === sk
                  ? "bg-[#5F4A8B] text-white border-[#000000]"
                  : "bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#575163] border-[#E6E1EC]"
              }`}
            >
              {sk === "all" ? "All Skills" : sk}
            </button>
          ))}
        </div>

        {/* Format, Difficulty & Access Row */}
        <div className="pt-2 border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Format Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold text-[#575163] text-[10px] uppercase tracking-wider mr-1">
              Format:
            </span>
            {typeFilters.map((tp) => (
              <button
                key={tp}
                onClick={() => setSelectedType(tp)}
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold capitalize transition cursor-pointer border ${
                  selectedType === tp
                    ? "bg-[#5F4A8B] text-white border-[#000000]"
                    : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:bg-[#F7F5F2]"
                }`}
              >
                {tp === "all" ? "Any Format" : tp}
              </button>
            ))}
          </div>

          {/* Difficulty & Access Chips */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#575163] text-[10px] uppercase tracking-wider mr-1">
                Level:
              </span>
              {difficultyFilters.map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-semibold capitalize transition cursor-pointer border ${
                    selectedDifficulty === diff
                      ? "bg-[#5F4A8B] text-white border-[#000000]"
                      : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:bg-[#F7F5F2]"
                  }`}
                >
                  {diff === "all" ? "All Levels" : diff}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#575163] text-[10px] uppercase tracking-wider mr-1">
                Access:
              </span>
              {accessFilters.map((acc) => (
                <button
                  key={acc}
                  onClick={() => setSelectedAccess(acc)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-semibold capitalize transition cursor-pointer border ${
                    selectedAccess === acc
                      ? "bg-[#5F4A8B] text-white border-[#000000]"
                      : "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC] hover:bg-[#F7F5F2]"
                  }`}
                >
                  {acc === "all"
                    ? "All Access"
                    : acc === "free"
                    ? "100% Free"
                    : acc === "free_with_account"
                    ? "Free w/ Account"
                    : acc === "free_audit"
                    ? "Free Audit"
                    : "Freemium"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Resources Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResources.map((res) => (
          <ResourceCard
            key={res.id}
            resource={res}
            isSaved={isResourceSaved(res.id)}
            onToggleSave={(e) => {
              e.stopPropagation();
              onToggleSaveResource(res.id);
            }}
            onOpenDetail={() => onOpenResourceDetail(res)}
          />
        ))}

        {filteredResources.length === 0 && (
          <div className="col-span-full p-12 text-center bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] space-y-3">
            <h3 className="text-sm font-bold text-[#28252D] m-0">No resources match your filters</h3>
            <p className="text-xs text-[#575163] m-0">
              Try adjusting your search keywords, subject category, or access status filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition cursor-pointer border-none"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

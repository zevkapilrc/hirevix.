"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Layers,
  Terminal,
  Code2,
  Cpu,
  Database,
  Server,
  Shield,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Clock,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { CURATED_FREE_RESOURCES } from "@/src/modules/learning/data/curatedFreeResources";
import { CAREER_LEARNING_PATHS } from "@/src/modules/learning/data/careerLearningPaths";
import { LearningHubNav } from "./LearningHubNav";

interface CategoryMeta {
  id: string;
  title: string;
  description: string;
  icon: any;
  resourceCategoryKey: string;
  relatedPathId: string;
}

const CATEGORY_LIST: CategoryMeta[] = [
  {
    id: "programming",
    title: "Programming & Software Engineering",
    description:
      "Core programming languages, object-oriented design, functional programming, memory models, and standard engineering patterns.",
    icon: Terminal,
    resourceCategoryKey: "Programming",
    relatedPathId: "python-fundamentals",
  },
  {
    id: "web-dev",
    title: "Web & Full-Stack Development",
    description:
      "Frontend component architectures, reactive state management, server-side rendering, RESTful APIs, and full-stack integration.",
    icon: Code2,
    resourceCategoryKey: "Web Development",
    relatedPathId: "full-stack-developer",
  },
  {
    id: "computer-science",
    title: "Computer Science & Data Structures",
    description:
      "Foundational computer science theory, abstract data structures, algorithmic complexity, graph traversal, and dynamic programming.",
    icon: Cpu,
    resourceCategoryKey: "Computer Science",
    relatedPathId: "ai-engineer",
  },
  {
    id: "databases",
    title: "SQL & Relational Databases",
    description:
      "Database schema modeling, SQL query optimization, transaction isolation levels, indexing strategies, and database sharding.",
    icon: Database,
    resourceCategoryKey: "Databases",
    relatedPathId: "data-analyst",
  },
  {
    id: "machine-learning",
    title: "Machine Learning & AI",
    description:
      "Statistical modeling, linear algebra foundations, deep neural networks, model training, loss functions, and evaluation metrics.",
    icon: Layers,
    resourceCategoryKey: "Machine Learning",
    relatedPathId: "data-scientist",
  },
  {
    id: "cloud-devops",
    title: "Cloud Infrastructure & DevOps",
    description:
      "Containerization with Docker, Kubernetes orchestration, Linux system administration, CI/CD pipelines, and cloud hosting.",
    icon: Server,
    resourceCategoryKey: "Cloud & DevOps",
    relatedPathId: "devops-engineer",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Defensive Systems",
    description:
      "Network security protocols, application vulnerability auditing, encryption primitives, incident response, and defense-in-depth.",
    icon: Shield,
    resourceCategoryKey: "Cybersecurity",
    relatedPathId: "cybersecurity",
  },
];

export function CategoriesWorkspace() {
  const [selectedCatId, setSelectedCatId] = useState<string>("programming");

  const selectedCategory = useMemo(() => {
    return (
      CATEGORY_LIST.find((c) => c.id === selectedCatId) || CATEGORY_LIST[0]
    );
  }, [selectedCatId]);

  // Filter courses for this category
  const matchingCourses = useMemo(() => {
    return CURATED_FREE_RESOURCES.filter(
      (r) =>
        r.category?.toLowerCase() ===
          selectedCategory.resourceCategoryKey.toLowerCase() ||
        r.skills.some((s) =>
          selectedCategory.title.toLowerCase().includes(s.toLowerCase())
        )
    );
  }, [selectedCategory]);

  // Related Path
  const relatedPath = useMemo(() => {
    return CAREER_LEARNING_PATHS.find(
      (p) => p.id === selectedCategory.relatedPathId
    );
  }, [selectedCategory]);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16 font-sans">
      {/* ── 01. SHARED LEARNING NAVIGATION HUB ── */}
      <LearningHubNav activeTab="categories" />

      {/* ── 02. HEADER BANNER ── */}
      <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-10 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-3 py-1 rounded-full border border-[#E9E2FF]">
              Learning Taxonomy
            </span>
            <span className="text-xs font-bold text-[#51607A]">
              7 Core Engineering Disciplines
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#17143F] tracking-tight m-0">
            Domain Categories
          </h1>
          <p className="text-xs sm:text-sm text-[#51607A] leading-relaxed m-0">
            Explore verified curriculums organized by technical discipline. Navigate directly to foundational courses and structured career learning paths.
          </p>
        </div>

        <Link
          href="/learning/courses"
          className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs shrink-0 no-underline"
        >
          <BookOpen size={15} />
          <span>View All Courses</span>
        </Link>
      </div>

      {/* ── 03. CATEGORY GRID CARDS ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CATEGORY_LIST.map((cat) => {
          const Icon = cat.icon;
          const isSelected = cat.id === selectedCategory.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCatId(cat.id)}
              className={`p-5 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between space-y-3 ${
                isSelected
                  ? "border-[#6941F5] bg-[#FAF8FF] ring-1 ring-[#6941F5] shadow-xs"
                  : "border-[#E9E2FF] bg-white hover:border-[#6941F5]/40"
              }`}
            >
              <div className="space-y-2">
                <span
                  className={`p-2 rounded-xl inline-block border ${
                    isSelected
                      ? "bg-[#6941F5] text-white border-[#6941F5]"
                      : "bg-[#FAF8FF] text-[#6941F5] border-[#E9E2FF]"
                  }`}
                >
                  <Icon size={18} />
                </span>

                <h3 className="text-sm font-extrabold text-[#17143F] leading-snug m-0">
                  {cat.title}
                </h3>

                <p className="text-xs text-[#51607A] leading-relaxed line-clamp-2 m-0">
                  {cat.description}
                </p>
              </div>

              <div className="flex items-center gap-1 text-xs font-bold text-[#6941F5] pt-1">
                <span>{isSelected ? "Selected Domain" : "View Courses"}</span>
                <ChevronRight size={13} />
              </div>
            </button>
          );
        })}
      </div>

      {/* ── 04. SELECTED CATEGORY SPOTLIGHT ── */}
      <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E9E2FF]">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded-md border border-[#E9E2FF]">
              Domain Overview
            </span>
            <h2 className="text-xl font-extrabold text-[#17143F] mt-1 m-0">
              {selectedCategory.title}
            </h2>
            <p className="text-xs text-[#51607A] mt-0.5 m-0">
              {selectedCategory.description}
            </p>
          </div>

          {relatedPath && (
            <Link
              href={`/learning/paths?id=${relatedPath.id}`}
              className="px-4 py-2 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-bold text-[#6941F5] transition flex items-center gap-1.5 no-underline shrink-0"
            >
              <GraduationCap size={14} />
              <span>Related Path: {relatedPath.shortTitle}</span>
            </Link>
          )}
        </div>

        {/* Courses in this Category */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-[#17143F] uppercase tracking-wider m-0">
              Verified Courses in this Domain ({matchingCourses.length})
            </h3>
            <Link
              href="/learning/courses"
              className="text-xs font-bold text-[#6941F5] hover:underline no-underline"
            >
              Open Full Catalog &rarr;
            </Link>
          </div>

          {matchingCourses.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#51607A] bg-[#FAF8FF] rounded-2xl border border-[#E9E2FF]">
              No courses directly tagged under this category. Explore related courses in the catalog.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchingCourses.map((c) => (
                <div
                  key={c.id}
                  className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] hover:bg-white hover:border-[#6941F5]/40 transition space-y-3 text-left"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white border border-[#E9E2FF] text-[#6941F5]">
                      {c.provider}
                    </span>
                    <span className="text-[#51607A]">{c.duration}</span>
                  </div>

                  <h4 className="text-sm font-extrabold text-[#17143F] leading-snug m-0">
                    {c.title}
                  </h4>

                  <p className="text-xs text-[#51607A] line-clamp-2 leading-relaxed m-0">
                    {c.description}
                  </p>

                  <div className="pt-2 border-t border-[#E9E2FF] flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#10B981]">
                      Open Access
                    </span>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#6941F5] hover:underline flex items-center gap-1 no-underline"
                    >
                      <span>Learn on Site</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CategoriesWorkspace;


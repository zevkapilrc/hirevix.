"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Layers,
  Terminal,
  Code2,
  Cpu,
  Database,
  Server,
  Shield,
  Compass,
  GraduationCap,
  ArrowRight,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import { LearningHubNav } from "./LearningHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

interface CategoryMeta {
  id: string;
  name: string;
  description: string;
  iconName: string;
  courseCount: number;
  subcategories: string[];
  targetRoles: string[];
  relatedPathId: string;
}

const DEFAULT_CATEGORIES: CategoryMeta[] = [
  {
    id: "programming",
    name: "Programming & Software Engineering",
    description: "Core programming languages, algorithms, data structures, low-level systems, and software engineering patterns in Python, Java, C++, Go, and Rust.",
    iconName: "Terminal",
    courseCount: 18,
    subcategories: ["Python", "Java", "C++", "Go", "Rust", "Algorithms", "System Design"],
    targetRoles: ["Software Engineer", "Backend Developer", "Systems Programmer"],
    relatedPathId: "path-backend-systems",
  },
  {
    id: "artificial-intelligence",
    name: "Artificial Intelligence & Machine Learning",
    description: "Supervised algorithms, deep learning neural networks, transformers, generative AI, LLMs, prompt engineering, and autonomous agent frameworks.",
    iconName: "Cpu",
    courseCount: 18,
    subcategories: ["Machine Learning", "Deep Learning", "Generative AI", "LLMs", "Prompt Engineering", "RAG", "AI Agents"],
    targetRoles: ["AI Engineer", "ML Engineer", "AI Research Scientist"],
    relatedPathId: "path-ai-engineer",
  },
  {
    id: "data-science",
    name: "Data Science & Analytics",
    description: "Relational SQL querying, statistical inference, data wrangling with Pandas, business intelligence dashboards (Tableau, Power BI), and data pipelines.",
    iconName: "Database",
    courseCount: 17,
    subcategories: ["SQL & Databases", "Data Analysis", "Business Intelligence", "Data Engineering", "Mathematics"],
    targetRoles: ["Data Analyst", "Data Scientist", "Analytics Engineer"],
    relatedPathId: "path-data-scientist",
  },
  {
    id: "web-mobile",
    name: "Web & Mobile Development",
    description: "Modern full-stack web and cross-platform mobile engineering: React, Next.js, TypeScript, Node.js, FastAPI, Flutter, and React Native.",
    iconName: "Code2",
    courseCount: 17,
    subcategories: ["Frontend", "Full Stack", "Backend", "TypeScript", "Mobile"],
    targetRoles: ["Full Stack Developer", "Frontend Engineer", "Mobile App Developer"],
    relatedPathId: "path-fullstack-engineer",
  },
  {
    id: "cloud-devops",
    name: "Cloud Computing & DevOps",
    description: "Cloud-native infrastructure and automation: AWS, Microsoft Azure, Google Cloud, Docker containerization, Kubernetes orchestration, and Terraform IaC.",
    iconName: "Server",
    courseCount: 15,
    subcategories: ["AWS", "Azure", "Google Cloud", "DevOps", "Kubernetes", "Terraform"],
    targetRoles: ["Cloud Architect", "DevOps Engineer", "Site Reliability Engineer (SRE)"],
    relatedPathId: "path-cloud-devops",
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity & Networks",
    description: "Enterprise defensive security, application security (OWASP Top 10), penetration testing, cryptography, network protocols, Wireshark, and intrusion detection.",
    iconName: "Shield",
    courseCount: 15,
    subcategories: ["Information Security", "Web Security", "Computer Networking", "System Security", "Cryptography"],
    targetRoles: ["Cybersecurity Analyst", "Security Engineer", "SOC Analyst"],
    relatedPathId: "path-cybersecurity-analyst",
  },
  {
    id: "design-product",
    name: "UI/UX Design & Product",
    description: "Interface craft and user experience strategy: Figma Auto Layout, design systems, usability heuristics, user research, wireframing, and product management.",
    iconName: "Compass",
    courseCount: 11,
    subcategories: ["UI Design", "UX Research", "Design Systems", "Product Management", "Design Thinking"],
    targetRoles: ["Product Designer", "UI/UX Designer", "Product Manager"],
    relatedPathId: "path-uiux-designer",
  },
  {
    id: "business-management",
    name: "Business, Management & Professional Skills",
    description: "Essential career and leadership competencies: Agile project management, Scrum Master practices, technical writing for engineers, and principled negotiation.",
    iconName: "GraduationCap",
    courseCount: 14,
    subcategories: ["Project Management", "Agile & Scrum", "Technical Writing", "Entrepreneurship", "Business Strategy"],
    targetRoles: ["Agile Delivery Lead", "Project Manager", "Scrum Master"],
    relatedPathId: "path-agile-project-manager",
  },
];

export function CategoriesWorkspace() {
  const [categories, setCategories] = useState<CategoryMeta[]>(DEFAULT_CATEGORIES);

  useEffect(() => {
    fetch("/api/learning/categories")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.categories) {
          const mapped: CategoryMeta[] = data.categories.map((cat: any) => ({
            id: cat.slug || cat.id,
            name: cat.name,
            description: cat.description,
            iconName: cat.icon,
            courseCount: cat.course_count,
            subcategories: cat.subcategories || [],
            targetRoles: cat.target_roles || [],
            relatedPathId: `path-${cat.slug || cat.id}`,
          }));
          setCategories(mapped);
        }
      })
      .catch(() => {});
  }, []);

  const renderIcon = (name: string) => {
    switch (name) {
      case "Terminal":
        return <Terminal className="w-6 h-6 text-[#5F4A8B]" />;
      case "Cpu":
        return <Cpu className="w-6 h-6 text-[#5F4A8B]" />;
      case "Database":
        return <Database className="w-6 h-6 text-[#5F4A8B]" />;
      case "Code2":
        return <Code2 className="w-6 h-6 text-[#5F4A8B]" />;
      case "Server":
        return <Server className="w-6 h-6 text-[#5F4A8B]" />;
      case "Shield":
        return <Shield className="w-6 h-6 text-[#5F4A8B]" />;
      case "Compass":
        return <Compass className="w-6 h-6 text-[#5F4A8B]" />;
      default:
        return <GraduationCap className="w-6 h-6 text-[#5F4A8B]" />;
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 pb-16 font-sans">
      {/* ── 01. NAVIGATION HUB ── */}
      <LearningHubNav activeTab="categories" />

      {/* ── 02. HEADER BANNER ── */}
      <section className="relative isolate overflow-hidden bg-surface rounded-[24px] border border-line p-6 sm:p-10 shadow-level-1">
        <HomeHeroBackdrop />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] bg-[#E8DFF0] px-3 py-1 rounded-full border border-[#E6E1EC]/35 inline-block">
              Curriculum Taxonomy
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold font-display text-ink-950 tracking-tight m-0">
              8 Primary Engineering &amp; Leadership Disciplines
            </h1>
            <p className="text-xs sm:text-sm text-ink-600 leading-relaxed m-0">
              Browse structured learning domains organized by industry competency frameworks, career outcomes, and verified course catalogs.
            </p>
          </div>
        </div>
      </section>

      {/* ── 03. CATEGORIES GRID ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-surface rounded-[24px] border border-line p-6 sm:p-8 hover:shadow-level-2 hover:border-primary-300 transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              {/* Category Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="w-12 h-12 rounded-2xl bg-subtle border border-line flex items-center justify-center shrink-0">
                  {renderIcon(cat.iconName)}
                </div>
                <span className="text-xs font-bold text-primary-700 bg-primary-50 px-3 py-1 rounded-full border border-primary-200 tabular-nums">
                  {cat.courseCount} Verified Courses
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold font-display text-ink-950 m-0">
                  {cat.name}
                </h3>
                <p className="text-xs sm:text-sm text-ink-600 mt-1.5 leading-relaxed m-0">
                  {cat.description}
                </p>
              </div>

              {/* Subcategories */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] font-mono font-bold text-ink-500 uppercase tracking-wider block">
                  Core Topics:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {cat.subcategories.map((sub, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-subtle border border-line text-[11px] font-medium text-ink-950"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-[#E6E1EC] flex items-center justify-between gap-3">
              <Link
                href={`/learning/paths`}
                className="text-xs font-semibold text-[#575163] hover:text-[#28252D] no-underline flex items-center gap-1"
              >
                View Career Path <ChevronRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href={`/learning/courses?category=${encodeURIComponent(cat.name)}`}
                className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs no-underline"
              >
                <span>Browse {cat.courseCount} Courses</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoriesWorkspace;

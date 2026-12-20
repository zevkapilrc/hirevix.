"use client";

import React, { useState } from "react";
import {
  Compass,
  GraduationCap,
  Briefcase,
  Layers,
  Sparkles,
  ArrowRight,
  Stethoscope,
  Scale,
  Sprout,
  FlaskConical,
  Palette,
  TrendingUp,
  Building2,
  BookOpen,
  DollarSign,
} from "lucide-react";
import { PersonalizedCareerPath } from "@/src/store/useCareerProfileStore";

interface CategoryData {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  directions: Array<{
    title: string;
    fitTier: string;
    fitScore: number;
    primarySkills: string[];
    entryDifficulty: "Accessible" | "Moderate" | "Advanced";
    salaryRange: string;
  }>;
}

const CAREER_CATEGORIES: CategoryData[] = [
  {
    id: "tech",
    name: "Technology & AI",
    icon: Sparkles,
    description: "Software engineering, analytics, AI/ML models, and cloud systems.",
    directions: [
      { title: "Data Analyst & BI Specialist", fitTier: "High Synergy", fitScore: 92, primarySkills: ["SQL", "Python", "Dashboards"], entryDifficulty: "Accessible", salaryRange: "₹6L - ₹14L LPA" },
      { title: "Machine Learning Engineer", fitTier: "Strong Match", fitScore: 86, primarySkills: ["Python", "PyTorch", "Data Pipelines"], entryDifficulty: "Moderate", salaryRange: "₹10L - ₹22L LPA" },
      { title: "Full Stack Software Engineer", fitTier: "High Proximity", fitScore: 84, primarySkills: ["TypeScript", "Next.js", "APIs"], entryDifficulty: "Moderate", salaryRange: "₹7L - ₹16L LPA" },
      { title: "Cloud & DevOps Specialist", fitTier: "Adjacent Path", fitScore: 78, primarySkills: ["Docker", "CI/CD", "AWS/GCP"], entryDifficulty: "Advanced", salaryRange: "₹9L - ₹20L LPA" },
    ],
  },
  {
    id: "science",
    name: "Science & Chemistry",
    icon: FlaskConical,
    description: "Analytical chemistry, pharmaceutical research, laboratory testing, and life sciences.",
    directions: [
      { title: "Analytical Chemist / QC Specialist", fitTier: "High Synergy", fitScore: 94, primarySkills: ["HPLC", "Titration", "GLP/cGMP"], entryDifficulty: "Accessible", salaryRange: "₹5L - ₹11L LPA" },
      { title: "Formulation Research Scientist", fitTier: "Strong Match", fitScore: 87, primarySkills: ["DoE", "Spectroscopy", "Assay Design"], entryDifficulty: "Moderate", salaryRange: "₹8L - ₹16L LPA" },
      { title: "Clinical Laboratory Technologist", fitTier: "High Proximity", fitScore: 82, primarySkills: ["Sample Prep", "Biochem", "ISO 17025"], entryDifficulty: "Accessible", salaryRange: "₹4.5L - ₹9L LPA" },
    ],
  },
  {
    id: "agriculture",
    name: "Agriculture & Agri-Tech",
    icon: Sprout,
    description: "Agronomy, precision farming, crop protection, and agricultural supply chain.",
    directions: [
      { title: "Agronomist / Crop Science Advisor", fitTier: "High Synergy", fitScore: 93, primarySkills: ["Soil Science", "Crop Protection", "Field Trials"], entryDifficulty: "Accessible", salaryRange: "₹4.5L - ₹10L LPA" },
      { title: "Agri-Tech Precision Specialist", fitTier: "Strong Match", fitScore: 88, primarySkills: ["GIS Mapping", "Sensor Data", "IoT"], entryDifficulty: "Moderate", salaryRange: "₹6L - ₹14L LPA" },
      { title: "Agricultural Quality Inspector", fitTier: "High Proximity", fitScore: 81, primarySkills: ["FSSAI", "Seed Certification", "Testing"], entryDifficulty: "Accessible", salaryRange: "₹4L - ₹8.5L LPA" },
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare & Nursing",
    icon: Stethoscope,
    description: "Clinical nursing, hospital operations, patient care, and healthcare administration.",
    directions: [
      { title: "Clinical Staff Nurse / Specialist", fitTier: "High Synergy", fitScore: 95, primarySkills: ["Patient Care", "BLS/ACLS", "Medication Admin"], entryDifficulty: "Accessible", salaryRange: "₹4L - ₹9L LPA" },
      { title: "Clinical Research Coordinator", fitTier: "Strong Match", fitScore: 89, primarySkills: ["GCP", "Protocol Execution", "Data Capture"], entryDifficulty: "Moderate", salaryRange: "₹6L - ₹12L LPA" },
      { title: "Healthcare Operations Associate", fitTier: "Adjacent Path", fitScore: 80, primarySkills: ["NABH Standards", "EMR Systems", "Billing"], entryDifficulty: "Moderate", salaryRange: "₹5L - ₹10L LPA" },
    ],
  },
  {
    id: "law",
    name: "Law & Compliance",
    icon: Scale,
    description: "Corporate compliance, legal research, contract management, and regulatory advisory.",
    directions: [
      { title: "Legal Associate / Research Analyst", fitTier: "High Synergy", fitScore: 92, primarySkills: ["Statutory Research", "Drafting", "Case Analysis"], entryDifficulty: "Accessible", salaryRange: "₹5L - ₹12L LPA" },
      { title: "Corporate Compliance Analyst", fitTier: "Strong Match", fitScore: 88, primarySkills: ["Regulatory Filings", "Risk Audit", "Contract Review"], entryDifficulty: "Moderate", salaryRange: "₹7L - ₹15L LPA" },
      { title: "IP & Trademark Associate", fitTier: "High Proximity", fitScore: 82, primarySkills: ["Patent Search", "Filing Procedures", "Documentation"], entryDifficulty: "Moderate", salaryRange: "₹6L - ₹14L LPA" },
    ],
  },
  {
    id: "finance",
    name: "Finance & Commerce",
    icon: DollarSign,
    description: "Financial analysis, auditing, accounting standards, taxation, and investment banking.",
    directions: [
      { title: "Financial Analyst / FP&A", fitTier: "High Synergy", fitScore: 93, primarySkills: ["Financial Modeling", "Excel", "P&L Analysis"], entryDifficulty: "Accessible", salaryRange: "₹6L - ₹14L LPA" },
      { title: "Corporate Tax & Audit Executive", fitTier: "Strong Match", fitScore: 87, primarySkills: ["GST/TDS", "Statutory Audit", "Tally/ERP"], entryDifficulty: "Accessible", salaryRange: "₹5L - ₹11L LPA" },
      { title: "Investment & Risk Analyst", fitTier: "High Proximity", fitScore: 83, primarySkills: ["DCF Modeling", "Portfolio Analytics", "Due Diligence"], entryDifficulty: "Moderate", salaryRange: "₹8L - ₹18L LPA" },
    ],
  },
  {
    id: "business",
    name: "Business & Management",
    icon: Building2,
    description: "Business operations, strategy, project coordination, and management consulting.",
    directions: [
      { title: "Business Operations Specialist", fitTier: "High Synergy", fitScore: 90, primarySkills: ["Process Mapping", "KPI Tracking", "Cross-Functional"], entryDifficulty: "Accessible", salaryRange: "₹5.5L - ₹12L LPA" },
      { title: "Associate Project Manager", fitTier: "Strong Match", fitScore: 85, primarySkills: ["Agile/Scrum", "Risk Management", "Stakeholder Comms"], entryDifficulty: "Moderate", salaryRange: "₹7L - ₹15L LPA" },
      { title: "Management Consultant Associate", fitTier: "Adjacent Path", fitScore: 80, primarySkills: ["Structured Thinking", "Slide Decks", "Data Synthesis"], entryDifficulty: "Advanced", salaryRange: "₹9L - ₹20L LPA" },
    ],
  },
  {
    id: "design",
    name: "Design & Creative",
    icon: Palette,
    description: "UI/UX design, visual brand identity, digital communication, and multimedia.",
    directions: [
      { title: "Product & UI/UX Designer", fitTier: "High Synergy", fitScore: 91, primarySkills: ["Figma", "User Research", "Wireframing"], entryDifficulty: "Accessible", salaryRange: "₹6L - ₹15L LPA" },
      { title: "Visual Brand Strategist", fitTier: "Strong Match", fitScore: 84, primarySkills: ["Design Systems", "Typography", "Adobe Suite"], entryDifficulty: "Accessible", salaryRange: "₹5L - ₹12L LPA" },
    ],
  },
];

interface CareerCategoryExplorerProps {
  currentDomain: string;
  onSelectCareer: (careerName: string) => void;
}

export function CareerCategoryExplorer({
  currentDomain,
  onSelectCareer,
}: CareerCategoryExplorerProps) {
  const [selectedCatId, setSelectedCatId] = useState<string>(() => {
    const dom = currentDomain.toLowerCase();
    if (dom.includes("sci") || dom.includes("chem")) return "science";
    if (dom.includes("agri")) return "agriculture";
    if (dom.includes("nurs") || dom.includes("health")) return "healthcare";
    if (dom.includes("law") || dom.includes("legal")) return "law";
    if (dom.includes("comm") || dom.includes("finan") || dom.includes("account")) return "finance";
    if (dom.includes("desig")) return "design";
    return "tech";
  });

  const activeCategory = CAREER_CATEGORIES.find((c) => c.id === selectedCatId) || CAREER_CATEGORIES[0];

  return (
    <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#28252D] mb-1">
            <Compass size={13} />
            <span>Universal Domain Directory</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#090D16] tracking-tight m-0">
            Explore Career Directions by Category
          </h2>
          <p className="text-xs text-[#7E778B] mt-1 m-0">
            Comprehensive career paths mapped across all academic disciplines.
          </p>
        </div>

        <span className="text-xs font-bold text-[#7E778B] bg-[#F7F5F2] px-3 py-1.5 rounded-xl border border-[#E6E1EC] self-start sm:self-auto">
          {CAREER_CATEGORIES.length} Specialized Domains
        </span>
      </div>

      {/* Category Selection Tabs */}
      <div className="flex flex-wrap gap-2">
        {CAREER_CATEGORIES.map((cat) => {
          const isSelected = selectedCatId === cat.id;
          const Icon = cat.icon;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCatId(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                isSelected
                  ? "bg-[#5F4A8B] text-white shadow-2xs border border-[#5F4A8B]"
                  : "bg-[#F7F5F2] text-[#575163] hover:bg-[#FFFFFF] border border-[#E6E1EC]"
              }`}
            >
              <Icon size={14} className={isSelected ? "text-white" : "text-[#28252D]"} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Category Information Banner */}
      <div className="p-4 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div>
          <strong className="text-[#28252D] font-bold">{activeCategory.name}:</strong>{" "}
          <span className="text-[#7E778B]">{activeCategory.description}</span>
        </div>
        <span className="text-[11px] font-bold text-[#28252D] shrink-0">
          {activeCategory.directions.length} Verified Pathways
        </span>
      </div>

      {/* Directions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeCategory.directions.map((dir, idx) => (
          <div
            key={idx}
            className="p-5 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className="px-2 py-0.5 rounded-md bg-[#E8DFF0] text-forest-700 text-[10px] font-black uppercase border border-sage-200">
                  {dir.fitTier}
                </span>

                <span className="text-xs font-black text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded border border-[#CBE3D6]">
                  {dir.fitScore}% Fit
                </span>
              </div>

              <div>
                <h3 className="text-base font-black text-[#28252D] m-0 leading-snug">
                  {dir.title}
                </h3>
                <div className="text-xs font-bold text-[#287A55] mt-1">
                  {dir.salaryRange} (Market Est.)
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-1.5 pt-2 border-t border-[#E6E1EC]">
                <div className="text-[10.5px] font-bold text-[#7E778B] uppercase">Core Competencies:</div>
                <div className="flex flex-wrap gap-1">
                  {dir.primarySkills.map((sk, i) => (
                    <span key={i} className="text-[11px] font-semibold bg-[#F7F5F2] text-[#575163] px-2 py-0.5 rounded border border-[#E6E1EC]">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="pt-2 border-t border-[#E6E1EC] flex items-center justify-between">
              <span className="text-[11px] text-[#7E778B]">
                Entry: <strong className="text-[#575163]">{dir.entryDifficulty}</strong>
              </span>

              <button
                type="button"
                onClick={() => onSelectCareer(dir.title)}
                className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#5F4A8B]/30 text-[#28252D] text-xs font-bold transition flex items-center gap-1 cursor-pointer"
              >
                <span>Select Direction</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

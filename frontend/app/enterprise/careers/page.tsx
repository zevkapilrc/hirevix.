"use client";

import React, { useState } from "react";
import { GitFork, ArrowRight, Plus } from "lucide-react";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

interface CareerPathNode {
  title: string;
  level: string;
  avgSalary: string;
  keySkills: string[];
  readinessPct: number;
}

export default function EnterpriseCareersPage() {
  const [selectedTrack, setSelectedTrack] = useState<
    "software" | "data" | "product"
  >("software");

  const paths: Record<string, CareerPathNode[]> = {
    software: [
      {
        title: "Software Engineer",
        level: "L3 / IC3",
        avgSalary: "$130k - $160k",
        keySkills: ["Python", "React", "SQL", "Git"],
        readinessPct: 100,
      },
      {
        title: "Senior Software Engineer",
        level: "L4 / IC4",
        avgSalary: "$170k - $210k",
        keySkills: [
          "System Design",
          "Cloud Infrastructure",
          "CI/CD",
          "Distributed Caching",
        ],
        readinessPct: 78,
      },
      {
        title: "Staff Systems Engineer",
        level: "L5 / IC5",
        avgSalary: "$230k - $290k",
        keySkills: [
          "Service Architecture",
          "Reliability Engineering",
          "Performance Tuning",
          "Cross-Team Leadership",
        ],
        readinessPct: 42,
      },
    ],
    data: [
      {
        title: "Data Analyst",
        level: "L3 / IC3",
        avgSalary: "$110k - $140k",
        keySkills: ["SQL", "Tableau", "Python", "ETL"],
        readinessPct: 100,
      },
      {
        title: "Senior Analytics Engineer",
        level: "L4 / IC4",
        avgSalary: "$160k - $195k",
        keySkills: ["dbt", "Snowflake", "Data Modeling", "Airflow"],
        readinessPct: 72,
      },
      {
        title: "Staff Data Platform Engineer",
        level: "L5 / IC5",
        avgSalary: "$220k - $275k",
        keySkills: [
          "Real-time Streaming",
          "Kafka",
          "MLOps",
          "Feature Stores",
        ],
        readinessPct: 35,
      },
    ],
    product: [
      {
        title: "Associate Product Manager",
        level: "L3 / IC3",
        avgSalary: "$115k - $145k",
        keySkills: ["Product Discovery", "PRDs", "User Analytics", "Agile"],
        readinessPct: 100,
      },
      {
        title: "Senior Product Manager",
        level: "L4 / IC4",
        avgSalary: "$165k - $205k",
        keySkills: [
          "GTM Strategy",
          "Revenue Architecture",
          "Cross-Org Roadmaps",
        ],
        readinessPct: 65,
      },
      {
        title: "Principal Product Director",
        level: "L6 / M2",
        avgSalary: "$240k - $310k",
        keySkills: [
          "Portfolio Vision",
          "Executive Alignment",
          "P&L Management",
        ],
        readinessPct: 30,
      },
    ],
  };

  const activePath = paths[selectedTrack];

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Career Development"
        title="Career Paths &amp; Progression Ladders"
        description="Structured role ladders with baseline competencies, compensation bands, and cohort readiness tracking."
        actions={
          <button
            type="button"
            onClick={() => toast.success("Career pathway template opened.")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#6941F5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5427D9] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Define Career Track
          </button>
        }
      />

      {/* Track Selector */}
      <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#E9E2FF] bg-white p-1.5">
        {[
          { id: "software", label: "Software Engineering Ladder" },
          { id: "data", label: "Data & Platform Ladder" },
          { id: "product", label: "Product Leadership Ladder" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSelectedTrack(t.id as any)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              selectedTrack === t.id
                ? "bg-[#6941F5] text-white shadow-xs"
                : "bg-transparent text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Progression Steps */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {activePath.map((node, i) => (
          <div
            key={node.title}
            className="flex flex-col justify-between space-y-4 rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <ConsoleStatusBadge
                  label={`STEP ${i + 1} · ${node.level}`}
                  tone="purple"
                />
                <span className="font-mono text-[11px] font-medium text-[#51607A]">
                  {node.avgSalary}
                </span>
              </div>

              <h3 className="m-0 text-base font-bold text-[#17143F]">
                {node.title}
              </h3>

              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-[#51607A]">Cohort Readiness</span>
                  <span className="font-bold text-[#5427D9]">
                    {node.readinessPct}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0ECFF]">
                  <div
                    className="h-full rounded-full bg-[#6941F5]"
                    style={{ width: `${node.readinessPct}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#51607A]">
                  Required Competencies
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {node.keySkills.map((sk) => (
                    <span
                      key={sk}
                      className="rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] px-2.5 py-1 text-[11px] font-medium text-[#17143F]"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#E9E2FF] pt-4 text-xs">
              <span className="inline-flex items-center gap-1 text-[#51607A]">
                <GitFork className="h-3.5 w-3.5 text-[#6941F5]" />
                {node.level}
              </span>
              <button
                type="button"
                onClick={() =>
                  toast.success(`Filtered directory for ${node.title}`)
                }
                className="inline-flex items-center gap-1 border-none bg-transparent p-0 text-xs font-semibold text-[#6941F5] hover:underline cursor-pointer"
              >
                <span>View Eligible</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

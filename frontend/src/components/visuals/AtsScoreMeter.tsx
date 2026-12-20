"use client";

import React from "react";
import { ShieldCheck, Award, Zap, CheckCircle2, Target, Eye, Sparkles } from "lucide-react";
import {
  VisualizationCard,
  ChartHeader,
  ScoreIndicator,
  ProgressIndicator,
  getScoreTier,
  HIREVIX_VIZ_PALETTE,
} from "@/src/components/visualizations";

interface SubScoreItem {
  key: string;
  label: string;
  score: number | null;
  icon?: React.ElementType;
  weight?: string;
  description?: string;
}

interface AtsScoreMeterProps {
  score: number;
  subScores?: {
    ats?: number;
    impact?: number;
    clarity?: number;
    structure?: number;
    keywords?: number;
    repetition?: number;
    spellingGrammar?: number;
    hrRedFlags?: number;
    discrimination?: number;
    seniority?: number;
  };
  detectedRole?: string;
  atsSoftwarePass?: {
    taleo: number;
    workday: number;
    greenhouse: number;
    lever: number;
  };
}

export function AtsScoreMeter({
  score = 88,
  subScores,
  detectedRole = "Target Engineering Role",
  atsSoftwarePass,
}: AtsScoreMeterProps) {
  const tierMeta = getScoreTier(score, 100);

  const subItems: SubScoreItem[] = [
    { key: "ats", label: "ATS Keyword Index", score: subScores?.ats ?? null, icon: Target, weight: "25%", description: "Match density against target JD keywords" },
    { key: "impact", label: "Quantified Impact", score: subScores?.impact ?? null, icon: Zap, weight: "20%", description: "STAR metrics and quantified business values" },
    { key: "clarity", label: "Clarity & Readability", score: subScores?.clarity ?? null, icon: Eye, weight: "15%", description: "Concise phrasing and bullet length" },
    { key: "structure", label: "Section Tree Hierarchy", score: subScores?.structure ?? null, icon: ShieldCheck, weight: "10%", description: "Standard ATS headings & section order" },
    { key: "keywords", label: "Skill DNA Coverage", score: subScores?.keywords ?? null, icon: Sparkles, weight: "10%", description: "Core frameworks and domain tools" },
    { key: "spellingGrammar", label: "Grammar & Phrasing", score: subScores?.spellingGrammar ?? null, icon: Award, weight: "10%", description: "Action verb tense and zero typos" },
    { key: "seniority", label: "Seniority & Tone", score: subScores?.seniority ?? null, icon: CheckCircle2, weight: "10%", description: "Leadership verbs and ownership scale" },
  ];

  const parserItems = atsSoftwarePass
    ? [
        { name: "Taleo", val: atsSoftwarePass.taleo },
        { name: "Workday", val: atsSoftwarePass.workday },
        { name: "Greenhouse", val: atsSoftwarePass.greenhouse },
        { name: "Lever", val: atsSoftwarePass.lever },
      ]
    : [];

  return (
    <VisualizationCard ariaLabel="ATS Compatibility Score Matrix">
      <ChartHeader
        eyebrow="HIREVIX INTELLIGENCE ATS ENGINE"
        title="ATS Compatibility Score Matrix"
        subtitle={`Calibrated against ${detectedRole} screening rubrics.`}
        provenance="Deterministic Engine"
        actions={
          <div
            className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2"
            style={{ backgroundColor: tierMeta.bg, borderColor: tierMeta.border }}
          >
            <Sparkles size={14} style={{ color: tierMeta.color }} />
            <div className="leading-tight">
              <span className="type-tech-label block font-mono text-[10px] uppercase tracking-wider text-[#7E778B]">
                Verdict
              </span>
              <span className="font-sans text-xs sm:text-sm font-semibold" style={{ color: tierMeta.textColor }}>
                {tierMeta.label}
              </span>
            </div>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-2xl border border-[#E5EEEC] bg-[#F7FAF9] p-5 sm:p-6 space-y-5">
          <ScoreIndicator
            score={score}
            maxScore={100}
            size="xl"
            variant="semi"
            label="ATS Compatibility"
            showTierBadge
          />

          <div className="w-full space-y-1.5">
            <div className="type-tech-label flex justify-between font-mono text-[10px] text-[#7E778B]">
              <span className="text-[#B42318]">0–39 Low</span>
              <span className="text-[#B45309]">40–59 Dev</span>
              <span className="text-[#0F766E]">60–79 Comp</span>
              <span className="text-[#5F4A8B]">80–100 Strong</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#E6E1EC] overflow-hidden flex">
              <div className="w-[40%] h-full bg-[#B42318]/45" />
              <div className="w-[20%] h-full bg-[#B45309]/55" />
              <div className="w-[20%] h-full bg-[#0F766E]/65" />
              <div className="w-[20%] h-full bg-[#5F4A8B]" />
            </div>
          </div>

          {parserItems.length > 0 && (
            <div className="w-full pt-4 border-t border-[#E6E1EC]">
              <p className="type-tech-label font-mono text-[10px] uppercase tracking-[0.1em] text-[#575163] mb-3 flex items-center gap-1.5 m-0">
                <ShieldCheck size={13} className="text-[#5F4A8B]" />
                Enterprise Parser Readiness
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {parserItems.map((sw) => (
                  <div
                    key={sw.name}
                    className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-center"
                  >
                    <p className="type-tech-label font-mono text-[10px] text-[#7E778B] uppercase tracking-wide m-0">
                      {sw.name}
                    </p>
                    <p
                      data-numeric="true"
                      className="type-dashboard-number font-sans text-sm font-semibold tabular-nums mt-0.5 m-0"
                      style={{
                        color:
                          sw.val >= 80
                            ? HIREVIX_VIZ_PALETTE.primary
                            : HIREVIX_VIZ_PALETTE.ink,
                      }}
                    >
                      {sw.val}%
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center gap-2 pb-1">
            <Target size={14} className="text-[#5F4A8B]" />
            <span className="type-tech-label font-mono text-[11px] uppercase tracking-[0.1em] text-[#575163]">
              Deterministic Rubric Breakdown
            </span>
          </div>

          <div className="space-y-2.5">
            {subItems.map((item) => {
              const Icon = item.icon || CheckCircle2;
              return (
                <div
                  key={item.key}
                  className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E5EEEC] hover:border-[#E6E1EC] transition-colors space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-1.5 rounded-lg bg-[#ECF4F1] text-[#5F4A8B] shrink-0">
                        <Icon size={14} />
                      </div>
                      <div className="min-w-0">
                        <span className="font-sans text-xs sm:text-[13px] font-medium text-[#28252D]">
                          {item.label}
                        </span>
                        {item.weight && (
                          <span className="type-tech-label ml-2 font-mono text-[10px] text-[#7E778B]">
                            Weight {item.weight}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <ProgressIndicator
                    value={item.score}
                    max={100}
                    size="sm"
                    valueSuffix="/100"
                    helperText={item.description}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </VisualizationCard>
  );
}

export default AtsScoreMeter;

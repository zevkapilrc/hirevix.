"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { StarBorder } from "@/src/components/ui/StarBorder";
import { Button, Card, Tag, Badge, SectionHeader } from "@/src/components/ui";

export interface ToolStep {
  title: string;
  description: string;
}

export interface RelatedTool {
  title: string;
  description: string;
  href: string;
  tag: string;
}

interface ToolTemplateProps {
  moduleAccent: string; // e.g. "#5F4A8B"
  moduleTag: string; // e.g. "Career Intelligence"
  title: string;
  promise: string;
  inputTitle: string;
  inputDescription?: string;
  inputContent: ReactNode;
  resultTitle: string;
  resultDescription?: string;
  resultContent: ReactNode;
  howItWorks: [ToolStep, ToolStep, ToolStep];
  relatedTools: RelatedTool[];
  ctaHeadline?: string;
  ctaSubcopy?: string;
  ctaButtonText?: string;
  ctaHref?: string;
}

export function ToolTemplate({
  moduleAccent,
  moduleTag,
  title,
  promise,
  inputTitle,
  inputDescription,
  inputContent,
  resultTitle,
  resultDescription,
  resultContent,
  howItWorks,
  relatedTools,
  ctaHeadline = "Ready to connect your complete career stack?",
  ctaSubcopy = "Experience evidence-backed ATS audits, career radar mapping, and interview simulations in one unified workspace.",
  ctaButtonText = "Start Free with Hirevix.",
  ctaHref = "/signup",
}: ToolTemplateProps) {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col font-sans selection:bg-[#FFFFFF] selection:text-[#5F4A8B]">
      <MarketingNavbar />

      <main className="flex-1">
        {/* ── 01. HERO (Title, 1-line promise) ── */}
        <section className="relative isolate overflow-hidden border-b border-[#E6E1EC] bg-[#F7F5F2] pt-16 pb-12 sm:pt-20 sm:pb-16 px-4 sm:px-6 lg:px-8 xl:px-12 w-full">
          <HomeHeroBackdrop mode="mesh" />
          <div className="relative z-10 w-full max-w-[1720px] mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF]/90 border border-[#E6E1EC] text-[#28252D] text-xs font-mono font-medium mb-4">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: moduleAccent }}
              />
              <span>{moduleTag}</span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#28252D] tracking-tight leading-[1.15] max-w-3xl mx-auto mb-4">
              {title}
            </h1>

            <p className="text-lg sm:text-xl text-[#575163] max-w-2xl mx-auto leading-relaxed font-sans">
              {promise}
            </p>
          </div>
        </section>

        {/* ── 02. INTERACTIVE SPLIT: Input Panel (Left) / Result Panel (Right) ── */}
        <section className="py-6 pb-20 px-4 sm:px-6 lg:px-8 xl:px-12 w-full max-w-[1720px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Panel (Left: 5 cols) */}
            <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E6E1EC] rounded-[16px] p-6 sm:p-8 shadow-sm">
              <div className="mb-6">
                <h2 className="font-display font-bold text-xl text-[#28252D] mb-1">
                  {inputTitle}
                </h2>
                {inputDescription && (
                  <p className="text-xs text-[#7E778B] leading-relaxed">
                    {inputDescription}
                  </p>
                )}
              </div>
              <div className="space-y-4">{inputContent}</div>
            </div>

            {/* Result Panel (Right: 7 cols) */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E6E1EC] rounded-[16px] p-6 sm:p-8 shadow-sm sticky top-24">
              <div className="flex items-center justify-between pb-4 border-b border-[#E6E1EC] mb-6">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#28252D]">
                    {resultTitle}
                  </h3>
                  {resultDescription && (
                    <p className="text-xs text-[#7E778B]">{resultDescription}</p>
                  )}
                </div>
                <Badge variant="neutral" size="sm">
                  Live Analysis
                </Badge>
              </div>
              <div>{resultContent}</div>
            </div>
          </div>
        </section>

        {/* ── 03. HOW IT WORKS (3 Steps) ── */}
        <section className="py-20 bg-[#FFFFFF] border-y border-[#E6E1EC]">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
            <SectionHeader
              eyebrow="The Methodology"
              title="How this engine operates"
              description="Built on deterministic scoring, real labor market ontologies, and evidence citation."
              align="center"
              className="mb-12"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {howItWorks.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-[#FFFFFF] border border-[#E6E1EC] rounded-[16px] p-6 shadow-xs relative flex flex-col justify-between"
                >
                  <div>
                    <div className="w-8 h-8 rounded-full bg-[#5F4A8B] text-white flex items-center justify-center font-mono font-bold text-sm mb-4">
                      0{idx + 1}
                    </div>
                    <h4 className="font-display font-bold text-lg text-[#28252D] mb-2">
                      {step.title}
                    </h4>
                    <p className="text-sm text-[#575163] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 04. RELATED TOOLS ── */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 xl:px-12 w-full max-w-[1720px] mx-auto">
          <SectionHeader
            eyebrow="Connected Suite"
            title="Explore companion career tools"
            description="Every tool feeds your unified Hirevix. profile for holistic growth."
            className="mb-10"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTools.map((tool, idx) => (
              <Link
                key={idx}
                href={tool.href}
                className="group block p-6 rounded-[16px] bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] hover:shadow-md transition-all no-underline"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono font-medium text-[#7E778B] uppercase tracking-wider">
                    {tool.tag}
                  </span>
                  <ChevronRight
                    size={16}
                    className="text-[#7E778B] group-hover:text-[#5F4A8B] group-hover:translate-x-1 transition-all"
                  />
                </div>
                <h4 className="font-display font-bold text-base text-[#28252D] group-hover:text-[#5F4A8B] transition-colors mb-1.5">
                  {tool.title}
                </h4>
                <p className="text-xs text-[#575163] leading-relaxed">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── 05. FINAL CTA BAND (#28252D Dark Wine) ── */}
        <section className="py-16 bg-[#28252D] text-white">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 text-center space-y-6">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              {ctaHeadline}
            </h2>
            <p className="text-base text-[#E6E1EC] max-w-2xl mx-auto leading-relaxed">
              {ctaSubcopy}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <StarBorder
                as={Link}
                href={ctaHref}
                data-typography-role="button"
                theme="dark"
                backgroundColor="#5F4A8B"
                textColor="#FFFFFF"
                borderColor="rgba(255, 255, 255, 0.25)"
                color="#A7F3D0"
                trailColor="#E6C280"
                radius={10}
                thickness={1.25}
                glow={0.6}
                duration={4.2}
                className="type-button h-11 px-6 rounded-[10px] hover:bg-[#49376F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 no-underline"
              >
                <span>{ctaButtonText}</span>
                <ArrowRight size={16} />
              </StarBorder>
              <Link href="/resume/analyze" className="no-underline">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-[#E6E1EC] text-white hover:bg-[#49376F]"
                >
                  Audit my resume first
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <GlobalFooter />
    </div>
  );
}
export default ToolTemplate;

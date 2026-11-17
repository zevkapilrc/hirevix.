"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";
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
  moduleAccent: string; // e.g. "#6941F5"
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
  ctaButtonText = "Start Free with Hirevix",
  ctaHref = "/signup",
}: ToolTemplateProps) {
  return (
    <div className="min-h-screen bg-white text-[#172B45] flex flex-col font-sans selection:bg-[#FAF8FF] selection:text-[#6941F5]">
      <MarketingNavbar />

      <main className="flex-1">
        {/* ── 01. HERO (Title, 1-line promise) ── */}
        <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 px-4 sm:px-6 lg:px-8 xl:px-12 w-full max-w-[1720px] mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F6F9] border border-[#CFD7E2] text-[#17143F] text-xs font-mono font-medium mb-4">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: moduleAccent }}
            />
            <span>{moduleTag}</span>
          </div>

          <h1 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl text-[#172B45] tracking-tight leading-[1.15] max-w-3xl mx-auto mb-4">
            {title}
          </h1>

          <p className="text-lg sm:text-xl text-[#536174] max-w-2xl mx-auto leading-relaxed font-sans">
            {promise}
          </p>
        </section>

        {/* ── 02. INTERACTIVE SPLIT: Input Panel (Left) / Result Panel (Right) ── */}
        <section className="py-6 pb-20 px-4 sm:px-6 lg:px-8 xl:px-12 w-full max-w-[1720px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Panel (Left: 5 cols) */}
            <div className="lg:col-span-5 bg-white border border-[#E5EAF1] rounded-[16px] p-6 sm:p-8 shadow-sm">
              <div className="mb-6">
                <h2 className="font-display font-semibold text-xl text-[#172B45] mb-1">
                  {inputTitle}
                </h2>
                {inputDescription && (
                  <p className="text-xs text-[#6B6585] leading-relaxed">
                    {inputDescription}
                  </p>
                )}
              </div>
              <div className="space-y-4">{inputContent}</div>
            </div>

            {/* Result Panel (Right: 7 cols) */}
            <div className="lg:col-span-7 bg-white border border-[#E5EAF1] rounded-[16px] p-6 sm:p-8 shadow-sm sticky top-24">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5EAF1] mb-6">
                <div>
                  <h3 className="font-display font-semibold text-xl text-[#172B45]">
                    {resultTitle}
                  </h3>
                  {resultDescription && (
                    <p className="text-xs text-[#6B6585]">{resultDescription}</p>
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
        <section className="py-20 bg-[#F4F6F9] border-y border-[#E5EAF1]">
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
                  className="bg-white border border-[#E5EAF1] rounded-[16px] p-6 shadow-xs relative flex flex-col justify-between"
                >
                  <div>
                    <div className="w-8 h-8 rounded-full bg-[#6941F5] text-white flex items-center justify-center font-mono font-bold text-sm mb-4">
                      0{idx + 1}
                    </div>
                    <h4 className="font-display font-semibold text-lg text-[#172B45] mb-2">
                      {step.title}
                    </h4>
                    <p className="text-sm text-[#536174] leading-relaxed">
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
            description="Every tool feeds your unified Hirevix profile for holistic growth."
            className="mb-10"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTools.map((tool, idx) => (
              <Link
                key={idx}
                href={tool.href}
                className="group block p-6 rounded-[16px] bg-white border border-[#E5EAF1] hover:border-[#3D66A8] hover:shadow-md transition-all no-underline"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono font-medium text-[#6B6585] uppercase tracking-wider">
                    {tool.tag}
                  </span>
                  <ChevronRight
                    size={16}
                    className="text-[#6B6585] group-hover:text-[#6941F5] group-hover:translate-x-1 transition-all"
                  />
                </div>
                <h4 className="font-display font-semibold text-base text-[#172B45] group-hover:text-[#6941F5] transition-colors mb-1.5">
                  {tool.title}
                </h4>
                <p className="text-xs text-[#536174] leading-relaxed">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── 05. FINAL CTA BAND (#0B1D33 Dark Wine) ── */}
        <section className="py-16 bg-[#0B1D33] text-white">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 text-center space-y-6">
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-white tracking-tight">
              {ctaHeadline}
            </h2>
            <p className="text-base text-[#CFD7E2] max-w-2xl mx-auto leading-relaxed">
              {ctaSubcopy}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={ctaHref} className="no-underline">
                <Button
                  variant="ghost"
                  size="lg"
                  className="bg-white text-[#17143F] hover:bg-[#F4F6F9] font-semibold"
                >
                  {ctaButtonText}
                  <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/resume/analyze" className="no-underline">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-[#CFD7E2] text-white hover:bg-[#1B1535]"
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

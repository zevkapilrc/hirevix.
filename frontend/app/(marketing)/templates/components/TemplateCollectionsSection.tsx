"use client";

import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { TemplateCollection, TemplateMarketplaceItem } from "./types";
import { HIREVIX_RESUME_TEMPLATES } from "./templateMarketplaceData";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { usePersonalizedResumeData, getSampleCandidateForTemplate } from "@/src/modules/templates/utils/usePersonalizedResumeData";

interface TemplateCollectionsSectionProps {
  collections: TemplateCollection[];
  onSelectCollection: (collectionId: string) => void;
}

export const TemplateCollectionsSection: React.FC<TemplateCollectionsSectionProps> = ({
  collections = [],
  onSelectCollection,
}) => {
  const { isPersonalized, resumeData: userResumeData } = usePersonalizedResumeData();
  return (
    <section className="w-full py-12 sm:py-16 bg-[#FFFFFF] border-b border-[#E6E1EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#5F4A8B]" />
            <span className="text-[12px] font-bold tracking-wider uppercase text-[#28252D]">
              Curated Series
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
            Find the right style for your career
          </h2>
          <p className="text-sm sm:text-base text-[#7E778B] mt-1">
            Choose a tailored layout designed specifically for your industry standards, experience level, and hiring expectations.
          </p>
        </div>

        {/* Collections Grid (6 Collections in 3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((col) => {
            // Find preview templates belonging to this collection
            const previewTemplates = col.templateIds
              .map((id) => HIREVIX_RESUME_TEMPLATES.find((t) => t.id === id))
              .filter(Boolean) as TemplateMarketplaceItem[];

            return (
              <div
                key={col.id}
                onClick={() => onSelectCollection(col.id)}
                className="group relative flex flex-col justify-between rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] p-5 sm:p-6 transition-all duration-300 hover:border-[#5F4A8B]/40 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                {/* Top Info */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-[#28252D] bg-navy-50 px-2.5 py-0.5 rounded-full border border-[#E6E1EC]">
                      {col.number}
                    </span>
                    <span className="text-[11px] font-medium text-[#7E778B]">
                      {col.templateIds.length} Templates
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-navy-900 group-hover:text-[#5F4A8B] transition-colors flex items-center justify-between">
                    <span>{col.title}</span>
                    <ArrowUpRight
                      size={18}
                      className="text-[#7E778B] group-hover:text-[#5F4A8B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </h3>

                  <p className="text-xs text-[#7E778B] mt-1.5 leading-relaxed min-h-[36px]">
                    {col.description}
                  </p>
                </div>

                {/* Miniature Realistic Resume Preview Collage */}
                <div className="relative mt-5 pt-2 pb-1 h-[140px] w-full flex items-center justify-center overflow-hidden rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] group-hover:bg-navy-50 transition-colors">
                  <div className="relative w-full h-full flex items-center justify-center">
                    {previewTemplates.slice(0, 3).map((tpl, i) => {
                      // Layering positions for 3 resumes
                      const transforms = [
                        "translate-x-[-42px] translate-y-[8px] rotate-[-5deg] z-10 scale-[0.92] opacity-80",
                        "translate-x-[42px] translate-y-[8px] rotate-[5deg] z-10 scale-[0.92] opacity-80",
                        "translate-x-0 translate-y-0 rotate-0 z-20 scale-[1] shadow-[0_4px_12px_rgba(0,0,0,0.12)]",
                      ];

                      return (
                        <div
                          key={tpl.id}
                          className={`absolute w-[110px] aspect-[1/1.414] bg-[#FFFFFF] rounded-[3px] border border-[#E6E1EC] overflow-hidden transition-all duration-300 group-hover:scale-[1.03] ${transforms[i] || ""}`}
                        >
                          {/* Miniature Real Rendered Template preview */}
                          <div className="w-[794px] h-[1123px] origin-top-left scale-[0.138] pointer-events-none select-none bg-[#FFFFFF]">
                            <ResumeTemplateRenderer
                              templateId={tpl.id}
                              data={isPersonalized ? userResumeData : getSampleCandidateForTemplate(tpl.id)}
                              scale={1}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="mt-4 pt-3 border-t border-[#E6E1EC] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#28252D] group-hover:underline">
                    Explore collection
                  </span>
                  <span className="text-[11px] text-[#7E778B]">
                    ATS Optimized
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

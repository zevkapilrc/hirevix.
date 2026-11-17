"use client";

import React, { useMemo } from "react";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { SAMPLE_PERSONA_RESUME } from "@/src/data/sampleResumeData";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";

export function RenderWrapper({
  templateId,
  themeId,
}: {
  templateId: string;
  themeId: string;
}) {
  const templateMeta = useMemo(() => {
    return (
      RESUME_TEMPLATES_REGISTRY.find((t) => t.id === templateId) ||
      RESUME_TEMPLATES_REGISTRY[0]
    );
  }, [templateId]);

  return (
    <div
      id="resume-a4-frame"
      className="relative bg-white shadow-2xl rounded-sm overflow-hidden"
      style={{
        width: "794px",
        minHeight: "1123px",
        maxWidth: "100%",
      }}
    >
      {/* Sample Watermark Tag */}
      <div className="absolute top-4 right-4 z-50 bg-[#6941F5] text-white text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded shadow-sm opacity-80 pointer-events-none print:hidden">
        Sample · {templateMeta.name}
      </div>

      {/* Real Template Renderer */}
      <ResumeTemplateRenderer
        data={SAMPLE_PERSONA_RESUME}
        templateId={templateMeta.id}
        themeId={themeId}
        font="Inter"
        spacing="normal"
      />
    </div>
  );
}


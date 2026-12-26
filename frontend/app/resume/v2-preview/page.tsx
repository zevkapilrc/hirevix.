"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ResumeRenderer } from "@/src/modules/templates/v2/ResumeRenderer";
import { findV2TemplateById } from "@/src/modules/templates/v2/registry";
import { V2_TEST_FIXTURES } from "@/src/modules/templates/v2/fixtures";
import type { V2PaperSize } from "@/src/modules/templates/v2/types";

function V2PreviewInner() {
  const params = useSearchParams();
  const templateId = params.get("template") || "hv-ats-ledger";
  const fixtureKey = (params.get("fixture") || "medium") as keyof typeof V2_TEST_FIXTURES;
  const pageSize = (params.get("size") === "letter" ? "letter" : "a4") as V2PaperSize;

  const config = findV2TemplateById(templateId);
  const data = V2_TEST_FIXTURES[fixtureKey] || V2_TEST_FIXTURES.medium;

  return (
    <div className="min-h-screen bg-[#F3F4F6] print:bg-white flex justify-center items-start py-6 print:py-0">
      <div className="shadow-lg print:shadow-none bg-white">
        <ResumeRenderer data={data} config={config} pageSize={pageSize} />
      </div>
    </div>
  );
}

export default function V2PreviewPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <V2PreviewInner />
    </Suspense>
  );
}

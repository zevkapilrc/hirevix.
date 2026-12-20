"use client";

import React, { Suspense } from "react";
import { DocumentStudioShell } from "@/src/components/workspace/DocumentStudio/DocumentStudioShell";

export default function DocumentStudioPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs font-mono text-[#7E778B]">Loading Document Studio...</div>}>
      <DocumentStudioShell />
    </Suspense>
  );
}

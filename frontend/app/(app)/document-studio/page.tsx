"use client";

import React, { Suspense } from "react";
import { DocumentStudioShell } from "@/src/components/workspace/DocumentStudio/DocumentStudioShell";

export default function DocumentStudioPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs font-mono text-slate-400">Loading Document Studio...</div>}>
      <DocumentStudioShell />
    </Suspense>
  );
}

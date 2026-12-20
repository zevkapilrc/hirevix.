"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { WritingToolsWorkspace, WritingTab } from "@/src/components/tools/WritingToolsWorkspace";

function WritingToolsRouter() {
  const searchParams = useSearchParams();
  const rawTab = searchParams?.get("tab");
  const validTabs: WritingTab[] = ["cover-letter", "star-bullet", "outreach", "bio"];
  const initialTab: WritingTab =
    rawTab && validTabs.includes(rawTab as WritingTab)
      ? (rawTab as WritingTab)
      : "cover-letter";

  return <WritingToolsWorkspace initialTab={initialTab} />;
}

export default function WritingToolsPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col font-sans">
      <MarketingNavbar />
      <div className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center font-mono text-xs text-[#575163]">
              Loading Writing Studio...
            </div>
          }
        >
          <WritingToolsRouter />
        </Suspense>
      </div>
      <HirevixFooter />
    </div>
  );
}

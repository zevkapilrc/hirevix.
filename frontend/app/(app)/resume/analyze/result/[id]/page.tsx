"use client";

import { useParams } from "next/navigation";
import { ResumeAnalysisWorkspace } from "@/src/components/resume/workspace/ResumeAnalysisWorkspace";

export default function ResumeAnalyzeResultPage({
  params,
}: {
  params?: { id?: string };
}) {
  const routeParams = useParams();
  const id = params?.id || (routeParams?.id as string) || "sample";

  return <ResumeAnalysisWorkspace analysisId={id} />;
}

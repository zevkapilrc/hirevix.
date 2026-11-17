"use client";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { PageLoader } from "@/src/components/ui/Loader";

const routeMap: Record<string, string> = {
  "overview": "/features/resume-intelligence",
  "resume-intelligence": "/features/resume-intelligence",
  "resume-ai": "/features/resume-intelligence",
  "career-intelligence": "/features/career-roadmap",
  "career-path": "/features/career-roadmap",
  "career-roadmap": "/features/career-roadmap",
  "interview": "/features/interview-arena",
  "interview-arena": "/features/interview-arena",
  "skill-gap": "/features/skill-gap",
  "skill-dna": "/features/skill-dna",
  "salary-predictor": "/features/job-center",
  "job-match": "/features/job-center",
  "job-center": "/features/job-center",
  "learning-hub": "/features/learning-path",
  "learning-roadmap": "/features/learning-path",
  "learning-path": "/features/learning-path",
  "analytics": "/features/career-analytics",
  "career-analytics": "/features/career-analytics",
  "reports": "/features/reports",
  "ai-copilot": "/features/resume-intelligence",
  "settings": "/settings",
};

export default function DynamicFeatureRedirect() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  useEffect(() => {
    const dest = routeMap[slug] || "/features/resume-intelligence";
    router.replace(dest);
  }, [slug, router]);

  return <PageLoader />;
}

"use client";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { PageLoader } from "@/src/components/ui/Loader";

const routeMap: Record<string, string> = {
  "resume-ai": "/features/resume-intelligence",
  "career-path": "/features/career-roadmap",
  "interview": "/features/interview-arena",
  "skill-gap": "/features/skill-gap",
  "skill-dna": "/features/skill-dna",
  "salary-predictor": "/features/job-center",
  "job-match": "/features/job-center",
  "learning-roadmap": "/features/learning-path",
  "analytics": "/features/career-analytics"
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

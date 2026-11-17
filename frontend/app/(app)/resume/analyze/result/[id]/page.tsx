"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function ResumeAnalyzeResultPage({
  params,
}: {
  params?: { id?: string };
}) {
  const router = useRouter();
  const routeParams = useParams();
  const id = params?.id || (routeParams?.id as string) || "sample";

  useEffect(() => {
    router.replace(`/resume/report/${id}`);
  }, [id, router]);

  return null;
}

"use client";

import React, { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function ResumeCustomizeRedirectInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const template = searchParams.get("template");
    if (template) {
      router.replace(`/resume/builder?template=${encodeURIComponent(template)}`);
    } else {
      router.replace("/resume/builder");
    }
  }, [router, searchParams]);

  return null;
}

export default function ResumeCustomizeRedirectPage() {
  return (
    <React.Suspense fallback={null}>
      <ResumeCustomizeRedirectInner />
    </React.Suspense>
  );
}

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function MockInterviewRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/interview/questions");
  }, [router]);

  return (
    <div className="min-h-[60vh] bg-[#FAF8F5] flex items-center justify-center font-mono text-xs text-[#575163]">
      Redirecting to Interview Question Bank...
    </div>
  );
}

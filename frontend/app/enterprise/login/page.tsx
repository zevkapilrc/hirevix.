"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function EnterpriseLoginPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/login?portal=enterprise");
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF8FF]">
      <div className="rounded-2xl border border-[#E9E2FF] bg-white px-6 py-4 text-xs font-semibold text-[#5427D9] shadow-sm">
        Opening Enterprise workspace sign-in...
      </div>
    </div>
  );
}

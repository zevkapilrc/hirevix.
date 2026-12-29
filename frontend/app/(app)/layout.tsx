"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useFirebaseAuth, REDIRECT_KEY } from "@/src/context/FirebaseAuthContext";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";

function isPublicAppPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return (
    pathname.startsWith("/resume/analyze") ||
    pathname.startsWith("/resume/report") ||
    pathname.startsWith("/resume/create") ||
    pathname.startsWith("/resume/builder") ||
    pathname.startsWith("/resume/templates")
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useFirebaseAuth();

  const isProdProtected =
    process.env.NODE_ENV === "production" && !isPublicAppPath(pathname);

  useEffect(() => {
    // Only redirect in production when unauthenticated (whitelisting /resume/analyze and /resume/create)
    if (!loading && !user && isProdProtected) {
      if (pathname) {
        sessionStorage.setItem(REDIRECT_KEY, pathname);
      }
      router.replace("/login");
    }
  }, [loading, user, pathname, router, isProdProtected]);

  // Prevent unauthenticated child trees from mounting and firing API fetches before redirect completes
  if (isProdProtected && (loading || !user)) {
    return (
      <div className="min-h-screen bg-[#F7F5F2] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#E6E1EC] border-t-[#5F4A8B] animate-spin mb-3" />
        <p className="text-xs font-medium text-[#575163] m-0">Verifying workspace session...</p>
      </div>
    );
  }

  const normalizedPath = pathname || "/";
  const routeHasOwnFooter =
    normalizedPath === "/resume" ||
    normalizedPath.startsWith("/resume/builder") ||
    normalizedPath.startsWith("/resume/analyze") ||
    normalizedPath.startsWith("/resume/tailor") ||
    normalizedPath.startsWith("/resume/report") ||
    normalizedPath.startsWith("/resume/templates") ||
    normalizedPath.startsWith("/job-match");

  return (
    <>
      {children}
      {!routeHasOwnFooter && <HirevixFooter />}
    </>
  );
}

"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { RefreshCw } from "lucide-react";

interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function AuthGuard({ children, fallback }: AuthGuardProps) {
  const { user, loading } = useFirebaseAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("hv_auth_redirect", pathname);
        router.replace(`/signin?redirect=${encodeURIComponent(pathname)}`);
      }
    }
  }, [user, loading, router, pathname]);

  if (loading) {
    return (
      fallback || (
        <div className="min-h-[400px] w-full flex flex-col items-center justify-center gap-3 bg-[#FFFFFF] text-[#575163]">
          <RefreshCw size={22} className="animate-spin text-[#5F4A8B]" />
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#28252D]">
            Verifying Session...
          </span>
        </div>
      )
    );
  }

  if (!user) {
    return null;
  }

  return <>{children}</>;
}

"use client";
import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { REDIRECT_KEY } from "@/src/context/FirebaseAuthContext";
import { PageLoader } from "@/src/components/ui/Loader";

import { WorkspaceShell } from "@/src/components/workspace/WorkspaceShell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useFirebaseAuth();

  useEffect(() => {
    if (!loading && !user) {
      sessionStorage.setItem(REDIRECT_KEY, pathname);
      router.push("/login");
    }
  }, [loading, user, pathname, router]);

  if (loading) return <PageLoader />;
  if (!user) return <PageLoader />;

  return <WorkspaceShell>{children}</WorkspaceShell>;
}

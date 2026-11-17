"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { REDIRECT_KEY } from "@/src/context/FirebaseAuthContext";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useFirebaseAuth();

  useEffect(() => {
    // Only redirect in production if unauthenticated (whitelisting public tools like /resume/analyze and /resume/create)
    if (!loading && !user && process.env.NODE_ENV === "production") {
      if (pathname && !pathname.startsWith("/resume/analyze") && !pathname.startsWith("/resume/create")) {
        sessionStorage.setItem(REDIRECT_KEY, pathname);
        router.push("/login");
      }
    }
  }, [loading, user, pathname, router]);

  return <>{children}</>;
}

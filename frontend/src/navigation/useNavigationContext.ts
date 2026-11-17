"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useAuthStore } from "@/src/store/useAuthStore";
import { NavigationMode, ProductArea, SecondaryContextNav } from "./types";
import { CONTEXT_NAV_CONFIGS } from "./navigationConfig";

const PUBLIC_MARKETING_ROUTES = [
  "/",
  "/pricing",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/features",
  "/resources",
  "/login",
  "/signup",
  "/forgot-password",
];

export function useNavigationContext() {
  const pathname = usePathname() || "/";
  const authCtx = useFirebaseAuth();
  const authStoreUser = useAuthStore((s) => s.user);
  const user = authCtx?.user || authStoreUser;
  const isAuthenticated = Boolean(user);
  const userRole = (authStoreUser?.role || "user").toLowerCase();

  // 1. Determine Navigation Mode
  const mode: NavigationMode = useMemo(() => {
    if (pathname.startsWith("/admin")) {
      return "admin";
    }

    if (
      pathname.startsWith("/enterprise") ||
      pathname.startsWith("/institution") ||
      pathname.startsWith("/organizations") ||
      userRole === "organization"
    ) {
      return "organization";
    }

    // Public marketing exact matches or sub-routes
    const isPublicRoute =
      pathname === "/" ||
      pathname === "/pricing" ||
      pathname.startsWith("/about") ||
      pathname.startsWith("/contact") ||
      pathname.startsWith("/privacy") ||
      pathname.startsWith("/terms") ||
      pathname.startsWith("/features") ||
      pathname.startsWith("/resources");

    // If user is explicitly visiting public marketing pages without product context
    if (isPublicRoute && (!isAuthenticated || pathname === "/")) {
      return "marketing";
    }

    // Product routes
    const isProductRoute =
      pathname.startsWith("/resume") ||
      pathname.startsWith("/career") ||
      pathname.startsWith("/learning") ||
      pathname.startsWith("/jobs") ||
      pathname.startsWith("/interview") ||
      pathname.startsWith("/dashboard") ||
      pathname.startsWith("/profile") ||
      pathname.startsWith("/settings") ||
      pathname.startsWith("/tools") ||
      pathname.startsWith("/cover-letter") ||
      pathname.startsWith("/application-tracker") ||
      pathname.startsWith("/skill-") ||
      pathname.startsWith("/portfolio") ||
      pathname.startsWith("/ats-lab") ||
      pathname.startsWith("/document-studio") ||
      pathname.startsWith("/saved-jobs") ||
      pathname.startsWith("/home");

    if (isProductRoute) {
      return "product";
    }

    // Authenticated fallback to product, unauthenticated fallback to marketing
    return isAuthenticated ? "product" : "marketing";
  }, [pathname, isAuthenticated, userRole]);

  // 2. Determine Active Product Area
  const activeProductArea: ProductArea = useMemo(() => {
    if (pathname.startsWith("/resume")) return "resume";
    if (pathname.startsWith("/career") || pathname.startsWith("/skill-dna") || pathname.startsWith("/skill-gap")) return "career";
    if (pathname.startsWith("/learning")) return "learning";
    if (pathname.startsWith("/jobs") || pathname.startsWith("/job-") || pathname.startsWith("/saved-jobs") || pathname.startsWith("/application-tracker")) return "jobs";
    if (pathname.startsWith("/interview")) return "interview";
    if (pathname.startsWith("/tools") || pathname.startsWith("/cover-letter") || pathname.startsWith("/document-studio") || pathname.startsWith("/ats-lab")) return "tools";
    if (pathname.startsWith("/dashboard") || pathname.startsWith("/home")) return "dashboard";
    if (pathname.startsWith("/profile")) return "profile";
    if (pathname.startsWith("/settings")) return "settings";
    return "none";
  }, [pathname]);

  // 3. Determine Secondary Contextual Navigation
  const contextNav: SecondaryContextNav | null = useMemo(() => {
    // Only show secondary context nav in product mode
    if (mode !== "product") return null;

    if (pathname.includes("/jobs/") && pathname !== "/jobs") {
      return CONTEXT_NAV_CONFIGS["job-detail"];
    }

    if (pathname.startsWith("/resume-ai") || pathname.startsWith("/resume")) {
      return CONTEXT_NAV_CONFIGS.resume;
    }

    if (pathname.startsWith("/career")) {
      return CONTEXT_NAV_CONFIGS.career;
    }

    if (pathname.startsWith("/learning")) {
      return CONTEXT_NAV_CONFIGS.learning;
    }

    if (pathname.startsWith("/jobs")) {
      return CONTEXT_NAV_CONFIGS.jobs;
    }

    if (pathname.startsWith("/interview")) {
      return CONTEXT_NAV_CONFIGS.interview;
    }

    return null;
  }, [mode, pathname]);

  return {
    mode,
    activeProductArea,
    contextNav,
    pathname,
    isAuthenticated,
    user,
    userRole,
  };
}

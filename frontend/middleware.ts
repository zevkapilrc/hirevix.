import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const NOINDEX_ROUTE_PREFIXES = [
  "/admin", "/login", "/signin", "/signup", "/register", "/verify",
  "/forgot-password", "/reset-password", "/onboarding", "/career-onboarding",
  "/user/login", "/home", "/dashboard", "/applications",
  "/resume/builder", "/resume/create", "/resume/customize", "/resume/upload",
  "/resume/analyze", "/resume/analyzer", "/resume/report", "/resume/my-resumes",
  "/resume/tailor", "/resume/tailoring",
  "/career", "/career-intelligence",
  "/career-dna", "/career-radar", "/career-path", "/career-insights",
  "/jobs", "/job-center", "/job-match", "/job-matches", "/job-tailoring",
  "/interview", "/interview-prep", "/learning", "/learning-hub",
  "/learning-roadmap", "/skill-gap", "/skill-dna", "/salary",
  "/salary-predictor", "/ai-coach", "/helix", "/ats-lab", "/analytics",
  "/application-tracker", "/billing", "/chat", "/cover-letter",
  "/document-studio", "/linkedin", "/notifications", "/portfolio",
  "/preferences", "/profile", "/recommendations", "/recruiter",
  "/saved-jobs", "/settings", "/subscription", "/usage", "/templates/studio",
  "/design-system", "/design", "/maintenance", "/offline", "/render-template",
  "/cts-landing", "/supabase-test", "/test-navigation-1", "/typography-specimen",
  "/passport",
];

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isPrivate = NOINDEX_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix + "/")
  );

  if (!isPrivate) return NextResponse.next();

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

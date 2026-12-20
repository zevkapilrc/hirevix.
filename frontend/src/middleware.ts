import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Hirevix. Production Edge Route Authorization Middleware (BLK-03)
 *
 * Enforces server-side boundary checks at the edge before route compilation or rendering.
 * Protects administrative consoles and candidate workspaces while preserving public marketing,
 * guest evaluation tools, and API route handlers.
 */

// Routes that strictly require an active Administrator session (hv_admin_jwt)
const ADMIN_ROUTE_PREFIX = "/admin";
const ADMIN_LOGIN_ROUTE = "/admin/login";

// Protected Candidate Workspace routes requiring authentication (hirevix_session)
const PROTECTED_CANDIDATE_PREFIXES = [
  "/dashboard",
  "/profile",
  "/settings",
  "/billing",
  "/portfolio",
  "/applications",
  "/saved-jobs",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── 1. Pass through static assets, images, favicons, and next internals ──
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  const adminToken = request.cookies.get("hv_admin_jwt")?.value;
  const userSession =
    request.cookies.get("hirevix_session")?.value ||
    request.cookies.get("hv_user_token")?.value ||
    request.cookies.get("session")?.value;

  // ── 2. Admin Route Protection (BLK-03 / SEC-03) ──
  if (pathname.startsWith(ADMIN_ROUTE_PREFIX)) {
    // Admin login is publicly reachable
    if (pathname === ADMIN_LOGIN_ROUTE) {
      return NextResponse.next();
    }

    // Require valid admin JWT cookie; otherwise redirect to /admin/login
    if (!adminToken) {
      const loginUrl = new URL(ADMIN_LOGIN_ROUTE, request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  // ── 3. Candidate Private Workspace Protection (BLK-03) ──
  const isProtectedCandidateRoute = PROTECTED_CANDIDATE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (isProtectedCandidateRoute) {
    // If neither a candidate session nor an admin token is present, redirect to login
    if (!userSession && !adminToken) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // ── 4. Public Marketing, Guest Tools & Legal Pages ──
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, icons)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};

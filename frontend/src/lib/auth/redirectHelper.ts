/**
 * Hirevix Production Post-Login Redirect & Route Resolution Engine
 * 
 * Enforces strict destination validation, prevents open redirects and loops,
 * and routes authenticated candidates to their intended landing page
 * instead of forcing all users to /dashboard.
 */

export interface PostLoginRedirectOptions {
  role?: string | null;
  onboardingCompleted?: boolean;
  hasTargetRoles?: boolean;
  requestedRedirect?: string | null;
  storedRedirect?: string | null;
}

// Routes that should never be used as a post-login redirect destination
const DISALLOWED_REDIRECT_ROUTES = new Set([
  "/login",
  "/signin",
  "/signup",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/auth",
  "/api",
]);

/**
 * Validates whether a requested destination string is safe for redirection.
 * Rejects external URLs, protocol-relative URLs (//), malformed characters,
 * javascript: pseudo-protocols, and authentication pages to prevent loops.
 * 
 * Returns the sanitized relative path with query parameters if valid, or null if invalid.
 */
export function validateRedirectUrl(dest: string | null | undefined): string | null {
  if (!dest || typeof dest !== "string") return null;

  const trimmed = dest.trim();
  if (!trimmed) return null;

  // Must begin with a single slash, but not double slash or backslash
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return null;
  }

  // Reject URL scheme indicators (e.g., http:, https:, javascript:, data:)
  if (/[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    return null;
  }

  // Extract the pathname part before query or hash
  const pathWithoutQuery = trimmed.split("?")[0].split("#")[0].toLowerCase();

  // Prevent redirect loops back to auth pages
  for (const disallowed of DISALLOWED_REDIRECT_ROUTES) {
    if (pathWithoutQuery === disallowed || pathWithoutQuery.startsWith(`${disallowed}/`)) {
      return null;
    }
  }

  // Destination is a safe, relative application path
  return trimmed;
}

/**
 * Resolves the appropriate post-login landing destination for a user.
 * 
 * Rules:
 * 1. If a valid, safe requested redirect exists, return it (e.g., user was trying to access /jobs).
 * 2. If user is an Admin, return /admin.
 * 3. If user is an Enterprise/Institutional account, return /enterprise or /institution.
 * 4. If the candidate has not completed onboarding and has no profile setup, return /career-onboarding.
 * 5. Default authenticated candidate landing page is /resume/analyze (Hirevix's primary workspace).
 */
export function getPostLoginRedirect(options: PostLoginRedirectOptions = {}): string {
  const {
    role,
    onboardingCompleted,
    hasTargetRoles,
    requestedRedirect,
    storedRedirect,
  } = options;

  // Check requested or stored destination first
  const validated = validateRedirectUrl(requestedRedirect) || validateRedirectUrl(storedRedirect);
  if (validated) {
    return validated;
  }

  // Role-based routing
  const normalizedRole = (role || "").toLowerCase();
  if (normalizedRole === "admin") {
    return "/admin";
  }
  if (normalizedRole === "enterprise") {
    return "/enterprise";
  }
  if (normalizedRole === "institution") {
    return "/institution";
  }

  // Check onboarding completion for candidates
  const isOnboardingIncomplete = onboardingCompleted === false && !hasTargetRoles;
  if (isOnboardingIncomplete) {
    return "/career-onboarding";
  }

  // Default landing page for authenticated candidates is the main landing page
  return "/";
}

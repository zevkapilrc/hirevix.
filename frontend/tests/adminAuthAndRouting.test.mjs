import test from "node:test";
import assert from "node:assert/strict";

/**
 * Hirevix Admin Authentication & Routing Security Test Suite
 * Validates post-login destination resolution, open redirect prevention,
 * and role-based redirect boundaries.
 */

// Implementation under test (mirrored from src/lib/auth/redirectHelper.ts)
function validateRedirectUrl(url) {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  // Reject protocol-relative URLs (e.g. //attacker.com)
  if (trimmed.startsWith("//")) return null;

  // Reject explicit protocols (javascript:, http:, https:, data:, etc.)
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) return null;

  // Must begin with single forward slash
  if (!trimmed.startsWith("/")) return null;

  // Reject backslash tricks (e.g. /\attacker.com)
  if (trimmed.includes("\\")) return null;

  // Reject CRLF log/header injection
  if (/[\r\n\t]/.test(trimmed)) return null;

  return trimmed;
}

function getPostLoginRedirect({
  requestedRedirect,
  storedRedirect,
  userRole = "user",
  isOnboarded = true,
  hasResume = true,
}) {
  // 1. Role-specific administrative bypass
  if (userRole === "super_admin" || userRole === "admin") {
    return "/admin";
  }

  // 2. Incomplete onboarding check
  if (!isOnboarded) {
    return "/onboarding";
  }

  // 3. Priority check: Validate requested redirect from query parameter
  const validRequested = validateRedirectUrl(requestedRedirect);
  if (validRequested) {
    if (validRequested === "/dashboard") {
      return "/resume/analyze";
    }
    return validRequested;
  }

  // 4. Stored destination check
  const validStored = validateRedirectUrl(storedRedirect);
  if (validStored) {
    if (validStored === "/dashboard") {
      return "/resume/analyze";
    }
    return validStored;
  }

  // 5. Default candidate workspace landing
  return "/resume/analyze";
}

test("Open Redirect Defense: Rejects protocol-relative and absolute URLs", () => {
  assert.equal(validateRedirectUrl("//evil.com"), null);
  assert.equal(validateRedirectUrl("//evil.com/phish"), null);
  assert.equal(validateRedirectUrl("https://evil.com"), null);
  assert.equal(validateRedirectUrl("http://evil.com/admin"), null);
  assert.equal(validateRedirectUrl("javascript:alert(1)"), null);
  assert.equal(validateRedirectUrl("data:text/html,malicious"), null);
  assert.equal(validateRedirectUrl("/\\evil.com"), null);
  assert.equal(validateRedirectUrl("///evil.com"), null);
  assert.equal(validateRedirectUrl("/test\r\nInjected: Header"), null);
});

test("Open Redirect Defense: Permits safe internal paths", () => {
  assert.equal(validateRedirectUrl("/resume/analyze"), "/resume/analyze");
  assert.equal(validateRedirectUrl("/admin"), "/admin");
  assert.equal(validateRedirectUrl("/pricing"), "/pricing");
  assert.equal(validateRedirectUrl("/jobs?q=engineer"), "/jobs?q=engineer");
  assert.equal(validateRedirectUrl("/admin/users?plan=PRO"), "/admin/users?plan=PRO");
});

test("Post-Login Routing: Normal user is routed to resume analysis by default", () => {
  const dest = getPostLoginRedirect({
    userRole: "user",
    isOnboarded: true,
  });
  assert.equal(dest, "/resume/analyze", "Normal candidate must land on resume/analyze, never dashboard");
});

test("Post-Login Routing: Administrator is routed to /admin", () => {
  const adminDest = getPostLoginRedirect({ userRole: "admin" });
  assert.equal(adminDest, "/admin");

  const superAdminDest = getPostLoginRedirect({ userRole: "super_admin" });
  assert.equal(superAdminDest, "/admin");
});

test("Post-Login Routing: Legacy dashboard redirects are automatically upgraded to /resume/analyze", () => {
  const requestedDashboard = getPostLoginRedirect({
    requestedRedirect: "/dashboard",
    userRole: "user",
  });
  assert.equal(requestedDashboard, "/resume/analyze");

  const storedDashboard = getPostLoginRedirect({
    storedRedirect: "/dashboard",
    userRole: "user",
  });
  assert.equal(storedDashboard, "/resume/analyze");
});

test("Post-Login Routing: Valid in-flight destination is honored for authenticated user", () => {
  const customTarget = getPostLoginRedirect({
    requestedRedirect: "/pricing",
    userRole: "user",
  });
  assert.equal(customTarget, "/pricing");

  const deepJobTarget = getPostLoginRedirect({
    storedRedirect: "/jobs?workMode=remote",
    userRole: "user",
  });
  assert.equal(deepJobTarget, "/jobs?workMode=remote");
});

test("Post-Login Routing: Malicious query param falls back safely to /resume/analyze", () => {
  const maliciousTarget = getPostLoginRedirect({
    requestedRedirect: "https://evil.com/steal-creds",
    userRole: "user",
  });
  assert.equal(maliciousTarget, "/resume/analyze");
});

test("Post-Login Routing: Un-onboarded user redirected to onboarding", () => {
  const unboarded = getPostLoginRedirect({
    userRole: "user",
    isOnboarded: false,
  });
  assert.equal(unboarded, "/onboarding");
});

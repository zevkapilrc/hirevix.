/**
 * HIREVIX Intelligent Progressive Identity & Account Type Detection
 * Determines whether an email belongs to a Normal User, Enterprise/Institutional, or Administrator.
 */

export type AccountType = "USER" | "ADMIN" | "ENTERPRISE";

export interface AccountDetectionResult {
  email: string;
  accountType: AccountType;
  domain: string;
  organizationName?: string;
  organizationId?: string;
  requiresSso: boolean;
  ssoProvider?: "microsoft" | "google" | "saml" | "oidc";
  authMethods: string[];
  redirectTarget: string;
}

const KNOWN_ADMIN_EMAILS = new Set([
  "zevkapilrc@gmail.com",
  "admin@hirevix.com",
  "admin@hirevix.ai",
  "superadmin@hirevix.com",
]);

const GENERIC_EMAIL_PROVIDERS = new Set([
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "icloud.com",
  "proton.me",
  "protonmail.com",
  "aol.com",
  "zoho.com",
  "mail.com",
  "gmx.com",
]);

/**
 * Client-side heuristic fallback for instant response
 */
export function detectAccountClientSide(rawEmail: string): AccountDetectionResult {
  const email = rawEmail.trim().toLowerCase();
  const domain = email.includes("@") ? email.split("@")[1] : "";

  // 1. Check Administrator whitelist / prefix
  if (KNOWN_ADMIN_EMAILS.has(email) || (domain.endsWith("hirevix.com") && email.startsWith("admin"))) {
    return {
      email,
      accountType: "ADMIN",
      domain,
      organizationName: "HIREVIX Global Control Center",
      requiresSso: false,
      authMethods: ["password", "totp"],
      redirectTarget: "/admin",
    };
  }

  // 2. Check Enterprise / University / Corporate domain
  const isGeneric = GENERIC_EMAIL_PROVIDERS.has(domain);
  const isEdu = domain.endsWith(".edu") || domain.endsWith(".ac.in") || domain.endsWith(".edu.in") || domain.endsWith(".org");
  const isWork = Boolean(domain && !isGeneric && domain.includes("."));

  if (isEdu || isWork) {
    const rawOrg = domain.split(".")[0];
    const orgFormatted = rawOrg.charAt(0).toUpperCase() + rawOrg.slice(1);
    const orgName = isEdu ? `${orgFormatted} Institution Workspace` : `${orgFormatted} Enterprise Workspace`;

    return {
      email,
      accountType: "ENTERPRISE",
      domain,
      organizationName: orgName,
      requiresSso: true,
      ssoProvider: domain.includes("microsoft") ? "microsoft" : domain.includes("google") ? "google" : "saml",
      authMethods: ["sso", "microsoft", "google", "password"],
      redirectTarget: isEdu ? "/institution" : "/enterprise",
    };
  }

  // 3. Normal User personal workspace
  return {
    email,
    accountType: "USER",
    domain,
    requiresSso: false,
    authMethods: ["password", "google", "microsoft", "otp"],
    redirectTarget: "/resume/analyze",
  };
}

/**
 * Progressive Account Detection with backend sync and resilient fallback
 */
export async function detectAccountType(rawEmail: string): Promise<AccountDetectionResult> {
  const fallback = detectAccountClientSide(rawEmail);
  const API_BASE = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "/api" : "http://localhost:8000");

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1200);

    const res = await fetch(`${API_BASE}/api/v1/auth/detect`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: rawEmail.trim() }),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      return {
        email: data.email || fallback.email,
        accountType: data.account_type as AccountType,
        domain: data.domain || fallback.domain,
        organizationName: data.organization_name || fallback.organizationName,
        organizationId: data.organization_id,
        requiresSso: Boolean(data.requires_sso),
        ssoProvider: data.sso_provider,
        authMethods: data.auth_methods || fallback.authMethods,
        redirectTarget: data.redirect_target || fallback.redirectTarget,
      };
    }
  } catch (err) {
    // Network or timeout: gracefully proceed with client heuristic
  }

  return fallback;
}

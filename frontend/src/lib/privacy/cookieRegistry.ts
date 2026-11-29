export type CookieCategoryId =
  | "necessary"
  | "functional"
  | "analytics"
  | "performance"
  | "marketing";

export type ConsentStatus =
  | "accepted_all"
  | "rejected_optional"
  | "custom"
  | "withdrawn";

export type ConsentSource =
  | "banner"
  | "preference_center"
  | "settings"
  | "api";

export interface CookieCategoriesMap {
  necessary: true;
  functional: boolean;
  analytics: boolean;
  performance: boolean;
  marketing: boolean;
}

export interface CookieDisclosure {
  name: string;
  provider: string;
  purpose: string;
  duration: string;
}

export interface CookieProviderDisclosure {
  name: string;
  role: string;
}

export interface CookieCategoryDescriptor {
  id: CookieCategoryId;
  name: string;
  required: boolean;
  default_enabled: boolean;
  description: string;
  purpose: string;
  providers: CookieProviderDisclosure[];
  cookies: CookieDisclosure[];
  duration_summary: string;
}

export interface ConsentRecord {
  v: number;
  pv: string;
  cid: string;
  status: ConsentStatus;
  ts: string;
  exp: number;
  cats: CookieCategoriesMap;
}

export interface PrivacyPolicyConfigState {
  policyVersion: string;
  consentVersion: number;
  expirationDays: number;
  categories: CookieCategoryDescriptor[];
}

export const CONSENT_COOKIE_NAME = "hirevix_cookie_consent";
export const CONSENT_STORAGE_KEY = "hirevix_consent_preferences_v1";
export const DEFAULT_POLICY_VERSION = "2026.11.1";
export const DEFAULT_CONSENT_VERSION = 1;
export const DEFAULT_EXPIRATION_DAYS = 180;

export const OPTIONAL_CATEGORY_IDS: Array<Exclude<CookieCategoryId, "necessary">> = [
  "functional",
  "analytics",
  "performance",
  "marketing",
];

export const OPTIONAL_TELEMETRY_COOKIES: Record<
  Exclude<CookieCategoryId, "necessary">,
  string[]
> = {
  functional: ["_hv_func_prefs"],
  analytics: ["_hv_analytics_sid", "_ga", "_gid", "_gat"],
  performance: ["_hv_perf_metrics"],
  marketing: ["_hv_mkt_attr"],
};

export const OPTIONAL_STORAGE_KEYS: Record<
  Exclude<CookieCategoryId, "necessary">,
  string[]
> = {
  functional: ["_hv_func_ui_prefs"],
  analytics: ["_hv_analytics_queue"],
  performance: ["_hv_perf_metrics_buf"],
  marketing: ["_hv_mkt_utm"],
};

export const DEFAULT_COOKIE_CATEGORIES: CookieCategoryDescriptor[] = [
  {
    id: "necessary",
    name: "Strictly Necessary Cookies",
    required: true,
    default_enabled: true,
    description:
      "Essential for platform authentication, Edge route protection, CSRF defense, security verification, payment checkout session integrity, and saving your privacy choice.",
    purpose:
      "Keeps signed-in sessions secure across protected workspaces, authenticates admin boundaries, and stores your anonymised consent record.",
    providers: [
      { name: "Hirevix Platform (First-Party)", role: "Session sync, CSRF defense & consent record" },
      { name: "Firebase Authentication / NextAuth", role: "Authenticated user & OAuth session integrity" },
      { name: "Cashfree Checkout", role: "Essential transactional order verification when initiating billing" },
    ],
    cookies: [
      {
        name: "hirevix_session",
        provider: "Hirevix / Firebase Auth",
        purpose: "Synchronizes authenticated candidate session for Edge middleware route access",
        duration: "24 hours",
      },
      {
        name: "hv_admin_jwt",
        provider: "Hirevix Admin Auth",
        purpose: "Short-lived administrator console session & RBAC route protection",
        duration: "15 minutes",
      },
      {
        name: "hirevix_cookie_consent",
        provider: "Hirevix Privacy Engine",
        purpose: "Stores anonymized consent flags, policy version, and expiration timestamp",
        duration: "180 days",
      },
      {
        name: "next-auth.session-token / next-auth.csrf-token",
        provider: "NextAuth",
        purpose: "CSRF defense & Google OAuth callback integrity when NextAuth flow is active",
        duration: "Session / 30 days",
      },
    ],
    duration_summary: "Session to 180 days",
  },
  {
    id: "functional",
    name: "Functional Cookies",
    required: false,
    default_enabled: false,
    description:
      "Remembers optional interface convenience settings such as template filter presets, workspace layout preferences, and non-essential UI prompt choices across visits.",
    purpose:
      "Personalizes interface convenience preferences without affecting core authentication, resume parsing, or payments.",
    providers: [
      { name: "Hirevix UI Preferences (First-Party)", role: "Optional layout, filter & prompt state" },
    ],
    cookies: [
      {
        name: "_hv_func_prefs",
        provider: "Hirevix UI Preferences",
        purpose: "Conditional: persists non-sensitive UI filter & layout preferences only after consent",
        duration: "90 days",
      },
    ],
    duration_summary: "90 days (disabled until consent)",
  },
  {
    id: "analytics",
    name: "Analytics Cookies",
    required: false,
    default_enabled: false,
    description:
      "Helps us understand aggregate traffic, measure feature adoption across modules, and improve navigation flows. Strictly blocked until explicit consent.",
    purpose:
      "Enables pseudonymous feature usage measurement without collecting resume contents, passwords, or PII.",
    providers: [
      { name: "Hirevix Telemetry (First-Party)", role: "Consent-gated product usage events" },
      { name: "Google Analytics 4 (Env-Gated Optional)", role: "Loads only if measurement ID is configured & consented" },
    ],
    cookies: [
      {
        name: "_hv_analytics_sid",
        provider: "Hirevix Telemetry",
        purpose: "Conditional: pseudonymous browser session token for aggregate usage telemetry",
        duration: "30 days",
      },
      {
        name: "_ga / _ga_*",
        provider: "Google Analytics 4 (Optional)",
        purpose: "Conditional: created only when GA4 ID is configured in production AND Analytics is enabled",
        duration: "Up to 2 years (when active)",
      },
    ],
    duration_summary: "30 days to 2 years (blocked before consent)",
  },
  {
    id: "performance",
    name: "Performance Cookies",
    required: false,
    default_enabled: false,
    description:
      "Measures optional client-side Web Vitals, route transition timings, and UI diagnostics to identify bottlenecks. Server request IDs & security rate-limiting operate independently server-side.",
    purpose:
      "Supports frontend latency diagnostics and non-essential performance optimization across devices.",
    providers: [
      { name: "Hirevix Performance Diagnostics (First-Party)", role: "Consent-gated Web Vitals & route timing telemetry" },
    ],
    cookies: [
      {
        name: "_hv_perf_metrics",
        provider: "Hirevix Performance Diagnostics",
        purpose: "Conditional: stores short-lived Web Vitals sampling state after Performance consent",
        duration: "7 days",
      },
    ],
    duration_summary: "7 days (blocked before consent)",
  },
  {
    id: "marketing",
    name: "Marketing Cookies",
    required: false,
    default_enabled: false,
    description:
      "Supports optional campaign attribution and promotional performance measurement. Disabled by default; Hirevix runs zero third-party ad retargeting pixels without explicit opt-in.",
    purpose:
      "Attributes referral sources and evaluates outreach campaigns only when authorized.",
    providers: [
      { name: "Hirevix Campaign Attribution (First-Party)", role: "Optional UTM referral measurement" },
    ],
    cookies: [
      {
        name: "_hv_mkt_attr",
        provider: "Hirevix Campaign Attribution",
        purpose: "Conditional: records non-PII campaign UTM source only when Marketing is enabled",
        duration: "30 days",
      },
    ],
    duration_summary: "30 days (disabled by default)",
  },
];

import {
  CONSENT_COOKIE_NAME,
  CONSENT_STORAGE_KEY,
  CookieCategoriesMap,
  CookieCategoryId,
  ConsentRecord,
  ConsentStatus,
  DEFAULT_CONSENT_VERSION,
  DEFAULT_EXPIRATION_DAYS,
  DEFAULT_POLICY_VERSION,
  OPTIONAL_CATEGORY_IDS,
  OPTIONAL_STORAGE_KEYS,
  OPTIONAL_TELEMETRY_COOKIES,
} from "./cookieRegistry";

export type RenewalReason = "missing" | "expired" | "corrupted" | "policy_changed" | null;

export const REJECTED_CATEGORIES: CookieCategoriesMap = {
  necessary: true,
  functional: false,
  analytics: false,
  performance: false,
  marketing: false,
};

export const ACCEPTED_ALL_CATEGORIES: CookieCategoriesMap = {
  necessary: true,
  functional: true,
  analytics: true,
  performance: true,
  marketing: true,
};

export function normalizeCategories(
  partial: Partial<Record<CookieCategoryId, boolean>> | undefined | null
): CookieCategoriesMap {
  return {
    necessary: true,
    functional: Boolean(partial?.functional),
    analytics: Boolean(partial?.analytics),
    performance: Boolean(partial?.performance),
    marketing: Boolean(partial?.marketing),
  };
}

export function deriveConsentStatus(cats: CookieCategoriesMap): ConsentStatus {
  const allOptionalOn = OPTIONAL_CATEGORY_IDS.every((id) => cats[id] === true);
  if (allOptionalOn) return "accepted_all";
  const allOptionalOff = OPTIONAL_CATEGORY_IDS.every((id) => cats[id] === false);
  if (allOptionalOff) return "rejected_optional";
  return "custom";
}

export function isValidConsentRecord(
  candidate: unknown,
  nowMs: number = Date.now()
): candidate is ConsentRecord {
  if (!candidate || typeof candidate !== "object") return false;
  const rec = candidate as Record<string, unknown>;

  if (typeof rec.v !== "number" || !Number.isFinite(rec.v) || rec.v < 1) return false;
  if (typeof rec.pv !== "string" || !rec.pv.trim()) return false;
  if (typeof rec.cid !== "string" || !rec.cid.trim()) return false;
  if (typeof rec.ts !== "string" || Number.isNaN(Date.parse(rec.ts))) return false;
  if (typeof rec.exp !== "number" || !Number.isFinite(rec.exp)) return false;

  // Reject expired records strictly
  if (rec.exp <= nowMs) return false;

  const validStatuses = new Set(["accepted_all", "rejected_optional", "custom", "withdrawn"]);
  if (typeof rec.status !== "string" || !validStatuses.has(rec.status)) return false;

  if (!rec.cats || typeof rec.cats !== "object") return false;
  const cats = rec.cats as Record<string, unknown>;
  if (cats.necessary !== true) return false;

  for (const key of OPTIONAL_CATEGORY_IDS) {
    if (typeof cats[key] !== "boolean") return false;
  }

  return true;
}

export function parseRawConsentValue(
  rawValue: string | null | undefined,
  nowMs: number = Date.now()
): { record: ConsentRecord | null; corrupted: boolean; expired: boolean } {
  if (!rawValue) return { record: null, corrupted: false, expired: false };

  try {
    let decoded = rawValue;
    for (let i = 0; i < 2 && decoded.includes("%"); i++) {
      decoded = decodeURIComponent(decoded);
    }
    const parsed = JSON.parse(decoded);
    if (!parsed || typeof parsed !== "object") {
      return { record: null, corrupted: true, expired: false };
    }

    const expVal = Number((parsed as any).exp);
    if (Number.isFinite(expVal) && expVal <= nowMs) {
      return { record: null, corrupted: false, expired: true };
    }

    if (!isValidConsentRecord(parsed, nowMs)) {
      return { record: null, corrupted: true, expired: false };
    }

    return { record: parsed, corrupted: false, expired: false };
  } catch {
    return { record: null, corrupted: true, expired: false };
  }
}

export function extractCookieFromHeader(cookieHeader: string, targetName: string): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === targetName) {
      return part.slice(idx + 1).trim();
    }
  }
  return null;
}

export function evaluateConsentStatus(
  record: ConsentRecord | null,
  activePolicyVersion: string,
  meta?: { corrupted?: boolean; expired?: boolean }
): {
  isValid: boolean;
  needsRenewal: boolean;
  reason: RenewalReason;
  effectiveCategories: CookieCategoriesMap;
} {
  if (!record) {
    return {
      isValid: false,
      needsRenewal: true,
      reason: meta?.expired ? "expired" : meta?.corrupted ? "corrupted" : "missing",
      effectiveCategories: REJECTED_CATEGORIES,
    };
  }

  if (String(record.pv) !== String(activePolicyVersion)) {
    return {
      isValid: false,
      needsRenewal: true,
      reason: "policy_changed",
      // Safety privacy-by-default: while policy re-consent is pending, disable optional categories
      effectiveCategories: REJECTED_CATEGORIES,
    };
  }

  return {
    isValid: true,
    needsRenewal: false,
    reason: null,
    effectiveCategories: record.cats,
  };
}

export function buildClientConsentRecord(params: {
  categories: CookieCategoriesMap;
  status: ConsentStatus;
  policyVersion?: string;
  consentVersion?: number;
  expirationDays?: number;
  existingConsentId?: string | null;
  nowMs?: number;
}): ConsentRecord {
  const nowMs = params.nowMs ?? Date.now();
  const expDays = Math.max(30, Math.min(365, params.expirationDays ?? DEFAULT_EXPIRATION_DAYS));
  const cid =
    params.existingConsentId && params.existingConsentId.startsWith("hvc_")
      ? params.existingConsentId
      : `hvc_${
          typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
            ? crypto.randomUUID().replace(/-/g, "").slice(0, 16)
            : `${nowMs.toString(36)}${Math.random().toString(36).slice(2, 10)}`
        }`;

  return {
    v: params.consentVersion ?? DEFAULT_CONSENT_VERSION,
    pv: params.policyVersion ?? DEFAULT_POLICY_VERSION,
    cid,
    status: params.status,
    ts: new Date(nowMs).toISOString(),
    exp: nowMs + expDays * 86400 * 1000,
    cats: normalizeCategories(params.categories),
  };
}

export function readClientConsentState(nowMs: number = Date.now()): {
  record: ConsentRecord | null;
  corrupted: boolean;
  expired: boolean;
} {
  if (typeof window === "undefined") {
    return { record: null, corrupted: false, expired: false };
  }

  const rawCookie = extractCookieFromHeader(document.cookie || "", CONSENT_COOKIE_NAME);
  if (rawCookie) {
    const cookieParsed = parseRawConsentValue(rawCookie, nowMs);
    if (cookieParsed.record) {
      return cookieParsed;
    }
    if (cookieParsed.expired || cookieParsed.corrupted) {
      // Check mirror only if cookie absent; expired/corrupted cookie triggers renewal cleanly
      return cookieParsed;
    }
  }

  try {
    const rawStorage = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (rawStorage) {
      return parseRawConsentValue(rawStorage, nowMs);
    }
  } catch {
    // Ignore storage access failure in restricted private browsing modes
  }

  return { record: null, corrupted: false, expired: false };
}

function expireBrowserCookie(name: string) {
  if (typeof document === "undefined") return;
  const secureFlag =
    typeof window !== "undefined" && window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax${secureFlag}`;
  // Also attempt expiration with explicit host-only cleanup
  document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
}

function setOptionalFirstPartyCookie(name: string, value: string, maxAgeDays: number) {
  if (typeof document === "undefined") return;
  const secureFlag =
    typeof window !== "undefined" && window.location.protocol === "https:" ? "; Secure" : "";
  const encoded = encodeURIComponent(value);
  document.cookie = `${name}=${encoded}; path=/; max-age=${maxAgeDays * 86400}; SameSite=Lax${secureFlag}`;
}

export function persistClientConsentCookieAndStorage(
  record: ConsentRecord,
  expirationDays: number = DEFAULT_EXPIRATION_DAYS
): void {
  if (typeof window === "undefined") return;
  const encoded = encodeURIComponent(JSON.stringify(record));
  const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";
  const maxAgeSec = Math.max(30, Math.min(365, expirationDays)) * 86400;

  document.cookie = `${CONSENT_COOKIE_NAME}=${encoded}; path=/; max-age=${maxAgeSec}; SameSite=Lax${secureFlag}`;

  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore quota/private-mode storage failure safely
  }
}

function removeInjectedScripts(category: Exclude<CookieCategoryId, "necessary">) {
  if (typeof document === "undefined") return;
  const scripts = document.querySelectorAll(
    `script[data-hirevix-consent-category="${category}"]`
  );
  scripts.forEach((node) => node.parentNode?.removeChild(node));
}

function injectGa4IfConfigured() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  if (!measurementId) return;

  // Enable GA tracking explicitly when consented
  (window as any)[`ga-disable-${measurementId}`] = false;

  // Prevent duplicate injection
  if (document.querySelector('script[data-hirevix-provider="ga4"]')) {
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  script.setAttribute("data-hirevix-consent-category", "analytics");
  script.setAttribute("data-hirevix-provider", "ga4");
  document.head.appendChild(script);

  (window as any).dataLayer = (window as any).dataLayer || [];
  function gtag(...args: any[]) {
    (window as any).dataLayer.push(args);
  }
  (window as any).gtag = (window as any).gtag || gtag;
  gtag("js", new Date());
  gtag("config", measurementId, { anonymize_ip: true });
}

/**
 * Synchronizes browser runtime cookies, optional storage, and gated third-party scripts
 * against the active evaluated consent categories.
 * Safe to invoke on mount and immediately upon any preference update or withdrawal.
 */
export function applyConsentRuntimeEnforcement(
  categories: CookieCategoriesMap,
  consentId?: string
): void {
  if (typeof window === "undefined") return;

  // Expose auditable read-only gate status for telemetry wrappers and automated verification
  (window as any).__HIREVIX_PRIVACY__ = {
    necessary: true,
    functional: Boolean(categories.functional),
    analytics: Boolean(categories.analytics),
    performance: Boolean(categories.performance),
    marketing: Boolean(categories.marketing),
    updatedAt: new Date().toISOString(),
  };

  // Disable Google Analytics globally immediately if analytics consent is false
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  if (gaId) {
    (window as any)[`ga-disable-${gaId}`] = !categories.analytics;
  }

  for (const cat of OPTIONAL_CATEGORY_IDS) {
    if (!categories[cat]) {
      for (const cookieName of OPTIONAL_TELEMETRY_COOKIES[cat]) {
        expireBrowserCookie(cookieName);
      }
      for (const storageKey of OPTIONAL_STORAGE_KEYS[cat]) {
        try {
          localStorage.removeItem(storageKey);
          sessionStorage.removeItem(storageKey);
        } catch {
          // Ignore storage restrictions
        }
      }
      removeInjectedScripts(cat);
    }
  }

  // Activate strictly gated optional first-party capabilities ONLY when explicitly consented
  if (categories.functional) {
    setOptionalFirstPartyCookie("_hv_func_prefs", JSON.stringify({ enabled: true }), 90);
  }

  if (categories.analytics) {
    const existingSid = extractCookieFromHeader(document.cookie || "", "_hv_analytics_sid");
    if (!existingSid) {
      const sid = consentId ? `hva_${consentId.replace(/^hvc_/, "").slice(0, 12)}` : `hva_${Date.now().toString(36)}`;
      setOptionalFirstPartyCookie("_hv_analytics_sid", sid, 30);
    }
    injectGa4IfConfigured();
  }

  if (categories.performance) {
    setOptionalFirstPartyCookie("_hv_perf_metrics", "1", 7);
  }

  if (categories.marketing) {
    setOptionalFirstPartyCookie("_hv_mkt_attr", "direct_consented", 30);
  }
}

export function isCategoryConsented(category: CookieCategoryId): boolean {
  if (category === "necessary") return true;
  if (typeof window === "undefined") return false;
  const gate = (window as any).__HIREVIX_PRIVACY__;
  if (!gate) return false;
  return Boolean(gate[category]);
}

export function trackConsentAwareEvent(
  category: Exclude<CookieCategoryId, "necessary">,
  eventName: string,
  metadata?: Record<string, unknown>
): { dispatched: boolean; reason?: string } {
  if (!isCategoryConsented(category)) {
    return { dispatched: false, reason: "consent_not_granted" };
  }

  if (category === "analytics" && typeof window !== "undefined" && typeof (window as any).gtag === "function") {
    (window as any).gtag("event", eventName, metadata || {});
  }
  return { dispatched: true };
}

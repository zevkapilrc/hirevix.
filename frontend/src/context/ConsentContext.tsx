"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  CONSENT_STORAGE_KEY,
  CookieCategoriesMap,
  CookieCategoryId,
  ConsentRecord,
  ConsentSource,
  DEFAULT_COOKIE_CATEGORIES,
  DEFAULT_CONSENT_VERSION,
  DEFAULT_EXPIRATION_DAYS,
  DEFAULT_POLICY_VERSION,
  PrivacyPolicyConfigState,
} from "@/src/lib/privacy/cookieRegistry";
import {
  ACCEPTED_ALL_CATEGORIES,
  REJECTED_CATEGORIES,
  RenewalReason,
  applyConsentRuntimeEnforcement,
  buildClientConsentRecord,
  deriveConsentStatus,
  evaluateConsentStatus,
  parseRawConsentValue,
  persistClientConsentCookieAndStorage,
  readClientConsentState,
} from "@/src/lib/privacy/cookieConsent";

interface ConsentContextValue {
  ready: boolean;
  consent: ConsentRecord | null;
  categories: CookieCategoriesMap;
  policyConfig: PrivacyPolicyConfigState;
  showBanner: boolean;
  renewalReason: RenewalReason;
  preferencesOpen: boolean;
  saving: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: (source?: ConsentSource) => Promise<void>;
  rejectOptional: (source?: ConsentSource) => Promise<void>;
  saveCustomPreferences: (
    nextCategories: Partial<Record<CookieCategoryId, boolean>>,
    source?: ConsentSource
  ) => Promise<void>;
  withdrawOptionalConsent: (source?: ConsentSource) => Promise<void>;
  hasConsent: (category: CookieCategoryId) => boolean;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

const INITIAL_POLICY_CONFIG: PrivacyPolicyConfigState = {
  policyVersion: DEFAULT_POLICY_VERSION,
  consentVersion: DEFAULT_CONSENT_VERSION,
  expirationDays: DEFAULT_EXPIRATION_DAYS,
  categories: DEFAULT_COOKIE_CATEGORIES,
};

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<ConsentRecord | null>(null);
  const [renewalReason, setRenewalReason] = useState<RenewalReason>(null);
  const [policyConfig, setPolicyConfig] =
    useState<PrivacyPolicyConfigState>(INITIAL_POLICY_CONFIG);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const syncEvaluationFromClient = useCallback(
    (activePolicyVersion: string) => {
      const { record, corrupted, expired } = readClientConsentState();
      const evaluated = evaluateConsentStatus(record, activePolicyVersion, {
        corrupted,
        expired,
      });

      setConsent(evaluated.isValid ? record : record);
      setRenewalReason(evaluated.needsRenewal ? evaluated.reason : null);
      applyConsentRuntimeEnforcement(
        evaluated.effectiveCategories,
        record?.cid
      );
    },
    []
  );

  const policyVersionRef = React.useRef(policyConfig.policyVersion);
  useEffect(() => {
    policyVersionRef.current = policyConfig.policyVersion;
  }, [policyConfig.policyVersion]);

  // Hydrate safely on mount: fetch active policy config + validate persisted cookie/storage
  useEffect(() => {
    let mounted = true;
    // Immediately apply privacy-by-default safe baseline before async policy fetch returns
    syncEvaluationFromClient(policyVersionRef.current);
    setReady(true);

    fetch("/api/privacy/config", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((cfg) => {
        if (!mounted || !cfg) return;
        const nextPolicyVersion = String(
          cfg.policy_version || DEFAULT_POLICY_VERSION
        );
        policyVersionRef.current = nextPolicyVersion;
        const nextConfig: PrivacyPolicyConfigState = {
          policyVersion: nextPolicyVersion,
          consentVersion: Number(cfg.consent_version || DEFAULT_CONSENT_VERSION),
          expirationDays: Number(cfg.expiration_days || DEFAULT_EXPIRATION_DAYS),
          categories:
            Array.isArray(cfg.categories) && cfg.categories.length === 5
              ? cfg.categories
              : DEFAULT_COOKIE_CATEGORIES,
        };
        setPolicyConfig(nextConfig);
        syncEvaluationFromClient(nextPolicyVersion);
      })
      .catch(() => {
        // Retain safe default config on transient network interruption
      });

    // Cross-tab synchronization
    const handleStorage = (e: StorageEvent) => {
      if (e.key === CONSENT_STORAGE_KEY && e.newValue) {
        const parsed = parseRawConsentValue(e.newValue);
        if (parsed.record) {
          syncEvaluationFromClient(policyVersionRef.current);
        }
      }
    };
    window.addEventListener("storage", handleStorage);

    return () => {
      mounted = false;
      window.removeEventListener("storage", handleStorage);
    };
  }, [syncEvaluationFromClient]);

  const commitConsent = useCallback(
    async (
      targetCategories: CookieCategoriesMap,
      explicitStatus: ConsentRecord["status"],
      source: ConsentSource
    ) => {
      setSaving(true);
      const localRecord = buildClientConsentRecord({
        categories: targetCategories,
        status: explicitStatus,
        policyVersion: policyConfig.policyVersion,
        consentVersion: policyConfig.consentVersion,
        expirationDays: policyConfig.expirationDays,
        existingConsentId: consent?.cid || null,
      });

      // Apply & persist client-side immediately so route transitions & tracker gates update with zero latency
      persistClientConsentCookieAndStorage(
        localRecord,
        policyConfig.expirationDays
      );
      applyConsentRuntimeEnforcement(localRecord.cats, localRecord.cid);
      setConsent(localRecord);
      setRenewalReason(null);
      setPreferencesOpen(false);

      try {
        const token =
          typeof window !== "undefined"
            ? localStorage.getItem("ciq-jwt") ||
              localStorage.getItem("token") ||
              localStorage.getItem("auth_token") ||
              localStorage.getItem("hv_token")
            : null;

        const res = await fetch("/api/privacy/consent", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            consent_id: localRecord.cid,
            policy_version: policyConfig.policyVersion,
            status: explicitStatus,
            source,
            categories: localRecord.cats,
          }),
        });

        if (res.ok) {
          const saved = await res.json();
          const confirmedRecord: ConsentRecord = {
            v: Number(saved.consent_version || localRecord.v),
            pv: String(saved.policy_version || localRecord.pv),
            cid: String(saved.consent_id || localRecord.cid),
            status: (saved.status || explicitStatus) as ConsentRecord["status"],
            ts: String(saved.timestamp || localRecord.ts),
            exp: Number(saved.expires_at_ms || localRecord.exp),
            cats: saved.categories || localRecord.cats,
          };
          persistClientConsentCookieAndStorage(
            confirmedRecord,
            policyConfig.expirationDays
          );
          applyConsentRuntimeEnforcement(
            confirmedRecord.cats,
            confirmedRecord.cid
          );
          setConsent(confirmedRecord);
        }
      } catch {
        // Client cookie + localStorage already saved & validated safely
      } finally {
        setSaving(false);
      }
    },
    [consent?.cid, policyConfig]
  );

  const acceptAll = useCallback(
    async (source: ConsentSource = "banner") => {
      await commitConsent(ACCEPTED_ALL_CATEGORIES, "accepted_all", source);
    },
    [commitConsent]
  );

  const rejectOptional = useCallback(
    async (source: ConsentSource = "banner") => {
      await commitConsent(REJECTED_CATEGORIES, "rejected_optional", source);
    },
    [commitConsent]
  );

  const saveCustomPreferences = useCallback(
    async (
      nextCategories: Partial<Record<CookieCategoryId, boolean>>,
      source: ConsentSource = "preference_center"
    ) => {
      const normalized: CookieCategoriesMap = {
        necessary: true,
        functional: Boolean(nextCategories.functional),
        analytics: Boolean(nextCategories.analytics),
        performance: Boolean(nextCategories.performance),
        marketing: Boolean(nextCategories.marketing),
      };
      const hadOptionalBefore = Boolean(
        consent?.cats?.functional ||
          consent?.cats?.analytics ||
          consent?.cats?.performance ||
          consent?.cats?.marketing
      );
      const derived = deriveConsentStatus(normalized);
      const finalStatus =
        derived === "rejected_optional" && hadOptionalBefore
          ? "withdrawn"
          : derived;
      await commitConsent(normalized, finalStatus, source);
    },
    [commitConsent, consent]
  );

  const withdrawOptionalConsent = useCallback(
    async (source: ConsentSource = "settings") => {
      await commitConsent(REJECTED_CATEGORIES, "withdrawn", source);
    },
    [commitConsent]
  );

  const evaluatedCurrent = useMemo(() => {
    return evaluateConsentStatus(consent, policyConfig.policyVersion, {
      corrupted: renewalReason === "corrupted",
      expired: renewalReason === "expired",
    });
  }, [consent, policyConfig.policyVersion, renewalReason]);

  const hasConsent = useCallback(
    (category: CookieCategoryId) => {
      if (category === "necessary") return true;
      return Boolean(evaluatedCurrent.effectiveCategories[category]);
    },
    [evaluatedCurrent]
  );

  const value: ConsentContextValue = useMemo(
    () => ({
      ready,
      consent,
      categories: evaluatedCurrent.effectiveCategories,
      policyConfig,
      showBanner: ready && evaluatedCurrent.needsRenewal && !preferencesOpen,
      renewalReason: evaluatedCurrent.reason,
      preferencesOpen,
      saving,
      openPreferences: () => setPreferencesOpen(true),
      closePreferences: () => setPreferencesOpen(false),
      acceptAll,
      rejectOptional,
      saveCustomPreferences,
      withdrawOptionalConsent,
      hasConsent,
    }),
    [
      ready,
      consent,
      evaluatedCurrent,
      policyConfig,
      preferencesOpen,
      saving,
      acceptAll,
      rejectOptional,
      saveCustomPreferences,
      withdrawOptionalConsent,
      hasConsent,
    ]
  );

  return (
    <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
  );
}

export function useCookieConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useCookieConsent must be used within a ConsentProvider");
  }
  return ctx;
}

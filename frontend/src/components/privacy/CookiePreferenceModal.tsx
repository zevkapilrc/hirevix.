"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  X,
  Lock,
  ChevronDown,
  ShieldCheck,
  Check,
  Cookie,
} from "lucide-react";
import { useCookieConsent } from "@/src/context/ConsentContext";
import {
  CookieCategoriesMap,
  CookieCategoryId,
} from "@/src/lib/privacy/cookieRegistry";

export function CookiePreferenceModal() {
  const {
    preferencesOpen,
    closePreferences,
    policyConfig,
    categories,
    consent,
    saving,
    acceptAll,
    rejectOptional,
    saveCustomPreferences,
  } = useCookieConsent();

  const [draft, setDraft] = useState<CookieCategoriesMap>(categories);
  const [expandedId, setExpandedId] = useState<CookieCategoryId | null>(null);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Sync draft state with saved preferences whenever modal opens
  useEffect(() => {
    if (preferencesOpen) {
      setDraft({ ...categories, necessary: true });
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 30);
      return () => clearTimeout(timer);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus?.();
      previousFocusRef.current = null;
    }
  }, [preferencesOpen, categories]);

  // Body scroll lock & Escape key dismissal & Tab focus trap
  useEffect(() => {
    if (!preferencesOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePreferences();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [preferencesOpen, closePreferences]);

  if (!preferencesOpen) {
    return null;
  }

  const toggleCategory = (id: CookieCategoryId) => {
    if (id === "necessary") return;
    setDraft((prev) => ({
      ...prev,
      necessary: true,
      [id]: !prev[id],
    }));
  };

  return (
    <div
      className="fixed inset-0 z-[1050] bg-[#000000]/45 flex items-end sm:items-center justify-center p-0 sm:p-5"
      onClick={closePreferences}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-prefs-title"
        aria-describedby="cookie-prefs-desc"
        data-testid="cookie-preference-modal"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-[720px] max-h-[90vh] bg-[#FFFFFF] rounded-t-2xl sm:rounded-2xl border border-[#E6E1EC] shadow-[0_24px_64px_-16px_rgba(15,23,42,0.24)] flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#E6E1EC] flex items-start justify-between gap-4 shrink-0 bg-[#FFFFFF]">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5">
              <Cookie className="w-[18px] h-[18px]" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="cookie-prefs-title"
                  className="text-base sm:text-lg font-bold tracking-tight text-[#28252D] m-0"
                >
                  Cookie Preference Center
                </h2>
                <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]">
                  Policy v{policyConfig.policyVersion}
                </span>
              </div>
              <p
                id="cookie-prefs-desc"
                className="text-xs text-[#7E778B] m-0 mt-1 leading-relaxed"
              >
                Manage your privacy choices across Hirevix. Optional cookies remain disabled unless enabled below.
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closePreferences}
            aria-label="Close Cookie Preference Center"
            data-testid="cookie-modal-close"
            className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-[#7E778B] hover:text-[#28252D] hover:bg-[#FFFFFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Category Controls */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-3 bg-[#FFFFFF]">
          {/* Active Consent Summary Metadata */}
          <div className="rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-[#28252D] font-medium">
              <ShieldCheck className="w-4 h-4 text-[#287A55] shrink-0" />
              <span>
                Current Status:{" "}
                <strong className="font-semibold capitalize">
                  {consent?.status ? consent.status.replace(/_/g, " ") : "No optional consent granted"}
                </strong>
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-[#7E778B]">
              {consent?.ts && (
                <span>Saved {new Date(consent.ts).toLocaleDateString()}</span>
              )}
              <Link
                href="/cookies"
                onClick={closePreferences}
                className="text-[#5F4A8B] hover:text-[#F2C6CF] font-semibold underline underline-offset-2"
              >
                Full Cookie Policy
              </Link>
            </div>
          </div>

          {/* Category Cards */}
          {policyConfig.categories.map((cat) => {
            const isNecessary = cat.required || cat.id === "necessary";
            const enabled = isNecessary ? true : Boolean(draft[cat.id]);
            const isExpanded = expandedId === cat.id;

            return (
              <div
                key={cat.id}
                data-testid={`cookie-category-${cat.id}`}
                className="rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] overflow-hidden"
              >
                <div className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-[#28252D] m-0">
                          {cat.name}
                        </h3>
                        {isNecessary ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECF5F0] border border-[#CBE3D6] text-[#065F46] text-[10.5px] font-semibold">
                            <Lock className="w-2.5 h-2.5" />
                            <span>Always Active</span>
                          </span>
                        ) : (
                          <span className="text-[10.5px] font-medium px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#7E778B]">
                            {cat.duration_summary}
                          </span>
                        )}
                      </div>
                      <p className="text-xs leading-relaxed text-[#575163] m-0">
                        {cat.description}
                      </p>
                    </div>

                    {/* Accessible Switch Control */}
                    <div className="shrink-0 pt-0.5">
                      {isNecessary ? (
                        <button
                          type="button"
                          role="switch"
                          aria-checked="true"
                          aria-disabled="true"
                          aria-label={`${cat.name} (Always active and cannot be disabled)`}
                          className="w-11 h-6 rounded-full bg-[#5F4A8B] p-0.5 flex items-center justify-end cursor-not-allowed opacity-80"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#FFFFFF] flex items-center justify-center shadow-2xs">
                            <Check className="w-3 h-3 text-[#28252D]" />
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          role="switch"
                          aria-checked={enabled}
                          aria-label={`Toggle ${cat.name}`}
                          data-testid={`cookie-toggle-${cat.id}`}
                          onClick={() => toggleCategory(cat.id)}
                          className={`w-11 h-6 rounded-full p-0.5 flex items-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B] focus-visible:ring-offset-1 ${
                            enabled
                              ? "bg-[#5F4A8B] justify-end"
                              : "bg-[#CBD5E1] justify-start"
                          }`}
                        >
                          <span className="w-5 h-5 rounded-full bg-[#FFFFFF] shadow-2xs transition-transform" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Purpose & Expandable Details Trigger */}
                  <div className="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6E1EC]">
                    <span className="text-[11px] text-[#7E778B]">
                      <strong className="font-semibold text-[#575163]">Purpose:</strong> {cat.purpose}
                    </span>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : cat.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5F4A8B] hover:text-[#F2C6CF] py-1 px-1.5 rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B]"
                    >
                      <span>{isExpanded ? "Hide details" : `Cookies & providers (${cat.cookies.length})`}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Expandable Provider & Cookie Matrix */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-2 border-t border-[#E6E1EC] bg-[#FFFFFF] space-y-3 text-xs">
                    <div>
                      <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#7E778B] mb-1.5">
                        Approved Providers
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.providers.map((prov) => (
                          <span
                            key={prov.name}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] text-[#28252D]"
                          >
                            <span className="font-semibold">{prov.name}</span>
                            <span className="text-[#7E778B]">({prov.role})</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="overflow-x-auto rounded-lg border border-[#E6E1EC] bg-[#FFFFFF]">
                      <table className="w-full text-left border-collapse text-[11px]">
                        <thead>
                          <tr className="border-b border-[#E6E1EC] bg-[#FFFFFF] text-[#575163]">
                            <th className="py-2 px-3 font-semibold">Cookie / Key</th>
                            <th className="py-2 px-3 font-semibold">Provider</th>
                            <th className="py-2 px-3 font-semibold">Duration</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E6E1EC]">
                          {cat.cookies.map((ck) => (
                            <tr key={ck.name}>
                              <td className="py-2 px-3 align-top">
                                <code className="font-mono text-[10.5px] font-semibold text-[#28252D] bg-[#F7F5F2] px-1.5 py-0.5 rounded">
                                  {ck.name}
                                </code>
                                <p className="text-[10.5px] text-[#7E778B] m-0 mt-1 leading-snug">
                                  {ck.purpose}
                                </p>
                              </td>
                              <td className="py-2 px-3 align-top text-[#575163] whitespace-nowrap">
                                {ck.provider}
                              </td>
                              <td className="py-2 px-3 align-top text-[#575163] whitespace-nowrap">
                                {ck.duration}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Sticky Modal Action Footer */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-[#E6E1EC] bg-[#FFFFFF] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 shrink-0 pb-[calc(0.9rem+env(safe-area-inset-bottom,0px))]">
          <button
            type="button"
            onClick={() => rejectOptional("preference_center")}
            disabled={saving}
            data-testid="cookie-modal-reject"
            className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B]"
          >
            Reject Optional
          </button>

          <div className="grid grid-cols-2 sm:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => saveCustomPreferences(draft, "preference_center")}
              disabled={saving}
              data-testid="cookie-modal-save"
              className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B]"
            >
              Save Preferences
            </button>

            <button
              type="button"
              onClick={() => acceptAll("preference_center")}
              disabled={saving}
              data-testid="cookie-modal-accept"
              className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B]"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CookiePreferenceModal;

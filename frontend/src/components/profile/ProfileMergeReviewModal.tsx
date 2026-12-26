"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, Loader2, ShieldAlert, X } from "lucide-react";
import {
  masterProfileClient,
  type MasterProfileBundle,
  type ProfileMergePreview,
} from "@/src/lib/profile/masterProfileClient";

interface ProfileMergeReviewModalProps {
  open: boolean;
  source: "upload" | "builder" | "manual";
  incomingData: Record<string, any>;
  isTailored?: boolean;
  title?: string;
  onClose: () => void;
  onApplied: (bundle: MasterProfileBundle, appliedFields: string[]) => void;
}

export function ProfileMergeReviewModal({
  open,
  source,
  incomingData,
  isTailored = false,
  title = "Review Changes to Career Profile",
  onClose,
  onApplied,
}: ProfileMergeReviewModalProps) {
  const [loading, setLoading] = useState(false);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<ProfileMergePreview | null>(null);
  const [allowTailoredSync, setAllowTailoredSync] = useState(false);
  const [resolutions, setResolutions] = useState<Record<string, "keep_existing" | "use_incoming">>({});

  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoading(true);
    setError(null);
    masterProfileClient
      .previewMerge({
        source,
        data: incomingData,
        is_tailored: isTailored,
        allow_tailored_sync: allowTailoredSync,
      })
      .then((res) => {
        if (!active) return;
        setPreview(res);
        const init: Record<string, "keep_existing" | "use_incoming"> = {};
        for (const c of res.conflicts || []) {
          init[c.field] = c.recommended;
        }
        setResolutions(init);
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || "Could not preview profile changes.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open, source, incomingData, isTailored, allowTailoredSync]);

  if (!open) return null;

  const newCounts = preview
    ? [
        { label: "Skills", count: preview.new_items.skills?.length || 0 },
        { label: "Experience", count: preview.new_items.experience?.length || 0 },
        { label: "Education", count: preview.new_items.education?.length || 0 },
        { label: "Projects", count: preview.new_items.projects?.length || 0 },
        { label: "Certifications", count: preview.new_items.certifications?.length || 0 },
        { label: "Languages", count: preview.new_items.languages?.length || 0 },
        { label: "Achievements", count: preview.new_items.achievements?.length || 0 },
      ].filter((x) => x.count > 0)
    : [];

  const handleApply = async () => {
    setApplying(true);
    setError(null);
    try {
      const res = await masterProfileClient.applyMerge({
        source,
        data: incomingData,
        resolutions,
        is_tailored: isTailored,
        allow_tailored_sync: allowTailoredSync,
      });
      if (res.blocked_by_tailored_guard) {
        setError(res.reason || "Tailored resumes require explicit permission.");
        return;
      }
      onApplied(res.bundle, res.applied_fields);
      onClose();
    } catch (err: any) {
      setError(err?.message || "Failed to apply profile updates.");
    } finally {
      setApplying(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      data-testid="profile-merge-review-modal"
    >
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-[#E6E1EC] bg-white dark:bg-[#16141B] dark:border-[#2C2735] shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E6E1EC] dark:border-[#2C2735] flex items-center justify-between gap-3">
          <div>
            <h3 className="type-section-heading text-base text-[#28252D] dark:text-white">{title}</h3>
            <p className="text-xs text-[#716A6D] dark:text-[#A8A0B5]">
              Source: <span className="font-medium capitalize">{source}</span> &middot; Existing manual edits are never overwritten silently.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close review modal"
            className="p-1.5 rounded-lg text-[#716A6D] hover:bg-[#FAF8F5] dark:hover:bg-[#231F2B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 text-sm">
          {loading ? (
            <div className="py-10 flex flex-col items-center justify-center gap-2 text-[#575163] dark:text-[#A8A0B5]">
              <Loader2 className="w-6 h-6 animate-spin text-[#5F4A8B]" />
              <span className="text-xs">Comparing against your Career Profile…</span>
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              {error}
            </div>
          ) : preview?.blocked_by_tailored_guard ? (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 space-y-3">
              <div className="flex items-start gap-2.5 text-amber-900">
                <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                <div>
                  <p className="font-semibold text-xs">Job-Tailored Resume Protection</p>
                  <p className="text-xs mt-1">{preview.reason}</p>
                </div>
              </div>
              <label className="flex items-center gap-2 text-xs text-amber-950 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowTailoredSync}
                  onChange={(e) => setAllowTailoredSync(e.target.checked)}
                />
                <span>I explicitly permit updating my Master Career Profile from this tailored resume</span>
              </label>
            </div>
          ) : preview ? (
            <>
              {preview.auto_fill_fields.length > 0 && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Empty Fields Ready to Fill ({preview.auto_fill_fields.length})</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {preview.auto_fill_fields.map((f) => (
                      <div key={f.field} className="rounded-lg bg-white px-2.5 py-1.5 border border-emerald-100 text-xs">
                        <span className="text-[#716A6D] block text-[11px]">{f.label}</span>
                        <span className="text-[#28252D] font-medium line-clamp-1">{f.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {preview.conflicts.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Conflicts Requiring Your Choice ({preview.conflicts.length})</span>
                  </div>
                  {preview.conflicts.map((c) => {
                    const choice = resolutions[c.field] || c.recommended;
                    return (
                      <div
                        key={c.field}
                        className="rounded-xl border border-[#E6E1EC] dark:border-[#2C2735] p-3 space-y-2 bg-[#FAF8F5]/60 dark:bg-[#1E1B24]"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold text-[#28252D] dark:text-white">
                          <span>{c.label}</span>
                          <span className="text-[11px] font-normal text-[#716A6D]">
                            Existing: {c.existing_source} vs Incoming: {c.incoming_source}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setResolutions((prev) => ({ ...prev, [c.field]: "keep_existing" }))}
                            className={`text-left rounded-lg p-2.5 border text-xs cursor-pointer transition-all ${
                              choice === "keep_existing"
                                ? "border-[#5F4A8B] bg-[#5F4A8B]/10 ring-1 ring-[#5F4A8B]"
                                : "border-[#E6E1EC] bg-white dark:bg-[#16141B]"
                            }`}
                          >
                            <span className="block text-[10px] uppercase tracking-wide text-[#716A6D] font-semibold">
                              Keep Existing ({c.existing_source})
                            </span>
                            <span className="text-[#28252D] dark:text-white line-clamp-2 mt-0.5 block">
                              {c.existing_value}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setResolutions((prev) => ({ ...prev, [c.field]: "use_incoming" }))}
                            className={`text-left rounded-lg p-2.5 border text-xs cursor-pointer transition-all ${
                              choice === "use_incoming"
                                ? "border-[#5F4A8B] bg-[#5F4A8B]/10 ring-1 ring-[#5F4A8B]"
                                : "border-[#E6E1EC] bg-white dark:bg-[#16141B]"
                            }`}
                          >
                            <span className="block text-[10px] uppercase tracking-wide text-[#716A6D] font-semibold">
                              Use Incoming ({c.incoming_source})
                            </span>
                            <span className="text-[#28252D] dark:text-white line-clamp-2 mt-0.5 block">
                              {c.incoming_value}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {newCounts.length > 0 && (
                <div className="rounded-xl border border-[#E6E1EC] dark:border-[#2C2735] p-3.5 space-y-2">
                  <div className="text-xs font-semibold text-[#28252D] dark:text-white">
                    New Unique Entries to Add (Duplicates Automatically Skipped: {preview.skipped_duplicates})
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {newCounts.map((item) => (
                      <span
                        key={item.label}
                        className="px-2.5 py-1 rounded-full bg-[#FAF8F5] dark:bg-[#231F2B] border border-[#E6E1EC] dark:border-[#2C2735] text-xs text-[#28252D] dark:text-white"
                      >
                        +{item.count} {item.label}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {preview.auto_fill_fields.length === 0 &&
                preview.conflicts.length === 0 &&
                newCounts.length === 0 && (
                  <div className="rounded-xl border border-[#E6E1EC] bg-[#FAF8F5] p-4 text-xs text-[#575163] text-center">
                    Your Career Profile is already up to date with this {source} data ({preview.skipped_duplicates} duplicate items skipped).
                  </div>
                )}
            </>
          ) : null}
        </div>

        <div className="px-5 py-3.5 border-t border-[#E6E1EC] dark:border-[#2C2735] bg-[#FAF8F5]/70 dark:bg-[#1E1B24] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="type-button h-9 px-4 rounded-xl border border-[#E6E1EC] bg-white text-xs text-[#28252D] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={loading || applying || Boolean(preview?.blocked_by_tailored_guard)}
            onClick={handleApply}
            className="type-button h-9 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] disabled:opacity-50 text-white text-xs inline-flex items-center gap-1.5 cursor-pointer"
          >
            {applying ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
            <span>Confirm & Apply to Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Check, X, ArrowRight, Loader2 } from "lucide-react";
import { masterProfileClient } from "@/src/lib/profile/masterProfileClient";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";

export type ProgressiveFieldKey =
  | "primary_career_goal"
  | "country"
  | "city"
  | "experience_level"
  | "preferred_roles"
  | "preferred_locations"
  | "work_modes"
  | "learning_interests"
  | "skills";

interface ProgressiveProfileBannerProps {
  featureName: string;
  reason: string;
  requiredFields: ProgressiveFieldKey[];
  className?: string;
}

const FIELD_META: Record<
  ProgressiveFieldKey,
  { label: string; placeholder: string; kind: "text" | "csv" | "select"; options?: string[] }
> = {
  primary_career_goal: {
    label: "Target career role",
    placeholder: "e.g., Full Stack Developer, Data Analyst",
    kind: "text",
  },
  country: {
    label: "Country",
    placeholder: "e.g., India, United States",
    kind: "text",
  },
  city: {
    label: "City / Location",
    placeholder: "e.g., Bengaluru, New York",
    kind: "text",
  },
  experience_level: {
    label: "Experience level",
    placeholder: "Select experience level",
    kind: "select",
    options: ["fresher", "experienced"],
  },
  preferred_roles: {
    label: "Preferred job roles (comma-separated)",
    placeholder: "e.g., AI Engineer, Backend Engineer",
    kind: "csv",
  },
  preferred_locations: {
    label: "Preferred work locations (comma-separated)",
    placeholder: "e.g., Remote, Bengaluru, London",
    kind: "csv",
  },
  work_modes: {
    label: "Work mode preferences (comma-separated)",
    placeholder: "e.g., Remote, Hybrid",
    kind: "csv",
  },
  learning_interests: {
    label: "Topics you want to learn (comma-separated)",
    placeholder: "e.g., System Design, TypeScript, Cloud",
    kind: "csv",
  },
  skills: {
    label: "Core skills (comma-separated)",
    placeholder: "e.g., Python, React, SQL",
    kind: "csv",
  },
};

export function ProgressiveProfileBanner({
  featureName,
  reason,
  requiredFields,
  className = "",
}: ProgressiveProfileBannerProps) {
  const { masterBundle, isMasterHydrated, hydrateFromMasterProfile } = useCareerProfileStore();
  const [dismissed, setDismissed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [error, setError] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});

  if (dismissed || !isMasterHydrated || !masterBundle) {
    return null;
  }

  const p = masterBundle.personal;
  const prefs = masterBundle.preferences;

  const missingFields = requiredFields.filter((key) => {
    switch (key) {
      case "primary_career_goal":
        return !p.primary_career_goal?.trim();
      case "country":
        return !p.country?.trim();
      case "city":
        return !p.city?.trim();
      case "experience_level":
        return !p.experience_level?.trim();
      case "preferred_roles":
        return !prefs.preferred_roles?.length;
      case "preferred_locations":
        return !prefs.preferred_locations?.length;
      case "work_modes":
        return !prefs.work_modes?.length;
      case "learning_interests":
        return !prefs.learning_interests?.length;
      case "skills":
        return !(masterBundle.skills || []).some((s) => s.confirmed);
      default:
        return false;
    }
  });

  if (missingFields.length === 0 && !savedNotice) {
    return null;
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const patch: Record<string, any> = {};

    for (const key of missingFields) {
      const raw = (values[key] || "").trim();
      if (!raw) continue;
      if (FIELD_META[key].kind === "csv") {
        const items = raw
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        if (items.length > 0) {
          patch[key] =
            key === "skills"
              ? items.map((skill_name) => ({ skill_name, skill_category: "technical" }))
              : items;
        }
      } else {
        patch[key] = raw;
      }
    }

    if (Object.keys(patch).length === 0) {
      setError("Enter at least one field or dismiss to skip.");
      return;
    }

    setSaving(true);
    try {
      const updated = await masterProfileClient.progressivePatch(patch);
      hydrateFromMasterProfile(updated);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    } catch (err: any) {
      setError(err?.message || "Could not update profile right now.");
    } finally {
      setSaving(false);
    }
  };

  if (savedNotice) {
    return (
      <div
        className={`rounded-xl border border-[#5F4A8B]/25 bg-[#F2F7F5] px-4 py-3 text-sm text-[#5F4A8B] flex items-center gap-2 ${className}`}
      >
        <Check className="w-4 h-4 shrink-0" />
        <span className="type-body font-medium">
          Saved to your Master Profile and applied to {featureName}.
        </span>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-5 shadow-sm ${className}`}
      data-testid="progressive-profile-banner"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="type-tech-label text-[11px] uppercase tracking-wider text-[#5F4A8B] bg-[#E8DFF0] px-2 py-0.5 rounded">
                Quick Profile Boost
              </span>
              <h3 className="type-section-heading text-sm text-[#28252D]">
                Personalize {featureName}
              </h3>
            </div>
            <p className="type-body text-xs text-[#575163] mt-1">{reason}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="text-xs text-[#64748B] hover:text-[#28252D] inline-flex items-center gap-1 shrink-0"
          aria-label="Skip for now"
        >
          <span>Skip</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <form onSubmit={handleSave} className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {missingFields.slice(0, 3).map((key) => {
          const meta = FIELD_META[key];
          return (
            <div key={key} className="flex flex-col gap-1">
              <label className="text-xs font-medium text-[#575163]">{meta.label}</label>
              {meta.kind === "select" ? (
                <select
                  value={values[key] || ""}
                  onChange={(e) => setValues((prev) => ({ ...prev, [key]: e.target.value }))}
                  className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
                >
                  <option value="">Choose option...</option>
                  {meta.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === "fresher" ? "Fresher / Early Career" : "Experienced Professional"}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={values[key] || ""}
                  onChange={(e) => setValues((prev) => ({ ...prev, [key]: e.target.value }))}
                  placeholder={meta.placeholder}
                  className="h-9 rounded-lg border border-[#CBD5E1] bg-white px-3 text-sm text-[#28252D] placeholder:text-[#94A3B8] focus:border-[#5F4A8B] focus:outline-none"
                />
              )}
            </div>
          );
        })}

        <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="text-xs text-[#B74747]">{error}</div>
          <div className="flex items-center gap-3">
            <Link
              href="/profile"
              className="text-xs text-[#5F4A8B] hover:underline inline-flex items-center gap-1"
            >
              Open Full Profile <ArrowRight className="w-3 h-3" />
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="type-button h-9 px-4 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs inline-flex items-center gap-1.5 disabled:opacity-60 transition-colors"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
              Save to Master Profile
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

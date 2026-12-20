"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { supabase } from "@/src/lib/supabase";
import type { PublicCaseProfile } from "@/app/api/public-profiles/route";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "HV";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * HomeTestimonials — Social Proof 10 Block Adaptation:
 * Truth-first, real-time Case Study Grid powered strictly by opt-in user profiles & public Skill Passports.
 * Zero fabricated testimonials or synthetic metrics.
 */
export function HomeTestimonials() {
  const [profiles, setProfiles] = useState<PublicCaseProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [lastSynced, setLastSynced] = useState<string | null>(null);

  const loadProfiles = useCallback(async () => {
    try {
      const res = await fetch("/api/public-profiles", { cache: "no-store" });
      if (!res.ok) {
        setLoading(false);
        return;
      }
      const json = await res.json();
      const rows = Array.isArray(json?.items) ? (json.items as PublicCaseProfile[]) : [];
      setProfiles(rows);
      if (json?.fetchedAt) {
        setLastSynced(json.fetchedAt);
      }
    } catch {
      // Keep current truthful state on transient network failure.
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfiles();

    const interval = setInterval(loadProfiles, 30000);
    const onFocus = () => loadProfiles();
    window.addEventListener("focus", onFocus);

    // Optional Supabase Realtime listener for public passport updates
    let channel: ReturnType<NonNullable<typeof supabase>["channel"]> | null = null;
    if (supabase) {
      channel = supabase
        .channel("public-passport-live")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "career_passport_configs" },
          () => {
            loadProfiles();
          }
        )
        .subscribe();
    }

    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", onFocus);
      if (channel && supabase) {
        supabase.removeChannel(channel);
      }
    };
  }, [loadProfiles]);

  const industryTabs = useMemo(() => {
    const distinct = Array.from(
      new Set(profiles.map((p) => p.industry).filter(Boolean))
    );
    return distinct.length > 1 ? ["all", ...distinct] : [];
  }, [profiles]);

  const visibleProfiles = useMemo(() => {
    if (selectedIndustry === "all") return profiles;
    return profiles.filter((p) => p.industry === selectedIndustry);
  }, [profiles, selectedIndustry]);

  return (
    <section
      id="testimonials"
      data-testid="social-proof-section"
      className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E6E1EC] text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] text-[11px] font-semibold uppercase tracking-[0.12em]">
              <span className="w-2 h-2 rounded-full bg-[#287A55] animate-pulse" />
              <span>Real-Time Verified Directory · Zero Fabricated Profiles</span>
            </div>

            <h2 className="font-display font-bold tracking-[-0.025em] text-[28px] sm:text-[40px] leading-[1.1] text-[#28252D] m-0">
              Live member portfolios &amp; skill passports
            </h2>

            <p className="text-sm sm:text-base text-[#575163] leading-[1.58] m-0">
              Every card below streams directly from real Hirevix members who chose to publish their Proof-of-Skill Passport publicly, displaying their genuine roles, bios, and verified skill tags.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end">
            {lastSynced && (
              <span className="text-[11px] font-mono text-ink-600 px-3 py-1.5 rounded-full bg-surface border border-line">
                {profiles.length} Live {profiles.length === 1 ? "Profile" : "Profiles"}
              </span>
            )}
            <button
              type="button"
              onClick={loadProfiles}
              aria-label="Refresh verified profiles"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-surface hover:bg-subtle border border-line text-xs font-semibold text-ink-900 cursor-pointer transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Sync Live</span>
            </button>
          </div>
        </div>

        {/* Dynamic Filter Tabs (shown when multiple real categories exist) */}
        {industryTabs.length > 0 && (
          <div
            role="tablist"
            aria-label="Filter verified member profiles"
            className="flex flex-wrap items-center gap-2 mb-7"
          >
            {industryTabs.map((tab) => {
              const active = selectedIndustry === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIndustry(tab)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                    active
                      ? "bg-forest-900 text-white border-forest-900"
                      : "bg-surface text-ink-700 border-line hover:text-ink-950"
                  }`}
                >
                  {tab === "all" ? "All Verified Profiles" : tab}
                </button>
              );
            })}
          </div>
        )}

        {/* Loading Skeleton Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="rounded-[20px] bg-surface border border-line p-6 space-y-4 animate-pulse"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-[12px] bg-subtle" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-4 w-32 bg-subtle rounded" />
                    <div className="h-3 w-24 bg-subtle rounded" />
                  </div>
                </div>
                <div className="h-14 bg-subtle rounded-[10px]" />
                <div className="flex gap-2">
                  <div className="h-6 w-16 bg-subtle rounded-full" />
                  <div className="h-6 w-20 bg-subtle rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : visibleProfiles.length > 0 ? (
          /* POPULATED STATE — Real Opt-In User Case Study Grid (Social Proof 10) */
          <div
            data-testid="social-proof-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {visibleProfiles.map((item) => (
              <article
                key={item.share_slug}
                data-testid={`public-profile-card-${item.share_slug}`}
                className="rounded-[20px] bg-surface border border-line shadow-level-1 hover:shadow-level-2 hover:border-forest-300 transition-all p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  {/* Top Row: Member Monogram Logo + Domain Tag */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-[10px] bg-[#5F4A8B] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                        {getInitials(item.display_name)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-base text-[#28252D] m-0 truncate">
                          {item.display_name}
                        </h3>
                        <p className="text-xs text-[#5F4A8B] font-semibold m-0 truncate">
                          {item.headline}
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-[10.5px] font-mono text-[#575163] shrink-0">
                      {item.industry}
                    </span>
                  </div>

                  {/* Bio / Summary Quote from Real User Profile */}
                  <p className="text-sm text-[#575163] leading-relaxed m-0 line-clamp-3">
                    {item.bio
                      ? item.bio
                      : item.target_role
                      ? `Targeting ${item.target_role}${
                          item.experience_years ? ` · ${item.experience_years} yrs experience` : ""
                        }.`
                      : "Verified Hirevix member sharing public proof-of-skill credentials."}
                  </p>

                  {/* Real Verified Skill Tags */}
                  {item.verified_skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.verified_skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-[8px] bg-[#F7F5F2] border border-[#E6E1EC] text-[11px] font-medium text-[#28252D]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-[#E6E1EC] flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#287A55] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} />
                    {item.evidence_count > 0
                      ? `${item.evidence_count} verified ${
                          item.evidence_count === 1 ? "proof" : "proofs"
                        }`
                      : "Public Passport Active"}
                  </span>

                  <Link
                    href={`/passport/${item.share_slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#5F4A8B] hover:text-[#49376F] no-underline shrink-0"
                  >
                    <span>View Passport</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* TRUTHFUL ZERO-STATE — Zero Synthetic Case Studies Displayed */
          <div
            data-testid="social-proof-empty-state"
            className="rounded-[16px] bg-[#F7F5F2] border border-[#E6E1EC] shadow-level-1 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>Truth-Only Directory Policy Active</span>
              </div>

              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#28252D] m-0">
                No public member passports published yet
              </h3>

              <p className="text-sm sm:text-base text-[#575163] leading-relaxed m-0 max-w-xl">
                To keep every credential authentic, this directory never shows invented case studies or stock company logos. When users create their career profile and enable Public Skill Passport visibility, their verified summary and skill tags appear here automatically in real time.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/career/skill-passport"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-[8px] bg-[#5F4A8B] hover:bg-[#49376F] text-white text-sm font-semibold no-underline transition-colors"
                >
                  <Award className="w-4 h-4" strokeWidth={1.6} />
                  <span>Publish Your Skill Passport</span>
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-[8px] bg-white hover:bg-[#E8DFF0] border border-[#E6E1EC] text-[#28252D] text-sm font-semibold no-underline transition-colors"
                >
                  <UserCheck className="w-4 h-4 text-[#5F4A8B]" strokeWidth={1.6} />
                  <span>Build Real Profile</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[14px] bg-white border border-[#E6E1EC] p-5 text-[#28252D] space-y-3.5 shadow-level-1">
              <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#5F4A8B] font-semibold">
                How Real-Time Profiles Appear
              </div>
              <div className="space-y-2.5 text-xs text-[#575163]">
                <div className="p-3 rounded-[10px] bg-[#F7F5F2] border border-[#E6E1EC]">
                  <div className="font-semibold text-[#28252D]">1. Build Resume &amp; Career Twin</div>
                  <div className="text-[#575163] mt-0.5">
                    Add genuine roles, skills, and attach public project links.
                  </div>
                </div>
                <div className="p-3 rounded-[10px] bg-[#F7F5F2] border border-[#E6E1EC]">
                  <div className="font-semibold text-[#28252D]">2. Toggle Public Passport Visibility</div>
                  <div className="text-[#575163] mt-0.5">
                    Private PII (email &amp; phone) remains strictly hidden.
                  </div>
                </div>
                <div className="p-3 rounded-[10px] bg-[#F7F5F2] border border-[#E6E1EC]">
                  <div className="font-semibold text-[#28252D]">3. Instant Real-Time Sync</div>
                  <div className="text-[#575163] mt-0.5">
                    Opt-in member cards stream straight onto the public directory.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default HomeTestimonials;

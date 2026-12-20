"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import {
  ShieldCheck,
  Award,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Briefcase,
} from "lucide-react";

interface PublicPassportEvidence {
  title: string;
  evidence_type?: string;
  description?: string;
  url?: string;
  trust_level?: string;
  verification_source?: string;
  created_at?: string;
}

interface PublicPassportData {
  display_name: string;
  headline: string;
  bio: string;
  target_role: string;
  custom_links?: { label?: string; url: string }[];
  verified_skills: string[];
  evidence_by_skill: Record<string, PublicPassportEvidence[]>;
}

export default function PublicSkillPassportPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";

  const [passport, setPassport] = useState<PublicPassportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      setError("Invalid skill passport link.");
      return;
    }

    let cancelled = false;
    async function loadPassport() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `/api/career-intelligence/passport/public/${encodeURIComponent(slug)}`
        );
        if (!res.ok) {
          throw new Error(
            res.status === 404
              ? "This Proof-of-Skill Passport is either private or does not exist."
              : "Unable to load this Proof-of-Skill Passport."
          );
        }
        const json = await res.json();
        if (!cancelled) {
          setPassport(json?.data || null);
          if (!json?.data) {
            setError("This Proof-of-Skill Passport is either private or does not exist.");
          }
        }
      } catch (err: any) {
        if (!cancelled) {
          setError(err?.message || "Unable to load this Proof-of-Skill Passport.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadPassport();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return (
    <div className="min-h-screen bg-[#F7F5F2] flex flex-col">
      <MarketingNavbar />
      <main className="flex-1 bg-[#FFFFFF] text-[#575163] pt-10 pb-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7E778B] hover:text-[#5F4A8B] transition-colors no-underline"
          >
            <ArrowLeft size={14} />
            Back to Hirevix.
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#FAF6E8] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8F6F16]">
            <ShieldCheck size={13} />
            Verified Proof-of-Skill Passport
          </span>
        </div>

        {loading && (
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-10 shadow-xs text-center space-y-3">
            <div className="mx-auto w-10 h-10 rounded-full border-2 border-[#5F4A8B] border-t-transparent animate-spin" />
            <p className="text-sm font-medium text-[#7E778B]">
              Verifying candidate Proof-of-Skill credentials...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-10 shadow-xs text-center space-y-5">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center">
              <Award size={22} />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <h1 className="text-2xl font-serif font-bold text-[#28252D]">
                Passport Unavailable
              </h1>
              <p className="text-sm text-[#7E778B] leading-relaxed">{error}</p>
            </div>
            <div className="pt-2">
              <Link
                href="/career-intelligence/passport"
                className="inline-flex items-center gap-2 rounded-xl bg-[#5F4A8B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#392A59] transition-colors no-underline"
              >
                <Sparkles size={15} />
                Build Your Own Skill Passport
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && passport && (
          <div className="space-y-8">
            <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-8 sm:p-10 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8F6F16]">
                    <CheckCircle2 size={14} />
                    Verified Candidate Profile
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#28252D] tracking-tight">
                    {passport.display_name}
                  </h1>
                  <p className="text-base font-medium text-[#575163]">
                    {passport.headline}
                  </p>
                  {passport.target_role && (
                    <div className="inline-flex items-center gap-2 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] px-3 py-1.5 text-xs font-semibold text-[#575163]">
                      <Briefcase size={13} className="text-[#5F4A8B]" />
                      Target Role: {passport.target_role}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl bg-[#E8DFF0]/60 border border-[#5F4A8B]/15 px-5 py-4 text-center shrink-0">
                  <div className="text-2xl font-bold text-[#5F4A8B]">
                    {passport.verified_skills.length}
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#575163]">
                    Verified Skills
                  </div>
                </div>
              </div>

              {passport.bio && (
                <p className="mt-6 pt-6 border-t border-[#E6E1EC] text-sm leading-relaxed text-[#555555]">
                  {passport.bio}
                </p>
              )}

              {passport.custom_links && passport.custom_links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {passport.custom_links.map((linkItem, idx) => (
                    <a
                      key={idx}
                      href={linkItem.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#28252D] hover:border-[#5F4A8B] hover:text-[#5F4A8B] transition-colors no-underline"
                    >
                      <span>{linkItem.label || linkItem.url}</span>
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              )}
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-serif font-bold text-[#28252D]">
                Skill Proof &amp; Verified Artifacts
              </h2>

              {passport.verified_skills.length === 0 ? (
                <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] p-8 text-center text-sm text-[#7E778B]">
                  No public skill artifacts have been published yet.
                </div>
              ) : (
                <div className="grid gap-4">
                  {passport.verified_skills.map((skill) => {
                    const items = passport.evidence_by_skill[skill] || [];
                    return (
                      <div
                        key={skill}
                        className="rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 shadow-2xs space-y-4"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="text-base font-bold text-[#28252D]">
                            {skill}
                          </h3>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F4A8B] bg-[#E8DFF0] px-2.5 py-1 rounded-full">
                            {items.length} {items.length === 1 ? "Artifact" : "Artifacts"}
                          </span>
                        </div>

                        <div className="space-y-3">
                          {items.map((ev, i) => (
                            <div
                              key={i}
                              className="rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                            >
                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-sm font-semibold text-[#28252D]">
                                    {ev.title}
                                  </span>
                                  {ev.trust_level && (
                                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]">
                                      {ev.trust_level}
                                    </span>
                                  )}
                                </div>
                                {ev.description && (
                                  <p className="text-xs text-[#555555] leading-relaxed">
                                    {ev.description}
                                  </p>
                                )}
                                {(ev.verification_source || ev.created_at) && (
                                  <p className="text-[11px] text-[#7E778B]">
                                    {[ev.verification_source, ev.created_at]
                                      .filter(Boolean)
                                      .join(" · ")}
                                  </p>
                                )}
                              </div>

                              {ev.url && (
                                <a
                                  href={ev.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F4A8B] hover:underline shrink-0"
                                >
                                  Inspect Proof
                                  <ExternalLink size={12} />
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
      </main>
      <HirevixFooter />
    </div>
  );
}

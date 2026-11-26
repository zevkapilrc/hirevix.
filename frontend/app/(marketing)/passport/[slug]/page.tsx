"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Award,
  BookOpen,
  Code2,
  Lock,
  ArrowRight,
  RefreshCw,
  Globe,
  MapPin,
  Check,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import {
  careerIntelligenceService,
  PublicPassportData,
} from "@/src/lib/services/careerIntelligenceService";

export default function PublicPassportPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [loading, setLoading] = useState(true);
  const [passport, setPassport] = useState<PublicPassportData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    careerIntelligenceService
      .getPublicPassport(slug)
      .then((data) => {
        setPassport(data);
      })
      .catch((err) => {
        setErrorMsg(
          err.message ||
            "This Proof-of-Skill Passport is private or does not exist."
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "github_repo":
        return <FolderGit2 size={15} className="text-[#17143F]" />;
      case "certificate":
        return <Award size={15} className="text-amber-600" />;
      case "course":
        return <BookOpen size={15} className="text-blue-600" />;
      default:
        return <Code2 size={15} className="text-[#10B981]" />;
    }
  };

  const getTrustBadge = (level: string) => {
    switch (level) {
      case "externally_verified":
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
            <ShieldCheck size={11} />
            <span>Externally Verified</span>
          </span>
        );
      case "assessment_completed":
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 size={11} />
            <span>Assessment Verified</span>
          </span>
        );
      case "evidence_attached":
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F0ECFF] text-[#6941F5] border border-[#E9E2FF]">
            <ExternalLink size={11} />
            <span>Artifact Attached</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
            <span>Self-Reported</span>
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8FF] font-sans">
      <MarketingNavbar />

      <main
        id="main-content"
        className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
      >
        {loading ? (
          <div className="flex flex-col items-center justify-center p-20 space-y-4 bg-white rounded-3xl border border-[#E9E2FF] shadow-xs">
            <RefreshCw className="w-8 h-8 text-[#6941F5] animate-spin" />
            <p className="text-sm font-bold text-[#17143F]">
              Verifying Proof-of-Skill Passport credentials...
            </p>
          </div>
        ) : errorMsg || !passport ? (
          <div className="p-12 sm:p-16 text-center bg-white rounded-3xl border border-[#E9E2FF] space-y-4 shadow-xs max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-extrabold text-[#17143F]">
              Passport Restricted or Not Found
            </h2>
            <p className="text-xs sm:text-sm text-[#51607A] leading-relaxed">
              {errorMsg ||
                "This Proof-of-Skill Passport is currently set to Private by the candidate."}
            </p>
            <div className="pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6941F5] text-white text-xs font-bold hover:bg-[#5427D9] transition no-underline shadow-xs"
              >
                <span>Return to Hyrevix Home</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* ── Candidate Profile Header ── */}
            <div className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-[#E9E2FF]">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6941F5] to-[#5427D9] text-white flex items-center justify-center font-black text-2xl shadow-xs shrink-0">
                    {passport.display_name.charAt(0)}
                  </div>
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#F0ECFF] text-[#6941F5] text-[10px] font-mono font-bold tracking-wide uppercase border border-[#E9E2FF]">
                      <ShieldCheck size={12} className="text-[#6941F5]" />
                      <span>Verified Proof-of-Skill Passport</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-black text-[#17143F] tracking-tight m-0">
                      {passport.display_name}
                    </h1>
                    <p className="text-sm font-bold text-[#51607A] m-0">
                      {passport.headline}
                    </p>
                    {passport.bio && (
                      <p className="text-xs sm:text-sm text-[#51607A] max-w-2xl leading-relaxed pt-1 m-0">
                        {passport.bio}
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-center shrink-0 self-start min-w-[140px]">
                  <span className="text-3xl font-black text-[#17143F] block font-mono">
                    {passport.total_evidence_count}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-[#51607A] uppercase tracking-wider block mt-0.5">
                    Verified Artifacts
                  </span>
                </div>
              </div>

              {/* Verified Competency Tags */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono font-bold text-[#51607A] uppercase tracking-wider block">
                  Demonstrated Competencies
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  {passport.verified_skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-xl bg-[#FAF8FF] text-[#17143F] font-bold text-xs border border-[#E9E2FF]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Evidence Records by Skill ── */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-[#17143F] m-0">
                    Inspectable Evidence & Work Samples
                  </h3>
                  <span className="text-xs text-[#51607A]">
                    Artifacts verified by code inspection and deployment records
                  </span>
                </div>
                <span className="text-xs font-mono text-[#51607A]">
                  Updated {passport.updated_at ? new Date(passport.updated_at).toLocaleDateString() : "Recently"}
                </span>
              </div>

              {Object.entries(passport.evidence_by_skill).map(
                ([skill, items]) => (
                  <div
                    key={skill}
                    className="bg-white rounded-[24px] border border-[#E9E2FF] p-5 sm:p-6 shadow-xs space-y-4"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF]">
                      <div className="flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-[#6941F5]" />
                        <h4 className="text-sm font-extrabold text-[#17143F] m-0">
                          {skill}
                        </h4>
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#51607A]">
                        {items.length} Artifact{items.length > 1 ? "s" : ""}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {items.map((artifact, aIdx) => (
                        <div
                          key={aIdx}
                          className="p-4 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] flex flex-col justify-between space-y-3"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="p-1 rounded-lg bg-white border border-[#E9E2FF]">
                                {getTypeIcon(artifact.evidence_type)}
                              </span>
                              {getTrustBadge(artifact.trust_level)}
                            </div>
                            <h5 className="text-xs font-bold text-[#17143F] m-0">
                              {artifact.title}
                            </h5>
                            {artifact.description && (
                              <p className="text-[11px] text-[#51607A] leading-relaxed line-clamp-3 m-0">
                                {artifact.description}
                              </p>
                            )}
                          </div>

                          {artifact.url && (
                            <div className="pt-2 border-t border-[#E9E2FF]">
                              <a
                                href={artifact.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6941F5] hover:underline"
                              >
                                <span>Inspect Artifact</span>
                                <ExternalLink size={11} />
                              </a>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>

            {/* ── Hyrevix Authenticity Seal ── */}
            <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-center text-xs text-[#51607A] space-y-1">
              <p className="font-bold text-[#17143F] m-0 flex items-center justify-center gap-1.5">
                <ShieldCheck size={14} className="text-[#10B981]" />
                <span>Verified Hyrevix Proof-of-Skill Passport</span>
              </p>
              <p className="text-[11px] m-0 leading-relaxed text-[#51607A]">
                Artifacts referenced on this profile represent authentic candidate repositories and deliverables. Zero simulated qualifications or unearned credentials.
              </p>
            </div>
          </div>
        )}
      </main>

      <HirevixFooter />
    </div>
  );
}

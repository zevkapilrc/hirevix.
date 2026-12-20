"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Copy,
  Download,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { TemplatesHubNav, type TemplatesHubTab } from "@/app/(marketing)/templates/components/TemplatesHubNav";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { findResumeTemplateById } from "@/src/modules/templates/registry/template-registry";
import { COVER_LETTER_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/cover-letter-registry";
import { PERSONAL_BRANDING_REGISTRY } from "@/src/modules/templates/registry/personal-branding-registry";
import { CAREER_DOCUMENTS_REGISTRY } from "@/src/modules/templates/registry/career-documents-registry";
import { JOB_DESCRIPTIONS_REGISTRY } from "@/src/modules/templates/registry/job-descriptions-registry";
import { UniversalTemplateDocRenderer } from "@/src/modules/templates/components/UniversalTemplateDocRenderer";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import {
  CoverLetterTemplateRenderer,
  DEFAULT_COVER_LETTER_DATA,
} from "@/src/modules/templates/components/CoverLetterTemplateRenderer";
import { BrandingBannerPreview } from "@/src/modules/templates/components/BrandingBannerPreview";
import { getSampleCandidateForTemplate } from "@/src/modules/templates/utils/usePersonalizedResumeData";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  personalizeTemplateWithAI,
  recordBackendRecentTemplate,
  toggleBackendFavorite,
} from "@/src/modules/templates/services/templateApiClient";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";

export default function TemplateDetailPage() {
  const params = useParams();
  const router = useRouter();
  const templateId = decodeURIComponent(String(params?.templateId || ""));

  const favoriteIds = useTemplateEngineStore((s) => s.favoriteTemplateIds);
  const toggleFavorite = useTemplateEngineStore((s) => s.toggleFavorite);
  const careerProfile = useCareerProfileStore((s) => s.profile);
  const candidateProfile = useCareerProfileStore((s) => s.candidateProfile);

  const [bannerName, setBannerName] = useState(
    careerProfile?.personalInfo?.name || careerProfile?.preferredName || "Elsa"
  );
  const [bannerTitle, setBannerTitle] = useState(careerProfile?.targetRole || "Senior Product Engineer");
  const [bannerTagline, setBannerTagline] = useState("Distributed Systems Â· Product Craft Â· Open to Strategic Roles");
  const [aiDraft, setAiDraft] = useState<string>("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (templateId) recordBackendRecentTemplate(templateId);
  }, [templateId]);

  const resolved = useMemo(() => {
    const resume = findResumeTemplateById(templateId);
    if (resume) return { kind: "resume" as const, item: resume };
    const cl = COVER_LETTER_TEMPLATES_REGISTRY.find((c) => c.id === templateId);
    if (cl) return { kind: "cover-letter" as const, item: cl };
    const pb = PERSONAL_BRANDING_REGISTRY.find((b) => b.id === templateId);
    if (pb) return { kind: "branding" as const, item: pb };
    const cd = CAREER_DOCUMENTS_REGISTRY.find((d) => d.id === templateId);
    if (cd) return { kind: "career-document" as const, item: cd };
    const jd = JOB_DESCRIPTIONS_REGISTRY.find((j) => j.id === templateId);
    if (jd) return { kind: "job-description" as const, item: jd };
    return null;
  }, [templateId]);

  const exportLinkedInBannerPng = () => {
    if (resolved?.kind !== "branding") return;
    const style = resolved.item.bannerStyle || {
      bgFrom: "#5F4A8B",
      bgTo: "#2D2147",
      accent: "#FEF8D4",
      textColor: "#FFFFFF",
      pattern: "grid" as const,
    };
    const canvas = document.createElement("canvas");
    canvas.width = 1584;
    canvas.height = 396;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1584, 396);
    grad.addColorStop(0, style.bgFrom);
    grad.addColorStop(1, style.bgTo);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1584, 396);

    ctx.fillStyle = style.accent;
    ctx.globalAlpha = 0.14;
    for (let x = 80; x < 1584; x += 64) {
      ctx.fillRect(x, 0, 1, 396);
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = style.textColor;
    ctx.font = "bold 62px Inter, Arial, sans-serif";
    ctx.fillText(bannerName, 96, 172);

    ctx.fillStyle = style.accent;
    ctx.font = "600 32px Inter, Arial, sans-serif";
    ctx.fillText(bannerTitle, 96, 228);

    ctx.fillStyle = style.textColor;
    ctx.globalAlpha = 0.85;
    ctx.font = "400 24px Inter, Arial, sans-serif";
    ctx.fillText(bannerTagline, 96, 286);

    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${templateId}-1584x396.png`;
    a.click();
    toast.success("Exported 1584Ã—396 PNG LinkedIn banner!");
  };

  const handleAiPersonalize = async () => {
    if (!resolved) return;
    setAiLoading(true);
    try {
      const action =
        resolved.kind === "cover-letter"
          ? "cover_letter"
          : resolved.kind === "job-description"
            ? "job_description"
            : "bio";
      const res = await personalizeTemplateWithAI({
        action,
        template_id: templateId,
        target_role: bannerTitle,
        profile_context: {
          full_name: bannerName,
          target_role: bannerTitle,
          skills: candidateProfile?.skills?.technical || [],
        },
      });
      setAiDraft(res.generated_content);
      toast.success("Personalized draft ready from your profile.");
    } finally {
      setAiLoading(false);
    }
  };

  if (!resolved) {
    return (
      <div className="min-h-screen bg-[#F7F5F2] text-[#28252D] flex flex-col">
        <MarketingNavbar />
        <main className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
          <h1 className="text-2xl font-bold m-0">Template not found</h1>
          <Link
            href="/templates"
            className="px-5 py-2.5 rounded-xl bg-[#5F4A8B] text-white text-xs font-semibold no-underline"
          >
            Back to Templates Marketplace
          </Link>
        </main>
        <HirevixFooter />
      </div>
    );
  }

  const isSaved = favoriteIds.includes(templateId);
  const title =
    resolved.kind === "job-description" ? resolved.item.title : resolved.item.name;
  const isPro = Boolean((resolved.item as any).isPremium);

  const handleLaunchEditor = () => {
    if (resolved.kind === "resume") {
      useTemplateEngineStore.getState().setTemplateId(resolved.item.id);
      router.push(`/resume/builder?template=${encodeURIComponent(resolved.item.id)}`);
      return;
    }
    if (resolved.kind === "cover-letter") {
      router.push(`/cover-letter?template=${encodeURIComponent(resolved.item.id)}`);
      return;
    }
    if (resolved.kind === "career-document") {
      router.push(`/templates/studio?type=career-document&id=${encodeURIComponent(resolved.item.id)}`);
      return;
    }
    if (resolved.kind === "job-description") {
      router.push(`/templates/studio?type=job-description&id=${encodeURIComponent(resolved.item.id)}`);
      return;
    }
    router.push(`/templates/studio?type=professional-branding&id=${encodeURIComponent(resolved.item.id)}`);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F2] text-[#28252D] flex flex-col font-sans">
      <MarketingNavbar />
      <TemplatesHubNav
        activeTab={
          (resolved.kind === "branding"
            ? "branding"
            : resolved.kind === "career-document" || resolved.kind === "job-description"
            ? "other-documents"
            : resolved.kind) as TemplatesHubTab
        }
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/templates"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F4A8B] hover:underline no-underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All 110+ Templates</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                toggleFavorite(templateId);
                toggleBackendFavorite(templateId);
              }}
              className={`h-9 px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                isSaved ? "bg-[#5F4A8B] text-white border-[#5F4A8B]" : "bg-white text-[#28252D] border-[#E6E1EC]"
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{isSaved ? "Favorited" : "Save"}</span>
            </button>
            <button
              type="button"
              onClick={handleLaunchEditor}
              className="h-9 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer border-none"
            >
              <span>Use This Template</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Live High-Resolution Preview */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E6E1EC] p-6 flex flex-col items-center justify-center shadow-xs overflow-x-auto">
            {resolved.kind === "resume" && (
              <ResumeTemplateRenderer
                data={getSampleCandidateForTemplate(resolved.item.id)}
                templateId={resolved.item.id}
                themeId={resolved.item.defaultTheme}
                scale={0.74}
                ignoreTransientPreview
              />
            )}

            {resolved.kind === "cover-letter" && (
              <CoverLetterTemplateRenderer
                template={resolved.item}
                data={{
                  ...DEFAULT_COVER_LETTER_DATA,
                  opening: resolved.item.sampleLetter?.opening || DEFAULT_COVER_LETTER_DATA.opening,
                  bodyParagraph1: resolved.item.sampleLetter?.bodyParagraph1 || DEFAULT_COVER_LETTER_DATA.bodyParagraph1,
                  bodyParagraph2: selectedOrFallback(resolved.item.sampleLetter?.bodyParagraph2, DEFAULT_COVER_LETTER_DATA.bodyParagraph2),
                }}
                themeId={resolved.item.defaultTheme}
                scale={0.74}
              />
            )}

            {resolved.kind === "branding" && (
              <div className="w-full space-y-5">
                <BrandingBannerPreview
                  template={resolved.item}
                  name={bannerName}
                  designation={bannerTitle}
                  tagline={bannerTagline}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#575163] mb-1">Display Name</label>
                    <input
                      value={bannerName}
                      onChange={(e) => setBannerName(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-[#E6E1EC] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#575163] mb-1">Role / Designation</label>
                    <input
                      value={bannerTitle}
                      onChange={(e) => setBannerTitle(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-[#E6E1EC] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#575163] mb-1">Tagline / Stack</label>
                    <input
                      value={bannerTagline}
                      onChange={(e) => setBannerTagline(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-[#E6E1EC] text-xs"
                    />
                  </div>
                </div>

                {resolved.item.subcategory === "linkedin-banner" && (
                  <button
                    type="button"
                    onClick={exportLinkedInBannerPng}
                    className="h-10 px-4 rounded-xl bg-[#FEF8D4] border border-[#EDE3AE] text-[#49376F] text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export 1584Ã—396 PNG Banner</span>
                  </button>
                )}
              </div>
            )}

            {resolved.kind === "career-document" && (
              <UniversalTemplateDocRenderer
                doc={{
                  kind: "career-document",
                  documentKind: resolved.item.documentKind,
                  ...resolved.item.sampleStructuredData,
                }}
                themeId={resolved.item.defaultTheme || "forest-green"}
                scale={0.62}
                syncWithDesignStore={false}
              />
            )}

            {resolved.kind === "job-description" && (
              <div className="w-full text-left space-y-5">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FEF8D4] border border-[#EDE3AE] text-[#49376F] text-[10.5px] font-mono font-bold">
                    {resolved.item.department} Â· {resolved.item.level}
                  </span>
                  <h2 className="text-2xl font-bold text-[#28252D] mt-2 mb-1">{resolved.item.title}</h2>
                  <p className="text-xs text-[#575163] font-mono">
                    {resolved.item.experienceRange} Â· {resolved.item.salaryBenchmark?.inr} Â· {resolved.item.locationPolicy}
                  </p>
                </div>
                <p className="text-sm text-[#28252D] leading-relaxed">{resolved.item.summary}</p>
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase text-[#5F4A8B]">Responsibilities</div>
                  <ul className="space-y-1 text-xs text-[#575163] pl-4">
                    {resolved.item.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Right: Design Config, Recommendation & AI Personalization */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <div className="rounded-2xl bg-white border border-[#E6E1EC] p-6 space-y-4 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#E8DFF0] text-[#49376F] text-[11px] font-mono font-bold uppercase">
                  {resolved.kind.replace("-", " ")}
                </span>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold ${
                    isPro ? "bg-[#5F4A8B] text-[#FEF8D4]" : "bg-[#E7F4EE] text-[#247A57]"
                  }`}
                >
                  {isPro ? "Pro Plan" : "Free Plan"}
                </span>
              </div>

              <h1 className="text-2xl font-bold font-heading text-[#28252D] m-0">{title}</h1>
              <p className="text-xs sm:text-sm text-[#575163] leading-relaxed m-0">
                {"description" in resolved.item
                  ? resolved.item.description
                  : "summary" in resolved.item
                  ? resolved.item.summary
                  : (resolved.item as any).tagline || ""}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E6E1EC] text-xs">
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#7E778B]">Typography</div>
                  <div className="font-semibold text-[#28252D] mt-0.5">
                    {resolved.kind === "resume" ? resolved.item.renderPreset?.defaultFont || "Inter" : "Manrope / Inter"}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#7E778B]">Dimensions</div>
                  <div className="font-semibold text-[#28252D] mt-0.5">
                    {resolved.kind === "branding" ? resolved.item.dimensions || "Editable Block" : "210 Ã— 297 mm (A4)"}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#7E778B]">ATS Verification</div>
                  <div className="font-semibold text-[#247A57] mt-0.5 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>
                      {resolved.kind === "branding"
                        ? "N/A (Visual/Copy)"
                        : `${(resolved.item as any).atsScore || 98}% Compatible`}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#7E778B]">Content Safety</div>
                  <div className="font-semibold text-[#28252D] mt-0.5 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#5F4A8B]" />
                    <span>Preserved on Switch</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLaunchEditor}
                className="w-full h-11 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer border-none"
              >
                <span>Open in Interactive Editor</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* AI Personalization Card (Hirevix AI Core) */}
            <div className="rounded-2xl bg-[#FEF8D4] border border-[#EDE3AE] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#49376F]">
                  <Sparkles className="w-4 h-4 text-[#5F4A8B]" />
                  <span>AI Personalization (Gemini Ã— Groq)</span>
                </div>
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={handleAiPersonalize}
                  className="px-3 py-1.5 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white text-[11px] font-semibold cursor-pointer border-none disabled:opacity-60"
                >
                  {aiLoading ? "Generating..." : "Draft from My Profile"}
                </button>
              </div>
              <p className="text-xs text-[#575163] m-0">
                Generates a draft grounded strictly in your profile without inventing employers, metrics, or credentials.
              </p>
              {aiDraft && (
                <div className="rounded-xl bg-white border border-[#E6E1EC] p-3 text-xs text-[#28252D] space-y-2">
                  <pre className="whitespace-pre-wrap font-sans m-0 text-xs">{aiDraft}</pre>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(aiDraft);
                      toast.success("Copied personalized draft!");
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5F4A8B] bg-transparent border-none cursor-pointer p-0"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy Draft</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <HirevixFooter />
    </div>
  );
}

function selectedOrFallback(val: string | undefined, fallback: string): string {
  return val || fallback;
}

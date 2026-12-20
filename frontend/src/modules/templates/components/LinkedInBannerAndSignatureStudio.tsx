"use client";

import React, { useState, useMemo } from "react";
import { Check, Copy, Download, Mail, Sparkles } from "lucide-react";
import { PERSONAL_BRANDING_REGISTRY } from "../registry/personal-branding-registry";
import { BrandingBannerPreview } from "./BrandingBannerPreview";
import { personalizeTemplateWithAI } from "../services/templateApiClient";

interface StudioProps {
  defaultName?: string;
  defaultRole?: string;
  defaultLocation?: string;
  skills?: string[];
}

export function LinkedInBannerAndSignatureStudio({
  defaultName = "Arjun Sharma",
  defaultRole = "Senior Systems & Backend Engineer",
  defaultLocation = "Bengaluru, KA",
  skills = ["Distributed Systems", "Go", "TypeScript", "PostgreSQL"],
}: StudioProps) {
  const bannerTemplates = useMemo(
    () => PERSONAL_BRANDING_REGISTRY.filter((t) => t.subcategory === "linkedin-banner"),
    []
  );

  const [selectedBannerId, setSelectedBannerId] = useState(
    bannerTemplates[0]?.id || "pb-linkedin-personal-banner"
  );
  const [name, setName] = useState(defaultName);
  const [designation, setDesignation] = useState(defaultRole);
  const [tagline, setTagline] = useState(`${skills.slice(0, 3).join(" · ")} · ${defaultLocation}`);
  const [email, setEmail] = useState("arjun.sharma@hirevix.ai");
  const [website, setWebsite] = useState("hirevix.ai/in/arjun");
  const [copiedSig, setCopiedSig] = useState(false);
  const [aiStatus, setAiStatus] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const activeTemplate = useMemo(
    () => bannerTemplates.find((t) => t.id === selectedBannerId) || bannerTemplates[0],
    [bannerTemplates, selectedBannerId]
  );

  const exportBannerPng = () => {
    if (!activeTemplate) return;
    const style = activeTemplate.bannerStyle || {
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
    for (let x = 96; x < 1584; x += 64) {
      ctx.fillRect(x, 0, 1, 396);
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = style.textColor;
    ctx.font = "bold 62px Inter, Arial, sans-serif";
    ctx.fillText(name, 96, 174);

    ctx.fillStyle = style.accent;
    ctx.font = "600 32px Inter, Arial, sans-serif";
    ctx.fillText(designation, 96, 232);

    ctx.fillStyle = style.textColor;
    ctx.globalAlpha = 0.85;
    ctx.font = "400 24px Inter, Arial, sans-serif";
    ctx.fillText(tagline, 96, 288);

    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeTemplate.id}-1584x396.png`;
    a.click();
  };

  const emailSignatureHtml = `<table cellpadding="0" cellspacing="0" style="font-family:Inter,Arial,sans-serif;color:#28252D;border-left:4px solid #5F4A8B;padding-left:14px;">
  <tr><td style="font-size:15px;font-weight:700;">${name}</td></tr>
  <tr><td style="font-size:13px;font-weight:600;color:#5F4A8B;">${designation}</td></tr>
  <tr><td style="font-size:12px;color:#575163;padding-top:4px;">${email} &bull; ${website}</td></tr>
</table>`;

  const handleCopySignatureHtml = () => {
    navigator.clipboard?.writeText(emailSignatureHtml);
    setCopiedSig(true);
    setTimeout(() => setCopiedSig(false), 2000);
  };

  const handleAiTagline = async () => {
    setAiLoading(true);
    setAiStatus(null);
    try {
      const res = await personalizeTemplateWithAI({
        action: "linkedin_headline",
        template_id: selectedBannerId,
        target_role: designation,
        profile_context: { full_name: name, target_role: designation, skills },
      });
      setTagline(res.generated_content.slice(0, 120));
      setAiStatus(res.rationale);
    } finally {
      setAiLoading(false);
    }
  };

  if (!activeTemplate) return null;

  return (
    <section className="mb-10 rounded-[24px] bg-white border border-[#E6E1EC] p-6 sm:p-8 shadow-xs text-left space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6E1EC] pb-4">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FEF8D4] border border-[#EDE3AE] text-[#49376F] text-[10.5px] font-mono font-bold uppercase tracking-wider mb-1">
            Interactive Canvas · 1584 × 396 px + HTML Signature
          </span>
          <h2 className="text-xl font-bold font-heading text-[#28252D] m-0">
            LinkedIn Banner &amp; Email Signature Studio
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={aiLoading}
            onClick={handleAiTagline}
            className="h-9 px-3.5 rounded-xl bg-[#FEF8D4] hover:bg-white border border-[#EDE3AE] text-[#49376F] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#5F4A8B]" />
            <span>{aiLoading ? "Drafting..." : "AI Refine Tagline"}</span>
          </button>
          <button
            type="button"
            onClick={exportBannerPng}
            className="h-9 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer border-none"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export 1584×396 PNG</span>
          </button>
        </div>
      </div>

      {/* Live 1584x396 Banner Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-3">
          <BrandingBannerPreview
            template={activeTemplate}
            name={name}
            designation={designation}
            tagline={tagline}
            email={email}
          />
          <div className="flex flex-wrap items-center gap-1.5">
            {bannerTemplates.map((bt) => (
              <button
                key={bt.id}
                type="button"
                onClick={() => setSelectedBannerId(bt.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer border transition-colors ${
                  bt.id === selectedBannerId
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                    : "bg-[#F7F5F2] text-[#575163] border-[#E6E1EC] hover:text-[#28252D]"
                }`}
              >
                {bt.name.replace(" Banner", "")}
              </button>
            ))}
          </div>
          {aiStatus && <p className="text-[11px] text-[#5F4A8B] m-0">{aiStatus}</p>}
        </div>

        <div className="lg:col-span-4 space-y-3 bg-[#F7F5F2] p-4 rounded-xl border border-[#E6E1EC]">
          <div>
            <label className="block text-[11px] font-semibold text-[#28252D] mb-1">Full Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-[#E6E1EC] bg-white text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#28252D] mb-1">Designation / Target Role</label>
            <input
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-[#E6E1EC] bg-white text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#28252D] mb-1">Headline Tagline</label>
            <input
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-[#E6E1EC] bg-white text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-semibold text-[#28252D] mb-1">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-[#E6E1EC] bg-white text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#28252D] mb-1">Website / Profile</label>
              <input
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-[#E6E1EC] bg-white text-xs"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-[#E6E1EC] flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#28252D]">
              <Mail className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>Email Signature HTML</span>
            </div>
            <button
              type="button"
              onClick={handleCopySignatureHtml}
              className="px-2.5 py-1 rounded-lg bg-white border border-[#E6E1EC] hover:border-[#5F4A8B] text-[11px] font-semibold text-[#5F4A8B] inline-flex items-center gap-1 cursor-pointer"
            >
              {copiedSig ? <Check className="w-3 h-3 text-[#247A57]" /> : <Copy className="w-3 h-3" />}
              <span>{copiedSig ? "Copied HTML" : "Copy HTML"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Share2,
  Copy,
  Check,
  Download,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Briefcase,
  ExternalLink,
  Layers,
} from "lucide-react";
import { ToolsHubNav } from "./ToolsHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export function LinkedInSummaryWorkspace() {
  const [name, setName] = useState("Arjun Sharma");
  const [location, setLocation] = useState("Bengaluru, India");
  const [role, setRole] = useState("Staff Frontend & Design Systems Engineer");
  const [achievements, setAchievements] = useState(
    "Led enterprise design system serving 40+ engineering teams; reduced production build times by 45%; mentored 8 junior and mid-level engineers."
  );
  const [stack, setStack] = useState(
    "TypeScript, React 18, Next.js, Design Tokens, Micro-frontends, Playwright, CI/CD"
  );
  const [voice, setVoice] = useState<"authoritative" | "builder" | "student">("authoritative");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const synthesized = useMemo(() => {
    const headline =
      voice === "authoritative"
        ? `${role} | Architecture, Web Performance & Developer Velocity | Scaled Systems Across 40+ Teams`
        : voice === "builder"
        ? `${role} | Turning Ambiguous Product Ideas into High-Reliability Production Software | ${stack.split(",").slice(0, 3).join(" · ")}`
        : `${role} | Full-Stack Engineering & Systems Foundations | Built Production Applications in ${stack.split(",").slice(0, 3).join(" & ")}`;

    const introParagraph =
      voice === "authoritative"
        ? `${role} specializing in durable software architecture, system performance, and high-leverage developer velocity.`
        : voice === "builder"
        ? `Product-minded ${role} focused on rapid zero-to-one execution, user-centric design systems, and resilient customer interfaces.`
        : `Software engineer focused on reliable backend services, clean client architectures, and practical problem-solving through code.`;

    const achievementParagraph =
      voice === "authoritative"
        ? `Over the past several years, my work has centered on measurable infrastructure impact: ${achievements} I focus on establishing explicit architectural boundaries, predictable latency guarantees, and strict automated quality gates across customer-facing applications.`
        : voice === "builder"
        ? `Key highlights from recent builds include: ${achievements} I enjoy partnering directly with product managers and designers to ship cohesive software without unnecessary complexity.`
        : `Recent engineering work includes: ${achievements} I approach every problem with curiosity, thorough testing, and a strong bias toward maintainable code.`;

    const aboutText = `${introParagraph}\n\n${achievementParagraph}\n\nCore Technical Stack:\n${stack}\n\nAlways open to connecting with fellow engineers, technical leads, and engineering managers building durable developer tooling and high-scale platforms.`;

    return {
      headline,
      aboutText,
    };
  }, [role, achievements, stack, voice]);

  const handleCopy = (text: string, key: string) => {
    setCopiedKey(key);
    navigator.clipboard?.writeText(text);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadKit = () => {
    const content = `LINKEDIN PROFILE OPTIMIZATION KIT — ${name}\n========================================\n\nHEADLINE (${synthesized.headline.length}/220 chars):\n${synthesized.headline}\n\nABOUT SECTION:\n${synthesized.aboutText}\n`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `linkedin-profile-kit-${name.toLowerCase().replace(/\s+/g, "-")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-white text-[#17143F] flex flex-col font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      {/* Unified Tools Navigation Hub */}
      <ToolsHubNav activeTab="branding" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* ── Page Header Strip ── */}
        <section className="relative isolate overflow-hidden rounded-[24px] bg-white border border-[#E9E2FF] p-6 sm:p-8 shadow-xs mb-8 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold mb-2">
                <span className="w-2 h-2 rounded-full bg-[#6941F5]" />
                <span>Professional Branding &amp; LinkedIn SEO</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#17143F] tracking-tight m-0">
                LinkedIn Headline &amp; About Narrative Studio
              </h1>
              <p className="text-xs sm:text-sm text-[#51607A] mt-1 max-w-2xl leading-relaxed m-0">
                Format your verifiable career highlights into a recruiter-discoverable LinkedIn headline and 3-part narrative About section without corporate buzzwords.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/templates/professional-branding"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shadow-xs transition-all no-underline"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Full Branding Studio</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ── Interactive Editor Split ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          {/* Left Configuration Inputs (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-4">
              <h2 className="text-base font-bold text-[#17143F] m-0">
                Configure Profile Narrative
              </h2>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#17143F] mb-1">
                    Full Name:
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#17143F] mb-1">
                    Location:
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#17143F] mb-1">
                  Primary Role Focus:
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 transition-all"
                  placeholder="e.g. Staff Frontend Engineer"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#17143F] mb-1">
                  Top 2–3 Quantifiable Accomplishments:
                </label>
                <textarea
                  rows={4}
                  value={achievements}
                  onChange={(e) => setAchievements(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 transition-all"
                  placeholder="e.g. Scaled platform to 2M MAU; reduced p99 latency by 120ms..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#17143F] mb-1">
                  Core Technical Stack (Search Indexed):
                </label>
                <input
                  type="text"
                  value={stack}
                  onChange={(e) => setStack(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#17143F] mb-1.5">
                  Narrative Voice Archetype:
                </label>
                <div className="grid grid-cols-1 gap-1.5">
                  {[
                    { id: "authoritative", label: "Authoritative & Metric-Driven (Senior / Staff IC)" },
                    { id: "builder", label: "Product-Minded Builder & 0-to-1 Execution" },
                    { id: "student", label: "High-Trajectory Student / Recent Graduate" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setVoice(item.id as any)}
                      className={`text-left px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                        voice === item.id
                          ? "bg-[#F0ECFF] text-[#6941F5] font-semibold border border-[#6941F5]/30"
                          : "bg-[#FAF8FF] text-[#51607A] hover:bg-white border border-[#E9E2FF]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleDownloadKit}
                  className="w-full py-2.5 px-4 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download LinkedIn Profile Kit (.txt)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Live Preview & Copy Controls (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Simulated Profile Card Preview */}
            <div className="rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs overflow-hidden">
              {/* Top Minimal Banner */}
              <div className="h-24 bg-gradient-to-r from-[#17143F] via-[#5427D9] to-[#6941F5] relative">
                <div className="absolute right-4 top-4 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-xs text-[10px] font-mono text-white font-semibold">
                  Desktop Profile Preview
                </div>
              </div>

              <div className="px-6 pb-6 relative">
                {/* Avatar Circle */}
                <div className="w-20 h-20 rounded-full bg-[#FAF8FF] border-4 border-white shadow-sm -mt-10 flex items-center justify-center text-xl font-bold text-[#6941F5] mb-3">
                  {initials || "CA"}
                </div>

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-[#17143F] m-0">
                      {name || "Candidate Name"}
                    </h3>
                    <p className="text-xs font-medium text-[#17143F] mt-1 leading-snug max-w-xl m-0">
                      {synthesized.headline}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-[#51607A] mt-2">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#6941F5]" />
                        {location}
                      </span>
                      <span>·</span>
                      <span className="text-[#6941F5] font-semibold">500+ connections</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Headline Copy Card */}
            <div className="p-5 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#17143F] uppercase tracking-wider font-mono block">
                    Recruiter Search-Indexed Headline
                  </span>
                  <span className="text-[11px] text-[#51607A]">
                    {synthesized.headline.length} / 220 characters limit
                  </span>
                </div>
                <button
                  onClick={() => handleCopy(synthesized.headline, "headline")}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-xs font-semibold text-[#6941F5] transition-all cursor-pointer"
                >
                  {copiedKey === "headline" ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                  <span>{copiedKey === "headline" ? "Copied" : "Copy Headline"}</span>
                </button>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-medium text-[#17143F]">
                {synthesized.headline}
              </div>
            </div>

            {/* Full About Section Copy Card */}
            <div className="p-5 rounded-[20px] bg-white border border-[#E9E2FF] shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#17143F] uppercase tracking-wider font-mono block">
                    Structured &ldquo;About&rdquo; Narrative
                  </span>
                  <span className="text-[11px] text-[#51607A]">
                    {synthesized.aboutText.split(/\s+/).length} words · Zero corporate clichés
                  </span>
                </div>
                <button
                  onClick={() => handleCopy(synthesized.aboutText, "about")}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-xs font-semibold text-[#6941F5] transition-all cursor-pointer"
                >
                  {copiedKey === "about" ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                  <span>{copiedKey === "about" ? "Copied" : "Copy About"}</span>
                </button>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs text-[#17143F] leading-relaxed whitespace-pre-wrap font-sans">
                {synthesized.aboutText}
              </div>

              <div className="flex items-center gap-2 text-xs text-[#51607A] pt-1">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span>Includes domain keywords indexed by LinkedIn Recruiter search filters.</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
export default LinkedInSummaryWorkspace;


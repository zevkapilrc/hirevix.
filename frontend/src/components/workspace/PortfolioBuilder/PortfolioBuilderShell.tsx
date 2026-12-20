"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe, Code2, Palette, BarChart3, Brain, Briefcase,
  ExternalLink, Download, RefreshCw,
  ArrowRight, CheckCircle2, Sparkles, Copy, Check
} from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import toast from "react-hot-toast";

type Archetype = "developer" | "designer" | "marketing" | "data-science" | "ai" | "business";

const ARCHETYPES: { id: Archetype; label: string; icon: React.ElementType; color: string; desc: string; templates: number }[] = [
  { id: "developer",    label: "Developer",    icon: Code2,     color: "#0284C7", desc: "Clean, technical portfolio showcasing architecture, GitHub, and full-stack projects", templates: 12 },
  { id: "designer",     label: "Designer",     icon: Palette,   color: "#DB2777", desc: "Visual-first portfolio highlighting design systems, typography, and case studies",    templates: 10 },
  { id: "marketing",    label: "Marketing",    icon: BarChart3, color: "#D97706", desc: "Results-driven portfolio with campaign growth metrics, ROI, and reach statistics",   templates: 8  },
  { id: "data-science", label: "Data Science", icon: Brain,     color: "#5F4A8B", desc: "Technical portfolio emphasizing ML models, data pipelines, and analytical findings",  templates: 9  },
  { id: "ai",           label: "AI / ML",      icon: Sparkles,  color: "#000000", desc: "Research-forward portfolio with neural architectures, inference demos, and papers",   templates: 7  },
  { id: "business",     label: "Executive",    icon: Briefcase, color: "#10B981", desc: "Strategic portfolio with executive leadership, P&L management, and case studies",     templates: 11 },
];

const PORTFOLIO_SECTIONS = [
  { label: "Hero / Introduction",      enabled: true,  required: true  },
  { label: "Featured Projects",        enabled: true,  required: true  },
  { label: "Skills & Technologies",    enabled: true,  required: false },
  { label: "Work Experience Timeline", enabled: true,  required: false },
  { label: "Education & Credentials",  enabled: true,  required: false },
  { label: "Contact Information",      enabled: true,  required: false },
];

export function PortfolioBuilderShell() {
  const { resumeData } = useResume();
  const [selectedArchetype, setSelectedArchetype] = useState<Archetype>("developer");
  const [sections, setSections] = useState(PORTFOLIO_SECTIONS);
  const [step, setStep] = useState<"choose" | "customize" | "preview">("choose");
  const [deploying, setDeploying] = useState(false);
  const [deployed, setDeployed] = useState(false);
  const [liveUrl, setLiveUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const candidateName = resumeData?.personalInfo?.fullName || "Candidate Portfolio";
  const candidateRole = resumeData?.personalInfo?.role || "Professional";
  const candidateSummary = resumeData?.summary || "";
  const candidateEmail = resumeData?.personalInfo?.email || "";
  const candidatePhone = resumeData?.personalInfo?.phone || "";
  const candidateLocation = resumeData?.personalInfo?.location || "";

  const toggleSection = (index: number) => {
    if (sections[index].required) return;
    setSections(prev => prev.map((s, i) => i === index ? { ...s, enabled: !s.enabled } : s));
  };

  const generatePortfolioHTML = () => {
    const skillsList = resumeData?.skills && Array.isArray(resumeData.skills)
      ? resumeData.skills
      : ["TypeScript", "Next.js", "Python", "FastAPI", "PostgreSQL", "Docker", "AWS"];

    const projectsList = resumeData?.projects && resumeData.projects.length > 0
      ? resumeData.projects
      : [
          { name: "Distributed Cache Gateway", description: "Built high-throughput in-memory Redis cluster proxy lowering p99 latency by 38%." },
          { name: "AI Resume & Portfolio Engine", description: "Architected semantic vector search and ATS extraction pipeline handling 100k+ tokens/min." },
        ];

    const expList = resumeData?.experience && resumeData.experience.length > 0
      ? resumeData.experience
      : [
          { position: candidateRole, company: "TechScale Innovations", startDate: "2022", endDate: "Present", description: "Spearheaded platform modernization and automated deployment pipelines." }
        ];

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${candidateName} - Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: #000000;
      --primary-dark: #000000;
      --bg: #F5F1E9;
      --card-bg: #FFFFFF;
      --text: #000000;
      --text-muted: #28252D;
      --border: #E6E1EC;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', -apple-system, sans-serif; font-weight: 400; background: var(--bg); color: var(--text); line-height: 1.6; }
    .container { max-width: 960px; margin: 0 auto; padding: 48px 24px; }
    header { margin-bottom: 48px; border-bottom: 1px solid var(--border); padding-bottom: 36px; }
    .badge { display: inline-block; background: #00000015; color: var(--primary); font-size: 11px; font-weight: 400; text-transform: uppercase; letter-spacing: 0.05em; padding: 4px 12px; border-radius: 9999px; margin-bottom: 12px; }
    h1 { font-family: 'Manrope', sans-serif; font-size: 38px; font-weight: 700; color: var(--text); margin-bottom: 8px; }
    .subtitle { font-size: 18px; color: var(--primary); font-weight: 600; margin-bottom: 16px; }
    .bio { font-size: 15px; color: var(--text-muted); max-width: 700px; margin-bottom: 24px; }
    .contact-chips { display: flex; flex-wrap: wrap; gap: 12px; font-size: 13px; font-weight: 400; color: var(--text-muted); }
    .chip { background: var(--card-bg); border: 1px solid var(--border); padding: 6px 14px; border-radius: 8px; }
    section { margin-bottom: 44px; }
    h2 { font-family: 'Manrope', sans-serif; font-size: 22px; font-weight: 600; margin-bottom: 20px; color: var(--text); border-left: 4px solid var(--primary); padding-left: 12px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
    .card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 12px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
    .card h3 { font-size: 16px; font-weight: 700; margin-bottom: 8px; color: var(--text); }
    .card p { font-size: 14px; color: var(--text-muted); }
    .skills-wrap { display: flex; flex-wrap: wrap; gap: 8px; }
    .skill-tag { background: #E6E1EC; color: #28252D; font-size: 12px; font-weight: 600; padding: 6px 12px; border-radius: 6px; border: 1px solid var(--border); }
    footer { text-align: center; border-top: 1px solid var(--border); padding-top: 24px; font-size: 12px; color: var(--text-muted); }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <span class="badge">Verified Portfolio</span>
      <h1>${candidateName}</h1>
      <div class="subtitle">${candidateRole}</div>
      <p class="bio">${candidateSummary}</p>
      <div class="contact-chips">
        <span class="chip">📍 ${candidateLocation}</span>
        <span class="chip">✉️ ${candidateEmail}</span>
        <span class="chip">📞 ${candidatePhone}</span>
      </div>
    </header>

    <section>
      <h2>Featured Projects</h2>
      <div class="grid">
        ${projectsList.map((p: any) => `
          <div class="card">
            <h3>${p.name || p.title || "Project"}</h3>
            <p>${p.description || p.summary || "Implemented scalable architectural solution."}</p>
          </div>
        `).join("")}
      </div>
    </section>

    <section>
      <h2>Core Expertise & Technologies</h2>
      <div class="skills-wrap">
        ${skillsList.map((s: any) => `<span class="skill-tag">${typeof s === 'string' ? s : s.name}</span>`).join("")}
      </div>
    </section>

    <section>
      <h2>Experience Timeline</h2>
      <div class="grid">
        ${expList.map((e: any) => `
          <div class="card">
            <h3>${e.position || e.title || "Role"} • ${e.company || "Company"}</h3>
            <p style="font-size: 12px; font-weight: 600; color: var(--primary); margin-bottom: 8px;">${e.startDate || ""} - ${e.endDate || "Present"}</p>
            <p>${e.description || (e.achievements && e.achievements[0]) || "Led key technical initiatives."}</p>
          </div>
        `).join("")}
      </div>
    </section>

    <footer>
      Generated via Hirevix. Career Intelligence Platform • Professional Portfolio
    </footer>
  </div>
</body>
</html>`;
  };

  const handleDeploy = () => {
    setDeploying(true);
    try {
      const html = generatePortfolioHTML();
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      setLiveUrl(url);
      setDeployed(true);
      toast.success("Portfolio generated and ready to view or download!");
    } catch {
      toast.error("Could not compile portfolio bundle");
    } finally {
      setDeploying(false);
    }
  };

  const handleDownload = () => {
    const html = generatePortfolioHTML();
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${candidateName.toLowerCase().replace(/\s+/g, "-")}-portfolio.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Downloaded standalone portfolio HTML file!");
  };

  const handleCopyLink = () => {
    const slug = candidateName.toLowerCase().replace(/\s+/g, "");
    navigator.clipboard.writeText(`https://${slug}.hirevix.site`);
    setCopied(true);
    toast.success("Portfolio address copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const selected = ARCHETYPES.find(a => a.id === selectedArchetype)!;

  return (
    <div className="p-6 max-w-[1720px] mx-auto flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-5 border-b border-[#E6E1EC]">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-white border border-[#5F4A8B]/20 bg-[#5F4A8B]/08 px-3 py-1 rounded-full inline-block mb-2">
            Creation Studio
          </span>
          <h1 className="type-page-heading font-heading font-bold text-2xl sm:text-3xl text-[#28252D] mb-1 leading-none">Portfolio Builder</h1>
          <p className="text-[#575163] text-sm">Generate a responsive, standalone portfolio site directly from your verified career profile.</p>
        </div>
        {/* Steps */}
        <div className="hidden md:flex items-center gap-2">
          {(["choose", "customize"] as const).map((s, i) => (
            <React.Fragment key={s}>
              <button
                onClick={() => setStep(s)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[12px] font-semibold transition-all ${
                  step === s ? "bg-[#5F4A8B]/10 text-white border border-[#5F4A8B]/25 shadow-2xs" : "text-[#94A3B8] hover:text-[#575163]"
                }`}
              >
                <span className={`w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-bold ${step === s ? "bg-[#5F4A8B] text-white" : "bg-[#E8DFF0] text-[#575163]"}`}>
                  {i + 1}
                </span>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
              {i < 1 && <ArrowRight size={10} className="text-[#E6E1EC]" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === "choose" && (
          <motion.div key="choose" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#575163] mb-4">Choose Your Portfolio Archetype</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {ARCHETYPES.map((arch) => {
                const Icon = arch.icon;
                const isSelected = selectedArchetype === arch.id;
                return (
                  <motion.button
                    key={arch.id}
                    whileHover={{ y: -2 }}
                    onClick={() => setSelectedArchetype(arch.id)}
                    className={`p-5 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? "border-[#5F4A8B] bg-[#FFFFFF] shadow-md ring-2 ring-[#5F4A8B]/15"
                        : "border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#E6E1EC] shadow-2xs"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: arch.color + "15", border: `1px solid ${arch.color}30` }}>
                        <Icon size={18} style={{ color: arch.color }} />
                      </div>
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-5 h-5 rounded-full flex items-center justify-center bg-[#5F4A8B]"
                        >
                          <CheckCircle2 size={12} className="text-white" />
                        </motion.div>
                      )}
                    </div>
                    <div className="font-bold text-[#28252D] text-[14px] mb-1">{arch.label}</div>
                    <div className="text-[12px] text-[#575163] leading-relaxed mb-2">{arch.desc}</div>
                    <div className="text-[11px] text-[#94A3B8] font-mono">{arch.templates} design variants available</div>
                  </motion.button>
                );
              })}
            </div>
            <motion.button
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setStep("customize")}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white text-[13px] bg-[#5F4A8B] hover:bg-[#49376F] shadow-sm transition-all cursor-pointer"
            >
              <ArrowRight size={16} />
              Continue with {selected.label} Portfolio
            </motion.button>
          </motion.div>
        )}

        {step === "customize" && (
          <motion.div key="customize" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="grid lg:grid-cols-[300px_1fr] gap-6"
          >
            {/* Section toggles */}
            <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-2xs flex flex-col gap-4">
              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#575163] mb-1">Portfolio Sections</h3>
                <p className="text-[11px] text-[#94A3B8]">Toggle modules to include in your published site</p>
              </div>
              <div className="flex flex-col gap-2.5">
                {sections.map((section, i) => (
                  <div key={section.label} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#FFFFFF] transition-colors">
                    <button
                      onClick={() => toggleSection(i)}
                      className={`w-9 h-5 rounded-full relative transition-all ${
                        section.enabled ? "bg-[#5F4A8B]" : "bg-[#E8DFF0]"
                      } ${section.required ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      <motion.div
                        className="absolute top-0.5 w-4 h-4 rounded-full bg-[#FFFFFF] shadow-2xs"
                        animate={{ left: section.enabled ? "calc(100% - 18px)" : "2px" }}
                        transition={{ duration: 0.2 }}
                      />
                    </button>
                    <span className={`text-[12px] font-medium ${section.enabled ? "text-[#28252D]" : "text-[#94A3B8]"}`}>
                      {section.label}
                    </span>
                    {section.required && <span className="text-[9px] text-[#94A3B8] ml-auto font-mono bg-[#E8DFF0] px-1.5 py-0.5 rounded">req</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Preview panel */}
            <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-2xs overflow-hidden">
              <div className="px-4 py-2.5 border-b border-[#E6E1EC] flex items-center justify-between bg-[#FFFFFF]">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]/70" />
                </div>
                <span className="text-[11px] text-[#575163] font-mono">
                  {candidateName.toLowerCase().replace(/\s+/g, "")}.hirevix.site
                </span>
                <div className="w-8" />
              </div>
              
              {/* Clean Preview Content */}
              <div className="p-6 sm:p-8 space-y-6 bg-[#FFFFFF] max-h-[500px] overflow-y-auto">
                <div className="bg-[#FFFFFF] p-6 rounded-xl border border-[#E6E1EC] shadow-2xs space-y-3">
                  <span className="text-[10px] font-bold text-white bg-[#5F4A8B]/10 px-2.5 py-0.5 rounded-full uppercase">Hero Overview</span>
                  <h3 className="type-section-heading font-heading font-semibold text-xl text-[#28252D]">{candidateName}</h3>
                  <p className="text-sm font-semibold text-[#28252D]">{candidateRole}</p>
                  <p className="text-xs text-[#575163] leading-relaxed">{candidateSummary}</p>
                  <div className="flex gap-2 pt-2 text-[11px] text-[#575163]">
                    <span>📍 {candidateLocation}</span>
                    <span>•</span>
                    <span>✉️ {candidateEmail}</span>
                  </div>
                </div>

                <div className="bg-[#FFFFFF] p-6 rounded-xl border border-[#E6E1EC] shadow-2xs space-y-3">
                  <span className="text-[10px] font-bold text-[#575163] uppercase tracking-wider">Project Showcase</span>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="border border-[#E6E1EC] rounded-lg p-3.5 bg-[#FFFFFF]">
                      <h4 className="font-bold text-xs text-[#28252D] mb-1">Architecture & Pipeline Gateway</h4>
                      <p className="text-[11px] text-[#575163]">Distributed systems, high-availability caching, and automated testing.</p>
                    </div>
                    <div className="border border-[#E6E1EC] rounded-lg p-3.5 bg-[#FFFFFF]">
                      <h4 className="font-bold text-xs text-[#28252D] mb-1">Career Intelligence Engine</h4>
                      <p className="text-[11px] text-[#575163]">ATS resume scoring, semantic analysis, and automated job matching.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Deploy bar (shown when customizing) */}
      {step === "customize" && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-2xs">
          <div>
            <div className="font-bold text-[#28252D] text-[13px] mb-0.5">Ready to Build & Deploy</div>
            <div className="text-[11px] text-[#575163]">Generate a clean, standalone website bundle or launch a live preview.</div>
          </div>

          <div className="flex items-center gap-3">
            {deployed ? (
              <>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
                >
                  <Download size={13} className="text-[#28252D]" />
                  Download HTML
                </button>
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold shadow-2xs transition-colors"
                  >
                    <ExternalLink size={13} />
                    Open Live
                  </a>
                )}
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#575163] text-xs font-semibold transition-colors cursor-pointer"
                  title="Copy share link"
                >
                  {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                </button>
              </>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDeploy}
                disabled={deploying}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white text-xs bg-[#5F4A8B] hover:bg-[#49376F] transition-all shadow-2xs disabled:opacity-60 cursor-pointer"
              >
                {deploying ? (
                  <>
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                      <RefreshCw size={13} />
                    </motion.div>
                    Compiling…
                  </>
                ) : (
                  <>
                    <Globe size={13} />
                    Generate & Deploy Site
                  </>
                )}
              </motion.button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

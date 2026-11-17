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
  { id: "data-science", label: "Data Science", icon: Brain,     color: "#7C3AED", desc: "Technical portfolio emphasizing ML models, data pipelines, and analytical findings",  templates: 9  },
  { id: "ai",           label: "AI / ML",      icon: Sparkles,  color: "#102844", desc: "Research-forward portfolio with neural architectures, inference demos, and papers",   templates: 7  },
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
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: #102844;
      --primary-dark: #1B1535;
      --bg: #F5F1E9;
      --card-bg: #FFFFFF;
      --text: #0F172A;
      --text-muted: #51607A;
      --border: #E7E3F5;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'DM Sans', -apple-system, sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; }
    .container { max-width: 960px; margin: 0 auto; padding: 48px 24px; }
    header { margin-bottom: 48px; border-bottom: 1px solid var(--border); padding-bottom: 36px; }
    .badge { display: inline-block; background: #10284415; color: var(--primary); font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 4px 12px; border-radius: 9999px; margin-bottom: 12px; }
    h1 { font-family: 'Sora', sans-serif; font-size: 38px; font-weight: 800; color: var(--text); margin-bottom: 8px; }
    .subtitle { font-size: 18px; color: var(--primary); font-weight: 600; margin-bottom: 16px; }
    .bio { font-size: 15px; color: var(--text-muted); max-width: 700px; margin-bottom: 24px; }
    .contact-chips { display: flex; flex-wrap: wrap; gap: 12px; font-size: 13px; font-weight: 500; color: var(--text-muted); }
    .chip { background: var(--card-bg); border: 1px solid var(--border); padding: 6px 14px; border-radius: 8px; }
    section { margin-bottom: 44px; }
    h2 { font-family: 'Sora', sans-serif; font-size: 22px; font-weight: 800; margin-bottom: 20px; color: var(--text); border-left: 4px solid var(--primary); padding-left: 12px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
    .card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 12px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
    .card h3 { font-size: 16px; font-weight: 700; margin-bottom: 8px; color: var(--text); }
    .card p { font-size: 14px; color: var(--text-muted); }
    .skills-wrap { display: flex; flex-wrap: wrap; gap: 8px; }
    .skill-tag { background: #E7E3F5; color: #334155; font-size: 12px; font-weight: 600; padding: 6px 12px; border-radius: 6px; border: 1px solid var(--border); }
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
      Generated via Hirevix Career Intelligence Platform • Professional Portfolio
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
      <div className="flex items-center justify-between pb-5 border-b border-[#E7E3F5]">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#17143F] border border-[#6941F5]/20 bg-[#6941F5]/08 px-3 py-1 rounded-full inline-block mb-2">
            Creation Studio
          </span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B1220] mb-1 leading-none">Portfolio Builder</h1>
          <p className="text-[#51607A] text-sm">Generate a responsive, standalone portfolio site directly from your verified career profile.</p>
        </div>
        {/* Steps */}
        <div className="hidden md:flex items-center gap-2">
          {(["choose", "customize"] as const).map((s, i) => (
            <React.Fragment key={s}>
              <button
                onClick={() => setStep(s)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[12px] font-semibold transition-all ${
                  step === s ? "bg-[#6941F5]/10 text-[#17143F] border border-[#6941F5]/25 shadow-2xs" : "text-[#94A3B8] hover:text-[#475569]"
                }`}
              >
                <span className={`w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-bold ${step === s ? "bg-[#6941F5] text-white" : "bg-[#E7E3F5] text-[#51607A]"}`}>
                  {i + 1}
                </span>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
              {i < 1 && <ArrowRight size={10} className="text-[#E7E3F5]" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === "choose" && (
          <motion.div key="choose" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#51607A] mb-4">Choose Your Portfolio Archetype</h2>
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
                        ? "border-[#6941F5] bg-white shadow-md ring-2 ring-[#6941F5]/15"
                        : "border-[#E7E3F5] bg-white hover:border-[#E7E3F5] shadow-2xs"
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
                          className="w-5 h-5 rounded-full flex items-center justify-center bg-[#6941F5]"
                        >
                          <CheckCircle2 size={12} className="text-white" />
                        </motion.div>
                      )}
                    </div>
                    <div className="font-bold text-[#0B1220] text-[14px] mb-1">{arch.label}</div>
                    <div className="text-[12px] text-[#51607A] leading-relaxed mb-2">{arch.desc}</div>
                    <div className="text-[11px] text-[#94A3B8] font-mono">{arch.templates} design variants available</div>
                  </motion.button>
                );
              })}
            </div>
            <motion.button
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setStep("customize")}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white text-[13px] bg-[#6941F5] hover:bg-[#1B1535] shadow-sm transition-all cursor-pointer"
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
            <div className="rounded-2xl border border-[#E7E3F5] bg-white p-5 shadow-2xs flex flex-col gap-4">
              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#51607A] mb-1">Portfolio Sections</h3>
                <p className="text-[11px] text-[#94A3B8]">Toggle modules to include in your published site</p>
              </div>
              <div className="flex flex-col gap-2.5">
                {sections.map((section, i) => (
                  <div key={section.label} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#F8FAFC] transition-colors">
                    <button
                      onClick={() => toggleSection(i)}
                      className={`w-9 h-5 rounded-full relative transition-all ${
                        section.enabled ? "bg-[#6941F5]" : "bg-[#E7E3F5]"
                      } ${section.required ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      <motion.div
                        className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-2xs"
                        animate={{ left: section.enabled ? "calc(100% - 18px)" : "2px" }}
                        transition={{ duration: 0.2 }}
                      />
                    </button>
                    <span className={`text-[12px] font-medium ${section.enabled ? "text-[#0B1220]" : "text-[#94A3B8]"}`}>
                      {section.label}
                    </span>
                    {section.required && <span className="text-[9px] text-[#94A3B8] ml-auto font-mono bg-[#E7E3F5] px-1.5 py-0.5 rounded">req</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Preview panel */}
            <div className="rounded-2xl border border-[#E7E3F5] bg-white shadow-2xs overflow-hidden">
              <div className="px-4 py-2.5 border-b border-[#E7E3F5] flex items-center justify-between bg-[#F8FAFC]">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]/70" />
                </div>
                <span className="text-[11px] text-[#51607A] font-mono">
                  {candidateName.toLowerCase().replace(/\s+/g, "")}.hirevix.site
                </span>
                <div className="w-8" />
              </div>
              
              {/* Clean Preview Content */}
              <div className="p-6 sm:p-8 space-y-6 bg-[#FAF9F7] max-h-[500px] overflow-y-auto">
                <div className="bg-white p-6 rounded-xl border border-[#E7E3F5] shadow-2xs space-y-3">
                  <span className="text-[10px] font-bold text-[#17143F] bg-[#6941F5]/10 px-2.5 py-0.5 rounded-full uppercase">Hero Overview</span>
                  <h3 className="font-heading font-extrabold text-xl text-[#0B1220]">{candidateName}</h3>
                  <p className="text-sm font-semibold text-[#17143F]">{candidateRole}</p>
                  <p className="text-xs text-[#51607A] leading-relaxed">{candidateSummary}</p>
                  <div className="flex gap-2 pt-2 text-[11px] text-[#51607A]">
                    <span>📍 {candidateLocation}</span>
                    <span>•</span>
                    <span>✉️ {candidateEmail}</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-[#E7E3F5] shadow-2xs space-y-3">
                  <span className="text-[10px] font-bold text-[#51607A] uppercase tracking-wider">Project Showcase</span>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="border border-[#E7E3F5] rounded-lg p-3.5 bg-[#F8FAFC]">
                      <h4 className="font-bold text-xs text-[#0B1220] mb-1">Architecture & Pipeline Gateway</h4>
                      <p className="text-[11px] text-[#51607A]">Distributed systems, high-availability caching, and automated testing.</p>
                    </div>
                    <div className="border border-[#E7E3F5] rounded-lg p-3.5 bg-[#F8FAFC]">
                      <h4 className="font-bold text-xs text-[#0B1220] mb-1">Career Intelligence Engine</h4>
                      <p className="text-[11px] text-[#51607A]">ATS resume scoring, semantic analysis, and automated job matching.</p>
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border border-[#E7E3F5] bg-white shadow-2xs">
          <div>
            <div className="font-bold text-[#0B1220] text-[13px] mb-0.5">Ready to Build & Deploy</div>
            <div className="text-[11px] text-[#51607A]">Generate a clean, standalone website bundle or launch a live preview.</div>
          </div>

          <div className="flex items-center gap-3">
            {deployed ? (
              <>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E7E3F5] bg-white hover:bg-[#F8FAFC] text-[#0B1220] text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
                >
                  <Download size={13} className="text-[#17143F]" />
                  Download HTML
                </button>
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-semibold shadow-2xs transition-colors"
                  >
                    <ExternalLink size={13} />
                    Open Live
                  </a>
                )}
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E7E3F5] bg-white hover:bg-[#F8FAFC] text-[#51607A] text-xs font-semibold transition-colors cursor-pointer"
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
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white text-xs bg-[#6941F5] hover:bg-[#1B1535] transition-all shadow-2xs disabled:opacity-60 cursor-pointer"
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

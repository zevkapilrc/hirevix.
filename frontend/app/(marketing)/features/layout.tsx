"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Navbar from "@/src/components/layout/Navbar";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useResume, ResumeData } from "@/src/context/ResumeContext";
import { REDIRECT_KEY } from "@/src/context/FirebaseAuthContext";
import { HvLoader } from "@/src/components/ui/Loader";
import {
  FileText,
  Activity,
  GitFork,
  Briefcase,
  BookOpen,
  Mic,
  BarChart3,
  FileDown,
  Brain,
  Settings,
  ChevronRight,
  Upload,
  Sparkles,
  CheckCircle,
  HelpCircle,
  FileUp,
  RefreshCw,
  Share2,
  Download,
  AlertCircle,
  Scan
} from "lucide-react";
import EcosystemVisual from "@/src/components/visuals/EcosystemVisual";

// Sidebar configuration matching the request
const sidebarLinks = [
  { name: "Overview", href: "/features/overview", icon: Activity, desc: "Ecosystem overview" },
  { name: "Resume Intelligence", href: "/features/resume-intelligence", icon: FileText, desc: "ATS & parser checks" },
  { name: "Career Intelligence", href: "/features/career-intelligence", icon: GitFork, desc: "Roadmap & projections" },
  { name: "Job Center", href: "/features/job-center", icon: Briefcase, desc: "Job search matches" },
  { name: "Learning Hub", href: "/features/learning-hub", icon: BookOpen, desc: "Skill roadmap hub" },
  { name: "Interview Arena", href: "/features/interview-arena", icon: Mic, desc: "Simulation loops" },
  { name: "Analytics", href: "/features/analytics", icon: BarChart3, desc: "Growth analytics" },
  { name: "Reports", href: "/features/reports", icon: FileDown, desc: "Compiled report center" },
  { name: "AI Copilot", href: "/features/ai-copilot", icon: Brain, desc: "Helix AI assistant" },
  { name: "Settings", href: "/features/settings", icon: Settings, desc: "API configurations" },
];

const timelineSteps = [
  "Reading Resume...",
  "Extracting Sections...",
  "Understanding Candidate...",
  "Extracting Skills...",
  "Extracting Experience...",
  "Extracting Projects...",
  "Checking ATS...",
  "Analyzing Grammar...",
  "Checking Resume Structure...",
  "Evaluating Leadership...",
  "Evaluating Technical Skills...",
  "Matching Industry Skills...",
  "Finding Career Opportunities...",
  "Generating Career Intelligence...",
  "Predicting Salary...",
  "Matching Jobs...",
  "Generating Learning Path...",
  "Generating Interview Questions...",
  "Building Career Intelligence Object...",
  "Analysis Complete"
];

export default function FeaturesLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading: authLoading } = useFirebaseAuth();
  const { resumeData, isAnalyzed, setResumeData, versions, addVersion, clearResume } = useResume();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeStepIdx, setActiveStepIdx] = useState(-1);
  const [errorMsg, setErrorMsg] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setMounted(true); }, []);

  // Auth Guard
  useEffect(() => {
    if (!authLoading && !user) {
      sessionStorage.setItem(REDIRECT_KEY, pathname);
      router.push("/login");
    }
  }, [authLoading, user, pathname, router]);

  // If a user is on /features but resume is analyzed, redirect to Overview
  useEffect(() => {
    if (isAnalyzed && pathname === "/features") {
      router.replace("/features/overview");
    }
  }, [isAnalyzed, pathname, router]);

  if (!mounted || authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050505] text-white">
        <div className="flex items-center gap-6">
          <HvLoader variant="circle" />
          <HvLoader variant="triangle" />
          <HvLoader variant="rect" />
        </div>
      </div>
    );
  }

  // ── HANDLE FILE PROCESSING ──
  const processResumeFile = async (file: File) => {
    if (!file) return;
    setErrorMsg("");
    setIsProcessing(true);
    setUploadProgress(10);
    setActiveStepIdx(0);

    // Simulate timeline stepping concurrently with upload
    let stepTimer: NodeJS.Timeout | undefined = undefined;
    const runTimeline = () => {
      let idx = 0;
      stepTimer = setInterval(() => {
        idx++;
        if (idx < timelineSteps.length) {
          setActiveStepIdx(idx);
          setUploadProgress(Math.floor((idx / timelineSteps.length) * 100));
        } else {
          clearInterval(stepTimer);
        }
      }, 350);
    };
    runTimeline();

    try {
      // 1. Send file to text extraction
      const formData = new FormData();
      formData.append("file", file);
      
      const textResponse = await fetch("/api/resume/parse", {
        method: "POST",
        body: formData,
      });

      if (!textResponse.ok) {
        throw new Error("Failed to extract text from file");
      }
      
      const { text } = await textResponse.json();

      // 2. Send extracted text to Gemini parser
      const parseResponse = await fetch("/api/parse-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, fileName: file.name, fileType: file.type }),
      });

      if (!parseResponse.ok) {
        throw new Error("Failed to construct Career Intelligence Object");
      }

      const structuredData: ResumeData = await parseResponse.json();
      
      // Complete step simulation
      if (stepTimer) clearInterval(stepTimer);
      setActiveStepIdx(timelineSteps.length - 1);
      setUploadProgress(100);

      // Save to context
      setTimeout(() => {
        setResumeData(structuredData);
        addVersion(file.name, structuredData);
        setIsProcessing(false);
        router.push("/features/overview");
      }, 800);

    } catch (err: any) {
      clearInterval(stepTimer);
      setIsProcessing(false);
      setErrorMsg(err.message || "An error occurred during resume analysis. Please try again.");
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processResumeFile(file);
  };

  const selectVersion = (verData: ResumeData) => {
    setResumeData(verData);
    router.push("/features/overview");
  };

  // ── VIEW 1: ACTIVE ANALYSIS TIMELINE ──
  if (isProcessing) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-center items-center p-8 relative overflow-hidden" style={{ fontFamily: "Inter, sans-serif" }}>
        {/* Glow Effects */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(107,18,56,0.15) 0%, transparent 60%)" }} />
        
        <div className="w-full max-w-xl relative z-10 flex flex-col gap-8">
          <div className="text-center space-y-2">
            <div className="flex justify-center gap-6 mb-6">
              <HvLoader variant="circle" />
              <HvLoader variant="triangle" />
              <HvLoader variant="rect" />
            </div>
            <h2 className="font-heading text-3xl font-black tracking-tight">Ecosystem Intelligence Active</h2>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>Constructing your single source of truth Career Object...</p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-white/[0.04] h-2 rounded-full overflow-hidden border border-white/[0.05]">
            <div className="bg-gradient-primary h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
          </div>

          {/* Stepper Timeline Box */}
          <div className="rounded-2xl border p-6 max-h-[300px] overflow-y-auto no-scrollbar space-y-3.5" style={{ background: "rgba(17,17,20,0.8)", borderColor: "rgba(255,255,255,0.06)", backdropFilter: "blur(20px)" }}>
            {timelineSteps.map((step, idx) => {
              const isDone = idx < activeStepIdx;
              const isActive = idx === activeStepIdx;
              return (
                <div key={idx} className="flex items-center justify-between text-xs transition-opacity duration-200" style={{ opacity: isDone || isActive ? 1.0 : 0.25 }}>
                  <div className="flex items-center gap-3">
                    <span className="font-numbers font-bold text-text-faint">{idx + 1}.</span>
                    <span className={`font-semibold ${isActive ? "text-white" : "text-text-secondary"}`}>{step}</span>
                  </div>
                  {isDone ? (
                    <span className="text-[#22c55e] font-bold text-[10px] uppercase">Complete</span>
                  ) : isActive ? (
                    <span className="text-burgundy-light font-bold text-[10px] uppercase animate-pulse">Running</span>
                  ) : (
                    <span className="text-text-faint text-[10px] uppercase">Pending</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ── VIEW 2: ECOSYSTEM LANDING PAGE / UPLOAD FLOW (If no resume context exists) ──
  if (!isAnalyzed) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex flex-col relative overflow-hidden" style={{ fontFamily: "Inter, sans-serif" }}>
        <Navbar />

        {/* Dynamic Premium Gradients / Background */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 20%, rgba(107,18,56,0.18) 0%, transparent 65%)" }} />
        <div className="absolute top-[40%] left-[-10%] w-[50vw] h-[50vw] rounded-full pointer-events-none opacity-[0.02] filter blur-[120px]" style={{ background: "var(--burgundy-light)" }} />

        {/* Layout max content width */}
        <div className="flex-1 w-full max-w-[1400px] mx-auto pt-28 pb-16 px-6 md:px-12 flex flex-col lg:flex-row gap-12 items-center relative z-10">
          
          {/* Left Column: Hero & Copy */}
          <div className="flex-1 flex flex-col gap-6 text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full w-fit" style={{ background: "rgba(107,18,56,0.08)", border: "1px solid rgba(107,18,56,0.2)" }}>
              <Sparkles size={12} style={{ color: "var(--burgundy-light)" }} />
              <span className="text-[10px] font-black uppercase tracking-widest text-burgundy-light">Ecosystem Command</span>
            </div>
            <h1 className="font-heading font-black leading-none tracking-tight" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
              AI Career <br />
              <span className="text-gradient">Workspace</span>
            </h1>
            <p className="text-sm md:text-base leading-relaxed text-text-secondary">
              Upload your resume once. Receive complete, hyper-personalized career intelligence, roadmap forecasting, live interactive coaching templates, and market match logs.
            </p>

            {/* Interactive floating visual summary */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              {[
                { title: "Single Parsing State", desc: "No redundant uploads" },
                { title: "Dynamic Synchronization", desc: "Change context everywhere instantly" },
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl border" style={{ background: "rgba(255,255,255,0.01)", borderColor: "rgba(255,255,255,0.04)" }}>
                  <div className="text-xs font-bold text-white mb-1">{item.title}</div>
                  <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Center visual */}
          <div className="hidden lg:flex flex-col items-center justify-center flex-1">
            <EcosystemVisual size="md" className="opacity-80" />
            <div className="flex items-center gap-1.5 mt-2">
              <Scan size={10} className="text-burgundy-light" />
              <span className="text-[9px] text-text-faint font-mono">9 modules · 1 pipeline</span>
            </div>
          </div>

          {/* Right Column: Premium Drag & Drop Area */}
          <div className="flex-1 w-full max-w-lg flex flex-col gap-6">
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              className="p-12 md:p-16 border border-dashed rounded-3xl text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center relative overflow-hidden group"
              style={{
                borderColor: isDragOver ? "var(--burgundy-light)" : "rgba(255,255,255,0.1)",
                background: isDragOver ? "rgba(107,18,56,0.05)" : "rgba(17,17,20,0.4)",
                backdropFilter: "blur(20px)",
                boxShadow: isDragOver ? "0 0 32px rgba(107,18,56,0.1)" : "none"
              }}
            >
              <input
                ref={inputRef}
                type="file"
                className="hidden"
                accept=".pdf,.docx,.doc"
                onChange={(e) => e.target.files?.[0] && processResumeFile(e.target.files[0])}
              />
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105"
                style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}
              >
                <FileUp size={24} style={{ color: "var(--burgundy-light)" }} />
              </div>
              
              <h3 className="font-heading font-black text-xl text-white mb-2">Drop your resume here</h3>
              <p className="text-xs mb-6" style={{ color: "var(--text-muted)" }}>Supported files: PDF, DOCX, DOC</p>
              
              <button className="px-6 py-3 rounded-full text-xs font-bold text-white transition-all bg-burgundy hover:bg-burgundy-hover" style={{ border: "none", boxShadow: "0 0 16px rgba(107,18,56,0.25)", cursor: "pointer" }}>
                Browse Files
              </button>
            </div>

            {errorMsg && (
              <div className="p-4 rounded-2xl flex items-center gap-3 text-xs font-semibold" style={{ background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.15)", color: "#f87171" }}>
                <AlertCircle size={16} />
                {errorMsg}
              </div>
            )}

            {/* Version History / Recently Uploaded */}
            {versions.length > 0 && (
              <div className="space-y-3 text-left">
                <span className="text-[10px] font-black uppercase tracking-widest block" style={{ color: "var(--text-faint)" }}>Recently Analyzed</span>
                <div className="space-y-2">
                  {versions.map((ver, idx) => (
                    <div
                      key={idx}
                      onClick={() => selectVersion(ver.data)}
                      className="p-3 rounded-xl flex items-center justify-between cursor-pointer border hover:border-burgundy-light/30 transition-all duration-200"
                      style={{ background: "rgba(255,255,255,0.015)", borderColor: "rgba(255,255,255,0.04)" }}
                    >
                      <div className="flex items-center gap-3">
                        <FileText size={14} style={{ color: "var(--burgundy-light)" }} />
                        <div>
                          <div className="text-xs font-bold text-white truncate max-w-[180px]">{ver.fileName}</div>
                          <div className="text-[9px] mt-0.5" style={{ color: "var(--text-faint)" }}>{new Date(ver.parsedAt).toLocaleString()}</div>
                        </div>
                      </div>
                      <ChevronRight size={12} style={{ color: "var(--text-faint)" }} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── VIEW 3: FULL ECOSYSTEM WORKSPACE (Once analyzed) ──
  const pInfo = resumeData.personalInfo;
  const candidateName = pInfo?.name || user.displayName || user.email?.split("@")[0] || "Career Professional";
  const resumeTitle = pInfo?.title || "Technology Specialist";
  const experienceLevel = resumeData.experience && resumeData.experience.length > 0 ? `${resumeData.experience.length}+ Years` : "Professional";
  const careerDomain = resumeData.skills?.technical && resumeData.skills.technical.length > 0 ? resumeData.skills.technical[0] : "General Technology";
  const uploadedDate = resumeData.parsedAt ? new Date(resumeData.parsedAt).toLocaleDateString() : "Just Now";

  return (
    <div className="min-h-screen text-white flex flex-col" style={{ background: "var(--bg)", fontFamily: "Inter, sans-serif" }}>
      <Navbar />

      <div className="flex flex-1 pt-[72px]">
        {/* Collapsible Left Sidebar */}
        <aside
          className="fixed top-[72px] left-0 bottom-0 z-30 flex flex-col transition-all duration-300 overflow-hidden"
          style={{
            width: sidebarCollapsed ? "64px" : "240px",
            background: "rgba(11,11,14,0.96)",
            borderRight: "1px solid rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            {!sidebarCollapsed && (
              <div className="flex items-center gap-2">
                <Brain size={14} style={{ color: "var(--burgundy-light)" }} />
                <span className="text-[10px] font-black uppercase tracking-widest text-white">Career Workspace</span>
              </div>
            )}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="ml-auto p-1.5 rounded-lg transition-colors border bg-transparent cursor-pointer"
              style={{ borderColor: "rgba(255,255,255,0.08)", color: "var(--text-muted)" }}
            >
              <ChevronRight size={12} style={{ transform: sidebarCollapsed ? "rotate(0deg)" : "rotate(180deg)", transition: "transform 0.3s ease" }} />
            </button>
          </div>

          {/* Links */}
          <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5 no-scrollbar">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href || (link.href === "/features/overview" && pathname === "/features");
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  title={sidebarCollapsed ? link.name : undefined}
                  className={`flex items-center gap-3 rounded-xl transition-all duration-200 ${sidebarCollapsed ? "px-3 py-3.5 justify-center" : "px-3.5 py-3"}`}
                  style={{
                    textDecoration: "none",
                    background: isActive ? "rgba(107,18,56,0.15)" : "transparent",
                    border: isActive ? "1px solid rgba(107,18,56,0.25)" : "1px solid transparent",
                    boxShadow: isActive ? "0 0 16px rgba(107,18,56,0.08)" : "none",
                  }}
                  onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
                  onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
                >
                  <Icon size={15} style={{ color: isActive ? "var(--burgundy-light)" : "var(--text-muted)", flexShrink: 0 }} />
                  {!sidebarCollapsed && (
                    <div className="flex flex-col min-w-0">
                      <span className="text-[11px] font-bold truncate" style={{ color: isActive ? "#fff" : "var(--text-secondary)" }}>{link.name}</span>
                      <span className="text-[8px]" style={{ color: "var(--text-faint)" }}>{link.desc}</span>
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Clear Workspace Anchor */}
          <div className="p-3 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <button
              onClick={clearResume}
              className={`w-full flex items-center gap-2 rounded-xl p-2 cursor-pointer transition-colors border-none bg-transparent ${sidebarCollapsed ? "justify-center" : ""}`}
            >
              <RefreshCw size={12} style={{ color: "var(--burgundy-light)" }} />
              {!sidebarCollapsed && <span className="text-[9px] font-bold uppercase tracking-wider text-text-muted">Reset Workspace</span>}
            </button>
          </div>
        </aside>

        {/* ── MAIN WORKSPACE CONTENT PANE ── */}
        <main
          className="flex-1 min-h-[calc(100vh-72px)] overflow-y-auto flex flex-col"
          style={{ marginLeft: sidebarCollapsed ? "64px" : "240px", transition: "margin-left 0.3s ease" }}
        >
          {/* Redesigned Workspace Top Header Dashboard */}
          <div className="border-b px-8 py-5 sticky top-0 z-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            style={{ background: "rgba(5,5,5,0.92)", backdropFilter: "blur(20px)", borderColor: "rgba(255,255,255,0.05)" }}
          >
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-heading text-lg font-black text-white">{candidateName}</h1>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold" style={{ background: "rgba(107,18,56,0.12)", color: "var(--burgundy-light)", border: "1px solid rgba(107,18,56,0.2)" }}>
                  {resumeTitle}
                </span>
              </div>
              
              {/* Dynamic Header Metrics Grid */}
              <div className="flex gap-4 mt-2 text-[10px] text-text-faint flex-wrap">
                <span>Exp: <strong className="text-text-muted">{experienceLevel}</strong></span>
                <span>Domain: <strong className="text-text-muted">{careerDomain}</strong></span>
                <span>Date: <strong className="text-text-muted">{uploadedDate}</strong></span>
                <span>Status: <strong className="text-emerald-400">Synced ✓</strong></span>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold border cursor-pointer transition-all hover:bg-white/5"
                style={{ borderColor: "rgba(255,255,255,0.08)", color: "var(--text-secondary)" }}
              >
                <RefreshCw size={11} />
                <span>Re-analyze</span>
                <input type="file" className="hidden" accept=".pdf,.docx,.doc" onChange={e => e.target.files?.[0] && processResumeFile(e.target.files[0])} />
              </label>

              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold border transition-all bg-transparent cursor-pointer hover:bg-white/5"
                style={{ borderColor: "rgba(255,255,255,0.08)", color: "var(--text-secondary)" }}
              >
                <Download size={11} />
                <span>Export</span>
              </button>

              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold border transition-all bg-transparent cursor-pointer hover:bg-white/5"
                style={{ borderColor: "rgba(255,255,255,0.08)", color: "var(--text-secondary)" }}
              >
                <Share2 size={11} />
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Child module viewport content */}
          <div className="p-8 flex-1">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

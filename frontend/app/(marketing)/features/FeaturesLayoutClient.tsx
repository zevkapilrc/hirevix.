"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { FixedPlatformLabelBar } from "@/src/components/navigation/FixedPlatformLabelBar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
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
  Layers,
  CheckCircle,
  HelpCircle,
  FileUp,
  RefreshCw,
  Share2,
  Download,
  AlertCircle,
  Scan,
  ShieldCheck,
  Lock,
} from "lucide-react";
import EcosystemVisual from "@/src/components/visuals/EcosystemVisual";

// Sidebar configuration
const sidebarLinks = [
  { name: "Resume Intelligence", href: "/features/resume-intelligence", icon: FileText, desc: "ATS & parser checks" },
  { name: "Career Roadmap", href: "/features/career-roadmap", icon: GitFork, desc: "Roadmap & projections" },
  { name: "Job Center", href: "/features/job-center", icon: Briefcase, desc: "Job search matches" },
  { name: "Learning Path", href: "/features/learning-path", icon: BookOpen, desc: "Skill roadmap hub" },
  { name: "Interview Arena", href: "/features/interview-arena", icon: Mic, desc: "Simulation loops" },
  { name: "Skill DNA", href: "/features/skill-dna", icon: Brain, desc: "Core competencies" },
  { name: "Skill Gap", href: "/features/skill-gap", icon: Activity, desc: "Target role parity" },
  { name: "Career Analytics", href: "/features/career-analytics", icon: BarChart3, desc: "Growth analytics" },
  { name: "Reports", href: "/features/reports", icon: FileDown, desc: "Compiled report center" },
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
  "Analysis Complete",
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
  const [isCopied, setIsCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleExport = () => {
    window.print();
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isAnalyzed && pathname === "/features") {
      router.replace("/features/resume-intelligence");
    }
  }, [isAnalyzed, pathname, router]);

  // Standalone bypass for Interview Arena (No sidebar wrapper)
  if (pathname.includes("interview")) {
    return <>{children}</>;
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
        router.push("/features/resume-intelligence");
      }, 800);
    } catch (err: any) {
      if (stepTimer) clearInterval(stepTimer);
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
    router.push("/features/resume-intelligence");
  };

  // ── VIEW 1: ACTIVE ANALYSIS TIMELINE ──
  if (isProcessing) {
    return (
      <div className="min-h-screen bg-[#F7F5F2] text-[#28252D] flex flex-col justify-center items-center p-6 sm:p-8 font-sans selection:bg-[#FFFFFF] selection:text-[#5F4A8B]">
        <div className="w-full max-w-xl bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#E6E1EC] shadow-md flex flex-col gap-6 text-center animate-fade-in">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC] text-xs font-mono font-medium mb-2">
              <Scan className="w-3.5 h-3.5 text-[#28252D]" />
              <span>Deterministic Parsing Pipeline</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#28252D] m-0">
              Ecosystem Intelligence Active
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#536174] m-0">
              Constructing your single source of truth Career Object...
            </p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-[#FFFFFF] h-2 rounded-full overflow-hidden border border-[#E6E1EC]">
            <div
              className="bg-[#5F4A8B] h-full transition-all duration-300 rounded-full"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>

          {/* Stepper Timeline Box */}
          <div className="rounded-2xl border border-[#E6E1EC] bg-[#F7F5F2] p-5 max-h-[300px] overflow-y-auto space-y-3 text-left">
            {timelineSteps.map((step, idx) => {
              const isDone = idx < activeStepIdx;
              const isActive = idx === activeStepIdx;
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between text-xs transition-opacity duration-200"
                  style={{ opacity: isDone || isActive ? 1.0 : 0.35 }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono font-bold text-[#758196] text-[11px] w-5">
                      {idx + 1}.
                    </span>
                    <span
                      className={`font-semibold ${
                        isActive ? "text-[#28252D]" : isDone ? "text-[#28252D]" : "text-[#758196]"
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                  {isDone ? (
                    <span className="text-[#18794E] font-bold text-[10px] uppercase font-mono">
                      Complete ✓
                    </span>
                  ) : isActive ? (
                    <span className="text-[#245FA8] font-bold text-[10px] uppercase animate-pulse font-mono">
                      Running...
                    </span>
                  ) : (
                    <span className="text-[#758196] text-[10px] uppercase font-mono">Pending</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const featureBarItems = sidebarLinks.map((l) => ({
    id: l.href,
    label: l.name,
    href: l.href,
    icon: l.icon,
    description: l.desc,
  }));
  const activeFeatureHref =
    sidebarLinks.find((l) => pathname === l.href)?.href ||
    "/features/resume-intelligence";

  // ── VIEW 2: ECOSYSTEM LANDING PAGE / UPLOAD FLOW (If no resume context exists) ──
  if (!isAnalyzed || !resumeData) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col justify-between font-sans selection:bg-[#FFFFFF] selection:text-[#5F4A8B]">
        <MarketingNavbar />
        <FixedPlatformLabelBar
          testIdPrefix="features"
          ariaLabel="Features Suite Navigation"
          activeId={activeFeatureHref}
          items={featureBarItems}
        />

        {/* Content Container */}
        <main id="main-content" className="relative isolate overflow-hidden flex-1 w-full bg-[#F7F5F2]">
          <HomeHeroBackdrop mode="mesh" />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 flex flex-col lg:flex-row gap-12 items-center justify-between">
            {/* Left Column: Hero & Copy */}
            <div className="flex-1 flex flex-col gap-6 text-left max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono font-medium text-[#5F4A8B] w-fit">
                <Layers className="w-3.5 h-3.5 text-[#5F4A8B]" />
                <span>ECOSYSTEM WORKSPACE</span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#28252D] tracking-tight leading-[1.1] m-0">
                Unified Career <span className="text-[#5F4A8B]">Workspace</span>
              </h1>

              <p className="font-sans text-sm sm:text-base text-[#536174] leading-relaxed m-0">
                Upload your resume once. Receive complete, hyper-personalized career intelligence, roadmap forecasting, live interactive coaching templates, and market match logs.
              </p>

              {/* Highlights Summary Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                <div className="p-4 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2]">
                  <div className="text-xs font-bold text-[#28252D] mb-1">Single Parsing State</div>
                  <div className="text-[11px] text-[#536174]">No redundant uploads across feature tools</div>
                </div>
                <div className="p-4 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2]">
                  <div className="text-xs font-bold text-[#28252D] mb-1">Dynamic Synchronization</div>
                  <div className="text-[11px] text-[#536174]">Change context everywhere instantly</div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-[#758196] pt-2">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#18794E]" />
                  Deterministic Audit
                </span>
                <span className="flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-[#28252D]" />
                  Zero Training on Candidate PII
                </span>
              </div>
            </div>

            {/* Right Column: Premium Drag & Drop Area */}
            <div className="flex-1 w-full max-w-lg flex flex-col gap-6">
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                className={`p-10 sm:p-12 border-2 border-dashed rounded-3xl text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center relative bg-[#F7F5F2] hover:bg-[#FFFFFF] ${
                  isDragOver ? "border-[#5F4A8B] bg-[#FFFFFF]" : "border-[#E6E1EC] hover:border-[#5F4A8B]"
                }`}
              >
                <input
                  ref={inputRef}
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx,.doc"
                  onChange={(e) => e.target.files?.[0] && processResumeFile(e.target.files[0])}
                />
                <div className="w-14 h-14 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs flex items-center justify-center mb-4 text-[#28252D]">
                  <FileUp className="w-6 h-6 text-[#28252D]" />
                </div>

                <h3 className="font-display font-bold text-lg text-[#28252D] mb-1 m-0">
                  Drop your resume here
                </h3>
                <p className="font-sans text-xs text-[#758196] mb-5 m-0">
                  Supported formats: PDF, DOCX (Max 10 MB)
                </p>

                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#5F4A8B] hover:bg-[#49376F] transition-colors border-none shadow-xs cursor-pointer"
                >
                  Browse Files
                </button>
              </div>

              {errorMsg && (
                <div className="p-4 rounded-xl flex items-center gap-3 text-xs font-semibold bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#B74747]">
                  <AlertCircle size={16} />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Version History / Recently Uploaded */}
              {versions.length > 0 && (
                <div className="space-y-3 text-left">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#758196] block">
                    Recently Analyzed
                  </span>
                  <div className="space-y-2">
                    {versions.map((ver, idx) => (
                      <div
                        key={idx}
                        onClick={() => selectVersion(ver.data)}
                        className="p-3 rounded-xl flex items-center justify-between cursor-pointer border border-[#E6E1EC] bg-[#F7F5F2] hover:bg-[#FFFFFF] hover:border-[#E6E1EC] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <FileText size={16} className="text-[#28252D] shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[#28252D] truncate">{ver.fileName}</div>
                            <div className="text-[10px] text-[#758196] font-mono mt-0.5">
                              {new Date(ver.parsedAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <ChevronRight size={14} className="text-[#758196] shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>

        <HirevixFooter />
      </div>
    );
  }

  // ── VIEW 3: FULL ECOSYSTEM WORKSPACE (Once analyzed) ──
  const pInfo = resumeData.personalInfo;
  const candidateName = pInfo?.name || user?.displayName || user?.email?.split("@")[0] || "Career Professional";
  const resumeTitle = pInfo?.title || "Technology Specialist";
  const experienceLevel =
    resumeData.experience && resumeData.experience.length > 0 ? `${resumeData.experience.length}+ Years` : "Professional";
  const careerDomain =
    resumeData.skills &&
    typeof resumeData.skills === "object" &&
    (resumeData.skills as any).technical &&
    Array.isArray((resumeData.skills as any).technical)
      ? (resumeData.skills as any).technical[0]
      : "General Technology";
  const uploadedDate = resumeData.parsedAt ? new Date(resumeData.parsedAt).toLocaleDateString() : "Just Now";

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#28252D] flex flex-col font-sans selection:bg-[#FFFFFF] selection:text-[#5F4A8B]">
      <MarketingNavbar />
      <FixedPlatformLabelBar
        testIdPrefix="features"
        ariaLabel="Features Suite Navigation"
        activeId={activeFeatureHref}
        items={featureBarItems}
      />

      <div className="flex flex-1">
        {/* Collapsible Desktop Left Sidebar (Hidden on < lg so mobile gets full width) */}
        <aside
          className="hidden lg:flex fixed top-[64px] left-0 bottom-0 z-30 flex-col transition-all duration-300 overflow-hidden bg-[#FFFFFF] border-r border-[#E6E1EC]"
          style={{
            width: sidebarCollapsed ? "64px" : "240px",
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-[#E6E1EC]">
            {!sidebarCollapsed && (
              <div className="flex items-center gap-2">
                <Brain size={14} className="text-[#28252D]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#28252D]">Hirevix. Suite</span>
              </div>
            )}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="ml-auto p-1.5 rounded-lg transition-colors border border-[#E6E1EC] text-[#536174] hover:text-[#28252D] hover:bg-[#F7F5F2] bg-transparent cursor-pointer"
            >
              <ChevronRight
                size={12}
                style={{
                  transform: sidebarCollapsed ? "rotate(0deg)" : "rotate(180deg)",
                  transition: "transform 0.3s ease",
                }}
              />
            </button>
          </div>

          {/* Links */}
          <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5 no-scrollbar">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive =
                pathname === link.href || (link.href === "/features/resume-intelligence" && pathname === "/features");
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  title={sidebarCollapsed ? link.name : undefined}
                  className={`flex items-center gap-3 rounded-xl transition-all duration-200 no-underline ${
                    sidebarCollapsed ? "px-3 py-3 justify-center" : "px-3.5 py-2.5"
                  } ${
                    isActive
                      ? "bg-[#5F4A8B] text-white shadow-xs font-semibold"
                      : "text-[#536174] hover:text-[#28252D] hover:bg-[#F7F5F2]"
                  }`}
                >
                  <Icon size={15} className={isActive ? "text-white" : "text-[#758196]"} />
                  {!sidebarCollapsed && (
                    <div className="flex flex-col min-w-0">
                      <span className={`text-xs truncate ${isActive ? "text-white font-semibold" : "text-[#28252D]"}`}>
                        {link.name}
                      </span>
                      <span className={`text-[9px] ${isActive ? "text-white/80" : "text-[#758196]"}`}>{link.desc}</span>
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Clear Workspace Anchor */}
          <div className="p-3 border-t border-[#E6E1EC]">
            <button
              onClick={clearResume}
              className={`w-full flex items-center gap-2 rounded-xl p-2 cursor-pointer transition-colors border border-[#E6E1EC] bg-[#F7F5F2] hover:bg-[#FFFFFF] text-[#536174] hover:text-[#28252D] ${
                sidebarCollapsed ? "justify-center" : ""
              }`}
            >
              <RefreshCw size={12} className="text-[#28252D]" />
              {!sidebarCollapsed && (
                <span className="text-[10px] font-semibold uppercase tracking-wider">Reset Workspace</span>
              )}
            </button>
          </div>
        </aside>

        {/* ── MAIN WORKSPACE CONTENT PANE ── */}
        <main
          className={`flex-1 min-h-[calc(100vh-120px)] overflow-y-auto flex flex-col bg-[#FFFFFF] transition-[margin] duration-200 ml-0 ${
            sidebarCollapsed ? "lg:ml-[64px]" : "lg:ml-[240px]"
          }`}
        >
          {/* Workspace Top Header Dashboard */}
          <div className="border-b border-[#E6E1EC] px-4 sm:px-6 py-3.5 sticky top-0 z-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 bg-[#FFFFFF]">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display text-base font-bold text-[#28252D] m-0">{candidateName}</h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]">
                  {resumeTitle}
                </span>
              </div>

              {/* Dynamic Header Metrics Grid */}
              <div className="flex gap-4 mt-1 text-[11px] text-[#758196] flex-wrap">
                <span>
                  Exp: <strong className="text-[#28252D]">{experienceLevel}</strong>
                </span>
                <span>
                  Domain: <strong className="text-[#28252D]">{careerDomain}</strong>
                </span>
                <span>
                  Date: <strong className="text-[#28252D]">{uploadedDate}</strong>
                </span>
                <span className="text-[#18794E] font-semibold">Synced ✓</span>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#E6E1EC] bg-[#F7F5F2] text-[#28252D] hover:bg-[#FFFFFF] cursor-pointer transition-all shadow-xs">
                <RefreshCw size={12} className="text-[#28252D]" />
                <span>Re-analyze</span>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx,.doc"
                  onChange={(e) => e.target.files?.[0] && processResumeFile(e.target.files[0])}
                />
              </label>

              <button
                type="button"
                onClick={handleExport}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] hover:bg-[#F7F5F2] transition-all cursor-pointer shadow-xs"
              >
                <Download size={12} className="text-[#536174]" />
                <span>Export</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] hover:bg-[#F7F5F2] transition-all cursor-pointer shadow-xs"
              >
                {isCopied ? (
                  <>
                    <CheckCircle size={12} className="text-emerald-600" />
                    <span className="text-[#287A55]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 size={12} className="text-[#536174]" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Child module viewport content */}
          <div className="p-4 sm:p-6 flex-1 w-full max-w-7xl mx-auto">{children}</div>
          <HirevixFooter />
        </main>
      </div>
    </div>
  );
}

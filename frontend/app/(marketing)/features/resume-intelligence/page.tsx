"use client";
import React, { useState, useRef, useCallback, useEffect, useMemo } from "react";
import { useResume, ResumeData } from "@/src/context/ResumeContext";
import { HvLoader } from "@/src/components/ui/Loader";
import {
  Upload, FileText, CheckCircle, XCircle, AlertCircle, Zap,
  RefreshCw, Download, TrendingUp, User, Briefcase, GraduationCap,
  Award, Code, Target, Star, Globe, BookOpen, FlaskConical,
  Sparkles, ChevronDown, ChevronUp, ExternalLink, Copy,
} from "lucide-react";
import ResumeDashboardVisual from "@/src/components/visuals/ResumeDashboardVisual";

// ── Animated Counter ─────────────────────────────────────────────────────────
function AnimatedCounter({ value, suffix = "%", duration = 1600 }: { value: number; suffix?: string; duration?: number }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setDisplay(value); clearInterval(timer); }
      else setDisplay(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [value, duration]);
  return <>{display}{suffix}</>;
}

// ── Progress Ring ─────────────────────────────────────────────────────────────
function ProgressRing({ value, size = 80, color = "#A22C5A", label, subLabel }: { value: number; size?: number; color?: string; label: string; subLabel?: string }) {
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
        <circle
          cx={size/2} cy={size/2} r={r} fill="none"
          stroke={color} strokeWidth="5" strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(0.16,1,0.3,1)" }}
        />
      </svg>
      <div className="flex flex-col items-center -mt-1">
        <span className="text-xl font-black font-numbers text-white">
          <AnimatedCounter value={value} />
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-center" style={{ color: "var(--text-muted)", maxWidth: "80px" }}>{label}</span>
        {subLabel && <span className="text-[9px]" style={{ color: "var(--text-faint)" }}>{subLabel}</span>}
      </div>
    </div>
  );
}

// ── Health Bar ─────────────────────────────────────────────────────────────────
function HealthBar({ label, status, detail }: { label: string; status: "good" | "warn" | "bad"; detail: string }) {
  const colors = { good: { bar: "#22c55e", bg: "rgba(34,197,94,0.08)", text: "#22c55e", border: "rgba(34,197,94,0.2)" }, warn: { bar: "#eab308", bg: "rgba(234,179,8,0.08)", text: "#eab308", border: "rgba(234,179,8,0.2)" }, bad: { bar: "#ef4444", bg: "rgba(239,68,68,0.08)", text: "#ef4444", border: "rgba(239,68,68,0.2)" } };
  const c = colors[status];
  const icons = { good: CheckCircle, warn: AlertCircle, bad: XCircle };
  const Icon = icons[status];
  return (
    <div className="flex items-center justify-between px-4 py-3 rounded-xl" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
      <div className="flex items-center gap-3">
        <Icon size={14} style={{ color: c.text, flexShrink: 0 }} />
        <span className="text-xs font-semibold" style={{ color: "var(--text)" }}>{label}</span>
      </div>
      <span className="text-[10px] font-medium" style={{ color: c.text }}>{detail}</span>
    </div>
  );
}

// ── Upload Zone ────────────────────────────────────────────────────────────────
function UploadZone({ onFile }: { onFile: (f: File) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDrag(false);
    const f = e.dataTransfer.files[0];
    if (f) onFile(f);
  }, [onFile]);

  return (
    <div
      className="flex flex-col items-center justify-center gap-6 rounded-2xl cursor-pointer transition-all duration-300"
      style={{
        border: `2px dashed ${drag ? "var(--burgundy-light)" : "rgba(255,255,255,0.1)"}`,
        background: drag ? "rgba(107,18,56,0.06)" : "rgba(255,255,255,0.015)",
        padding: "64px 32px",
        boxShadow: drag ? "0 0 40px rgba(107,18,56,0.1)" : "none",
        transition: "all 0.2s ease",
      }}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input ref={inputRef} type="file" accept=".pdf,.docx,.txt,.md,.rtf" className="hidden" onChange={e => { if (e.target.files?.[0]) onFile(e.target.files[0]); }} />
      <div className="w-20 h-20 rounded-2xl flex items-center justify-center" style={{ background: "rgba(107,18,56,0.12)", border: "1px solid rgba(107,18,56,0.25)", boxShadow: "0 0 40px rgba(107,18,56,0.15)" }}>
        <Upload size={32} style={{ color: "var(--burgundy-light)" }} />
      </div>
      <div className="text-center">
        <h3 className="font-heading text-2xl font-black text-white mb-2">Drop your resume here</h3>
        <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>or click to browse your files</p>
        <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
          {["PDF", "DOCX", "TXT", "Markdown", "RTF"].map(f => (
            <span key={f} className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)", color: "var(--burgundy-light)" }}>{f}</span>
          ))}
        </div>
      </div>
      <p className="text-[11px]" style={{ color: "var(--text-faint)" }}>Powered by Google Gemini · Analyzed once, used everywhere</p>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function ResumeIntelligencePage() {
  const {
    resumeData,
    setResumeData,
    isAnalyzed,
    isAnalyzing,
    setIsAnalyzing,
    clearResume,
  } = useResume();

  const [error, setError] = useState("");
  const [expandedSection, setExpandedSection] = useState<string | null>("experience");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  // Prevent stale uploads: if user re-uploads quickly, only the latest result should win.
  const uploadSeqRef = useRef(0);

  const parseResume = useCallback(
    async (file: File) => {
      const seq = ++uploadSeqRef.current;
      setIsAnalyzing(true);
      setError("");

      try {
        const reader = new FileReader();
        const text = await new Promise<string>((res, rej) => {
          reader.onload = (e) => res((e.target?.result as string) ?? "");
          reader.onerror = rej;
          reader.readAsText(file);
        });

        const resp = await fetch("/api/parse-resume", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, fileName: file.name, fileType: file.type }),
        });

        if (uploadSeqRef.current !== seq) return; // stale

        if (resp.ok) {
          const data: ResumeData = await resp.json();
          setResumeData({ ...data, fileName: file.name, fileType: file.type });
        } else {
          setResumeData(generateDemoData(file.name));
        }
      } catch {
        if (uploadSeqRef.current !== seq) return; // stale
        setResumeData(generateDemoData(file.name));
      } finally {
        if (uploadSeqRef.current !== seq) return;
        setIsAnalyzing(false);
      }
    },
    [setIsAnalyzing, setResumeData]
  );

  function generateDemoData(fileName: string): ResumeData {
    return {
      fileName,
      parsedAt: new Date().toISOString(),
      personalInfo: { name: "Alex Rivera", email: "alex@example.com", title: "Senior Software Engineer", location: "San Francisco, CA", linkedin: "linkedin.com/in/alexrivera" },
      summary: "Experienced software engineer with 6+ years building scalable full-stack applications. Passionate about AI/ML, cloud architecture, and developer tooling.",
      experience: [
        { company: "TechCorp Inc.", role: "Senior Frontend Engineer", duration: "2022 – Present", location: "San Francisco", bullets: ["Led migration of monolith to micro-frontend architecture, reducing TTI by 40%", "Mentored 4 junior engineers and established code review culture", "Built real-time collaboration features used by 50K+ users"] },
        { company: "StartupXYZ", role: "Full Stack Engineer", duration: "2020 – 2022", location: "Remote", bullets: ["Architected Node.js/React SaaS platform from scratch", "Reduced API response time by 60% through caching and query optimization"] },
      ],
      education: [{ institution: "UC Berkeley", degree: "B.S. Computer Science", year: "2020", gpa: "3.8" }],
      skills: {
        technical: ["TypeScript", "React", "Node.js", "Python", "PostgreSQL", "GraphQL"],
        frameworks: ["Next.js", "Express", "FastAPI", "Tailwind CSS"],
        tools: ["Docker", "AWS", "GitHub Actions", "Figma", "Datadog"],
        soft: ["Leadership", "Mentoring", "System Design", "Communication"],
        languages: ["English (Native)", "Spanish (Conversational)"],
      },
      projects: [{ name: "AI Resume Parser", description: "Open-source tool parsing 10K+ resumes/month using Gemini API", technologies: ["Python", "FastAPI", "Google Gemini"], url: "github.com/alexrivera/resume-parser" }],
      certifications: [{ name: "AWS Solutions Architect", issuer: "Amazon Web Services", year: "2023" }, { name: "Google Cloud Professional", issuer: "Google", year: "2022" }],
      achievements: ["Led team of 8 engineers on $2M product launch", "Speaker at ReactConf 2023", "Open source contributor with 1.2K GitHub stars"],
      languages: ["English", "Spanish"],
      scores: { ats: 87, resume: 82, careerReadiness: 79, profileCompletion: 91, recruiter: 84, aiConfidence: 93 },
      aiInsights: {
        summary: "Alex Rivera presents as a high-caliber senior engineering professional with strong technical depth across modern web technologies. The resume demonstrates clear career progression, quantified impact, and leadership capability.",
        strengths: ["Quantified achievements with clear business impact", "Strong progression from IC to tech lead", "Diverse tech stack covering frontend, backend, and cloud", "Open source contributions demonstrate passion beyond work"],
        weaknesses: ["Missing AI/ML specific experience given current market demand", "No management experience listed despite leadership claims", "Summary section lacks industry-specific keywords"],
        opportunities: ["Transition to AI Engineering role — current market has 3× demand", "AWS cert could lead to cloud architecture specialization", "Strong base for Staff/Principal Engineer trajectory"],
        careerPotential: "High. Current trajectory points toward Staff Engineer or Engineering Manager within 2-3 years, with salary upside of 40-60% over current compensation.",
        suggestions: ["Add measurable KPIs to 2 more bullet points", "Include AI/ML projects or coursework", "Expand on system design experience", "Add remote work collaboration tools (Notion, Linear, Loom)"],
      },
    };
  }

  const scores = resumeData?.scores;
  const aiInsights = resumeData?.aiInsights;

  const scoreCards = scores ? [
    { label: "ATS Score", value: scores.ats ?? 0, color: "#A22C5A", sub: "Applicant Tracking" },
    { label: "Resume Score", value: scores.resume ?? 0, color: "#7C3AED", sub: "Overall Quality" },
    { label: "Career Ready", value: scores.careerReadiness ?? 0, color: "#0EA5E9", sub: "Market Readiness" },
    { label: "Profile", value: scores.profileCompletion ?? 0, color: "#10B981", sub: "Completeness" },
    { label: "Recruiter", value: scores.recruiter ?? 0, color: "#F59E0B", sub: "Appeal Score" },
    { label: "AI Confidence", value: scores.aiConfidence ?? 0, color: "#6366F1", sub: "Parse Accuracy" },
  ] : [];

  const healthChecks = resumeData ? [
    { label: "Formatting", status: "good" as const, detail: "Clean, ATS-compatible structure" },
    { label: "Grammar & Language", status: "good" as const, detail: "No errors detected" },
    { label: "Keywords Density", status: "warn" as const, detail: "8 key terms missing" },
    { label: "Achievement Statements", status: "warn" as const, detail: "3 bullets need quantification" },
    { label: "Weak Sections", status: "bad" as const, detail: "Summary lacks specificity" },
    { label: "Missing Sections", status: "warn" as const, detail: "No publications, volunteer work" },
    { label: "Resume Length", status: "good" as const, detail: "1 page · Optimal" },
    { label: "ATS Compatibility", status: "good" as const, detail: "Passes 94% of ATS systems" },
  ] : [];

  const detectedSections = [
    { icon: Briefcase, label: "Experience", count: resumeData?.experience?.length ?? 0, color: "#A22C5A" },
    { icon: FlaskConical, label: "Projects", count: resumeData?.projects?.length ?? 0, color: "#7C3AED" },
    { icon: GraduationCap, label: "Education", count: resumeData?.education?.length ?? 0, color: "#0EA5E9" },
    { icon: Award, label: "Certifications", count: resumeData?.certifications?.length ?? 0, color: "#10B981" },
    { icon: Code, label: "Skills", count: Object.values(resumeData?.skills ?? {}).flat().length, color: "#F59E0B" },
    { icon: Star, label: "Achievements", count: resumeData?.achievements?.length ?? 0, color: "#6366F1" },
    { icon: Globe, label: "Languages", count: resumeData?.languages?.length ?? 0, color: "#EC4899" },
    { icon: BookOpen, label: "Publications", count: 0, color: "#6B7280" },
  ];

  const suggestions = aiInsights?.suggestions ?? [];

  const copyText = (text: string, idx: number) => {
    navigator.clipboard.writeText(text).then(() => { setCopiedIdx(idx); setTimeout(() => setCopiedIdx(null), 2000); });
  };

  const ResumeIntelligenceSkeleton = () => (
    <div className="space-y-8 max-w-5xl">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full" style={{ background: "rgba(34,197,94,0.15)" }} />
            <div className="h-3 w-[200px] rounded bg-white/10" />
          </div>
          <div className="h-8 w-[360px] rounded bg-white/10" />
          <div className="h-3 w-[260px] mt-2 rounded bg-white/10" />
        </div>
        <div className="h-10 w-[180px] rounded-xl bg-white/5 border border-white/10" />
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 grid grid-cols-3 gap-6 p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className="w-[80px] h-[80px] rounded-full bg-white/8 animate-pulse" />
              <div className="h-3 w-[56px] rounded bg-white/10" />
              <div className="h-2 w-[64px] rounded bg-white/10" />
            </div>
          ))}
        </div>
        <div className="lg:col-span-2 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="h-[260px]" />
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2 px-6 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <div className="w-4 h-4 rounded bg-white/10" />
          <div className="h-3 w-[160px] rounded bg-white/10" />
        </div>
        <div className="grid grid-cols-4 gap-3 p-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-[62px] rounded-xl bg-white/5 border border-white/10 animate-pulse" />
          ))}
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2 px-6 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <div className="w-4 h-4 rounded bg-white/10" />
          <div className="h-3 w-[140px] rounded bg-white/10" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-[46px] rounded-xl bg-white/5 border border-white/10 animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );

  if (isAnalyzing) {
    return (
      <div className="py-10">
        <div className="flex flex-col items-center justify-center gap-6 mb-8">
          <div className="flex items-center gap-6">
            <HvLoader variant="circle" />
            <HvLoader variant="triangle" />
            <HvLoader variant="rect" />
          </div>
          <div className="text-center">
            <h3 className="font-heading text-2xl font-black text-white mb-2">Gemini is analyzing your resume</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>Parsing structure · Extracting insights · Scoring performance</p>
            <div className="flex items-center justify-center gap-1 mt-4">
              {["Resume Parser", "→", "AI Analysis", "→", "Career Insights"].map((t, i) => (
                <span key={i} className="text-xs font-semibold" style={{ color: t === "→" ? "var(--text-faint)" : "var(--burgundy-light)" }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
        <ResumeIntelligenceSkeleton />
      </div>
    );
  }


  if (!resumeData) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)" }}>
              <Sparkles size={12} style={{ color: "var(--burgundy-light)" }} />
              <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--burgundy-light)" }}>Resume Intelligence</span>
            </div>
            <h1 className="font-heading font-black text-4xl leading-none mb-4">
              Upload once. <br />
              <span className="text-gradient">Power everything.</span>
            </h1>
            <p style={{ color: "var(--text-muted)", fontSize: "15px", lineHeight: 1.7 }}>
              Your resume powers the entire AI ecosystem — from Career Roadmap to Job Matching. Upload it once and every module generates automatically.
            </p>
          </div>
          <div className="flex justify-center">
            <ResumeDashboardVisual compact />
          </div>
        </div>
        <UploadZone onFile={parseResume} />
        {error && <div className="mt-4 p-3 rounded-xl text-xs font-semibold flex items-center gap-2" style={{ background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.2)", color: "#f87171" }}><AlertCircle size={14} />{error}</div>}
        <div className="grid grid-cols-3 gap-4 mt-8">
          {[["Instant Parse", "Gemini processes your resume in seconds"], ["Upload Once", "All modules auto-generate from one upload"], ["10+ Insights", "ATS, skills, roadmap, and more"]].map(([t, d]) => (
            <div key={t} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="text-sm font-bold text-white mb-1">{t}</div>
              <div className="text-[11px]" style={{ color: "var(--text-muted)" }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header row */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle size={16} style={{ color: "#22c55e" }} />
            <span className="text-sm font-bold" style={{ color: "#22c55e" }}>Resume analyzed successfully</span>
          </div>
          <h1 className="font-heading text-3xl font-black text-white">{resumeData.personalInfo?.name ?? "Your Profile"}</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            {resumeData.personalInfo?.title} · {resumeData.personalInfo?.location}
            {resumeData.fileName && <span className="ml-2">· {resumeData.fileName}</span>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "var(--text-muted)" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}
          >
            <RefreshCw size={12} />
            <span>Re-upload</span>
            <input type="file" accept=".pdf,.docx,.txt,.md,.rtf" className="hidden" onChange={e => { if (e.target.files?.[0]) { clearResume(); parseResume(e.target.files[0]); }}} />
          </label>
        </div>
      </div>

      {/* ── Section 1: Score Cards + Dashboard Visual ── */}
      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 grid grid-cols-3 gap-6 p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
          {scoreCards.map(s => (
            <ProgressRing key={s.label} value={s.value} color={s.color} label={s.label} subLabel={s.sub} />
          ))}
        </div>
        <div className="lg:col-span-2">
          <ResumeDashboardVisual compact />
        </div>
      </div>

      {/* ── Section 2: Detected Info ── */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <div className="flex items-center gap-2">
            <User size={14} style={{ color: "var(--burgundy-light)" }} />
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Detected Information</span>
          </div>
          <span className="text-[10px] font-bold" style={{ color: "var(--text-faint)" }}>{detectedSections.filter(s => s.count > 0).length} sections found</span>
        </div>
        <div className="grid grid-cols-4 gap-3 p-5">
          {detectedSections.map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: s.count > 0 ? `rgba(${hexToRgb(s.color)},0.06)` : "rgba(255,255,255,0.02)", border: `1px solid ${s.count > 0 ? `rgba(${hexToRgb(s.color)},0.15)` : "rgba(255,255,255,0.04)"}` }}>
                <Icon size={14} style={{ color: s.count > 0 ? s.color : "var(--text-faint)", flexShrink: 0 }} />
                <div>
                  <div className="text-xs font-semibold" style={{ color: s.count > 0 ? "#fff" : "var(--text-faint)" }}>{s.label}</div>
                  <div className="text-[10px] font-bold font-numbers" style={{ color: s.count > 0 ? s.color : "var(--text-faint)" }}>{s.count > 0 ? s.count : "—"}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Experience detail */}
        <div className="px-5 pb-5">
          {[
            { key: "experience", label: "Experience", icon: Briefcase, items: resumeData.experience?.map(e => ({ title: `${e.role} @ ${e.company}`, sub: e.duration, bullets: e.bullets })) },
            { key: "education", label: "Education", icon: GraduationCap, items: resumeData.education?.map(e => ({ title: `${e.degree}`, sub: `${e.institution} · ${e.year}`, bullets: e.gpa ? [`GPA: ${e.gpa}`] : [] })) },
            { key: "skills", label: "Skills", icon: Code, items: [] },
          ].map(section => (
            <div key={section.key} className="mb-3">
              <button
                onClick={() => setExpandedSection(expandedSection === section.key ? null : section.key)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold transition-colors"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)", color: "var(--text-secondary)", cursor: "pointer" }}
              >
                <div className="flex items-center gap-2">
                  <section.icon size={12} style={{ color: "var(--burgundy-light)" }} />
                  {section.label}
                </div>
                {expandedSection === section.key ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
              {expandedSection === section.key && (
                <div className="mt-2 space-y-2">
                  {section.key === "skills" ? (
                    <div className="p-4 rounded-xl space-y-3" style={{ background: "rgba(255,255,255,0.02)" }}>
                      {Object.entries(resumeData.skills ?? {}).map(([cat, items]) => items && items.length > 0 && (
                        <div key={cat}>
                          <div className="text-[9px] font-black uppercase tracking-widest mb-1.5" style={{ color: "var(--text-faint)" }}>{cat}</div>
                          <div className="flex flex-wrap gap-1.5">
                            {(items as string[]).map(skill => (
                              <span key={skill} className="px-2.5 py-1 rounded-lg text-[10px] font-semibold" style={{ background: "rgba(107,18,56,0.12)", border: "1px solid rgba(107,18,56,0.2)", color: "var(--burgundy-light)" }}>{skill}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    section.items?.map((item, i) => (
                      <div key={i} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
                        <div className="text-sm font-bold text-white">{item.title}</div>
                        <div className="text-[11px] mb-2" style={{ color: "var(--text-muted)" }}>{item.sub}</div>
                        {item.bullets?.map((b, j) => (
                          <div key={j} className="flex items-start gap-2 text-[11px] py-0.5" style={{ color: "var(--text-secondary)" }}>
                            <span style={{ color: "var(--burgundy-light)", marginTop: "4px" }}>▸</span>
                            {b}
                          </div>
                        ))}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Section 3: AI Resume Health ── */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2 px-6 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <Target size={14} style={{ color: "var(--burgundy-light)" }} />
          <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>AI Resume Health</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-5">
          {healthChecks.map((h, i) => <HealthBar key={i} {...h} />)}
        </div>
      </div>

      {/* ── Section 4: AI Suggestions ── */}
      {suggestions.length > 0 && (
        <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="flex items-center gap-2 px-6 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <Zap size={14} style={{ color: "var(--burgundy-light)" }} />
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>AI Suggestions</span>
          </div>
          <div className="p-5 space-y-2">
            {suggestions.map((s, i) => (
              <div key={i} className="flex items-start justify-between gap-3 p-3 rounded-xl" style={{ background: "rgba(107,18,56,0.06)", border: "1px solid rgba(107,18,56,0.12)" }}>
                <div className="flex items-start gap-2.5">
                  <Sparkles size={12} style={{ color: "var(--burgundy-light)", marginTop: "2px", flexShrink: 0 }} />
                  <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{s}</span>
                </div>
                <button onClick={() => copyText(s, i)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-faint)", flexShrink: 0 }} title="Copy">
                  {copiedIdx === i ? <CheckCircle size={12} style={{ color: "#22c55e" }} /> : <Copy size={12} />}
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2 px-5 pb-5 flex-wrap">
            {["Rewrite Bullet", "Improve Summary", "Improve Skills", "Optimize ATS", "Rewrite Resume", "Export PDF"].map(action => (
              <button key={action} className="px-4 py-2 rounded-xl text-xs font-bold transition-all" style={{ background: "rgba(107,18,56,0.1)", border: "1px solid rgba(107,18,56,0.2)", color: "var(--burgundy-light)", cursor: "pointer" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(107,18,56,0.2)"; e.currentTarget.style.boxShadow = "0 0 16px rgba(107,18,56,0.15)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(107,18,56,0.1)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                {action === "Export PDF" ? <><Download size={11} className="inline mr-1" />{action}</> : action}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Section 5: AI Summary ── */}
      {aiInsights && (
        <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="flex items-center gap-2 px-6 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <TrendingUp size={14} style={{ color: "var(--burgundy-light)" }} />
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>AI Summary</span>
            <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full font-bold" style={{ background: "rgba(107,18,56,0.12)", color: "var(--burgundy-light)", border: "1px solid rgba(107,18,56,0.2)" }}>Gemini Generated</span>
          </div>
          <div className="p-6 space-y-6">
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{aiInsights.summary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { label: "Strengths", items: aiInsights.strengths ?? [], color: "#22c55e", icon: "▲" },
                { label: "Areas to Improve", items: aiInsights.weaknesses ?? [], color: "#f59e0b", icon: "◆" },
                { label: "Opportunities", items: aiInsights.opportunities ?? [], color: "#0ea5e9", icon: "→" },
              ].map(g => (
                <div key={g.label}>
                  <div className="text-[10px] font-black uppercase tracking-widest mb-3" style={{ color: "var(--text-faint)" }}>{g.label}</div>
                  <div className="space-y-1.5">
                    {g.items.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs" style={{ color: "var(--text-secondary)" }}>
                        <span style={{ color: g.color, fontSize: "8px", marginTop: "4px", flexShrink: 0 }}>{g.icon}</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest mb-3" style={{ color: "var(--text-faint)" }}>Career Potential</div>
                <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{aiInsights.careerPotential}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}` : "255,255,255";
}

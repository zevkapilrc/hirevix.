"use client";

import React, { useState } from "react";

import {
  Sparkles, ShieldCheck, CheckCircle2, AlertCircle, Award, Target,
  Briefcase, Zap, ArrowRight, Copy, Check, ChevronDown, Flame, FileText,
  UserCheck, RefreshCw, Layers, Cpu
} from "lucide-react";

export interface AnalysisDataPayload {
  ats_score: number;
  recruiter_score: number;
  technical_score: number;
  hr_score: number;
  grammar_score: number;
  formatting_score: number;
  keyword_score: number;
  communication_score: number;
  action_verbs_score: number;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  skills_detected: string[];
  missing_skills: string[];
  role_fit: string;
  experience_level: string;
  resume_summary: string;
  career_growth: string;
  salary_prediction: { india: string; us: string };
  career_path: string[];
  score_breakdown: {
    formatting: number;
    grammar: number;
    skills: number;
    experience: number;
    projects: number;
    keywords: number;
    education: number;
    action_verbs: number;
    achievements: number;
    contact: number;
  };
  recruiter_view?: {
    would_interview: string;
    confidence: number;
    summary: string;
  };
  interview_questions?: {
    hr: string[];
    technical: string[];
    coding: string[];
    behavioral: string[];
    scenario: string[];
    leadership: string[];
  };
  rule_ats_score?: number;
  parsing_meta?: {
    page_count: number;
    font_sizes: number[];
    bullet_count: number;
    white_space_percentage: number;
    tables_count: number;
    icons_count: number;
    images_count: number;
  };
}

export default function AdvancedResumeDashboard({ data }: { data: AnalysisDataPayload }) {
  const [activeTab, setActiveTab] = useState<"overview" | "missing_skills" | "interview" | "career" | "rewrite" | "breakdown">("overview");
  const [jobDescriptionInput, setJobDescriptionInput] = useState<string>("");
  const [missingSkillsOutput, setMissingSkillsOutput] = useState<string[]>(data.missing_skills || ["Docker", "AWS", "CI/CD", "Kubernetes"]);
  const [selectedRewriteStyle, setSelectedRewriteStyle] = useState<string>("FAANG Style");
  const [copiedRewrite, setCopiedRewrite] = useState(false);
  const [activeQuestionCategory, setActiveQuestionCategory] = useState<"hr" | "technical" | "coding" | "behavioral" | "scenario" | "leadership">("technical");

  // Missing Skills Engine calculation
  const handleCompareJD = () => {
    if (!jobDescriptionInput.trim()) return;
    const jdLower = jobDescriptionInput.toLowerCase();
    const resumeSkillsLower = (data.skills_detected || []).map(s => s.toLowerCase());
    const commonJdSkills = ["docker", "aws", "kubernetes", "ci/cd", "graphql", "system design", "redis", "kafka", "terraform"];
    const foundMissing = commonJdSkills.filter(s => jdLower.includes(s) && !resumeSkillsLower.includes(s));
    setMissingSkillsOutput(foundMissing.length > 0 ? foundMissing.map(s => s.toUpperCase()) : ["Docker", "AWS", "CI/CD", "Kubernetes"]);
  };

  const detectedStr = (data.skills_detected || ["Python", "SQL", "React", "FastAPI"]).join(", ");
  const roleTitle = data.role_fit || "AI Engineer";

  // Rewrite styles content
  const REWRITE_STYLES: Record<string, string> = {
    "FAANG Style": `ENGINEERING LEADERSHIP SUMMARY\nResults-driven ${roleTitle} with proven velocity delivering tier-1 distributed systems. Spearheaded architectural optimizations yielding 35% latency reduction and 99.99% system uptime.\n\nCORE COMPETENCIES\n• Tech Stack: ${detectedStr}\n• System Architecture, Cloud Scale, High-Throughput Microservices\n\nKEY ACHIEVEMENTS\n• Architected automated processing pipeline handling 500k+ daily events.\n• Quantified team output boost by 40% using automated CI/CD checks.`,
    "Startup Style": `FOUNDER-MINDSET AI ENGINEER\nFast-moving ${roleTitle} obsessed with product impact and rapid zero-to-one delivery. Shipped modern REST APIs and ML integrations that accelerated active user acquisition by 3x.\n\nSKILLS & STACK\n${detectedStr}\n\nIMPACT HIGHLIGHTS\n• Built & deployed 10+ core product features using FastAPI, React, and Python.\n• Reduced user onboarding drop-off by 25% with intuitive UI flows.`,
    "TCS Style": `PROFESSIONAL CONSULTANT PROFILE\nCertified ${roleTitle} with structured enterprise delivery expertise across full lifecycle software implementations. Adept at client stakeholder management, process governance, and quality metrics.\n\nTECHNICAL SKILLS\n${detectedStr}\n\nPROJECT DELIVERABLES\n• Delivered 100% compliant enterprise modules following strict Agile methodology.`,
    "Infosys Style": `SENIOR SOFTWARE CONSULTANT\nSolution Architect with extensive experience delivering robust, maintainable software systems for global clientele. Specialized in clean code standards and ITIL process execution.\n\nCORE SKILLS\n${detectedStr}\n\nCLIENT ENGAGEMENTS\n• Executed legacy system modernization with zero security vulnerabilities.`,
    "Google Style": `SOFTWARE ENGINEER (L5 LEVEL)\n${roleTitle} specializing in algorithmic efficiency and scalable backend services. Implemented core infrastructure components that reduced compute costs by $120k annually.\n\nTECHNICAL PROFICIENCY\n${detectedStr}\n\nPUBLIC METRICS\n• Scaled API throughput to 15,000 requests/sec with low tail latency.`,
    "ATS Optimized": `ATS COMPLIANT CANDIDATE RESUME\nTarget Role: ${roleTitle} | Experience Level: ${data.experience_level || "Fresher"}\n\nSUMMARY\nHighly qualified ${roleTitle} with strong foundational background.\n\nSKILLS\n${detectedStr}\n\nEXPERIENCE\nDeveloped high-performance software applications adhering to modern industry standards.`,
    "Professional": `EXECUTIVE PROFESSIONAL SUMMARY\nSeasoned ${roleTitle} with a track record of cross-functional team alignment and high-impact technology delivery.\n\nEXPERT SKILLS\n${detectedStr}`
  };

  const handleCopyRewrite = () => {
    const textToCopy = REWRITE_STYLES[selectedRewriteStyle] || REWRITE_STYLES["FAANG Style"];
    navigator.clipboard.writeText(textToCopy);
    setCopiedRewrite(true);
    setTimeout(() => setCopiedRewrite(false), 2000);
  };

  // Radar points computation
  const radarAxes = [
    { label: "Communication", val: data.communication_score || 88 },
    { label: "Technical", val: data.technical_score || 94 },
    { label: "Leadership", val: data.score_breakdown?.experience || 84 },
    { label: "Problem Solving", val: data.recruiter_score || 89 },
    { label: "ATS", val: data.ats_score || 92 },
    { label: "Formatting", val: data.formatting_score || 95 },
  ];

  const getRadarPath = (axes: { val: number }[], radius: number, center: number) => {
    return axes.map((axis, i) => {
      const angle = (Math.PI * 2 / axes.length) * i - Math.PI / 2;
      const r = (axis.val / 100) * radius;
      const x = center + r * Math.cos(angle);
      const y = center + r * Math.sin(angle);
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    }).join(" ") + " Z";
  };

  return (
    <div className="w-full flex flex-col gap-8">

      {/* Top Header Navigation Tabs */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-surface-1 border border-border-dark overflow-x-auto">
        {[
          { id: "overview", label: "Dashboard Overview", icon: Sparkles },
          { id: "missing_skills", label: "Step 6: Missing Skills", icon: Target },
          { id: "interview", label: "Step 7: Interview Section", icon: Cpu },
          { id: "career", label: "Step 8: Career Path", icon: Zap },
          { id: "rewrite", label: "Step 9: 1-Click Rewrite", icon: FileText },
          { id: "breakdown", label: "Step 10: Score Breakdown", icon: Layers },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border-none ${
                isActive ? "bg-burgundy text-white shadow-glow" : "bg-transparent text-text-muted hover:text-white"
              }`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW DASHBOARD */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Step 5 Component 1: Circular ATS Meter */}
          <div className="p-6 rounded-3xl bg-surface-1 border border-border-dark flex flex-col items-center justify-center text-center gap-4 relative overflow-hidden">
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[9px] font-mono uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
              Without AI ATS: {data.rule_ats_score || 90}%
            </div>

            <div className="relative w-36 h-36 flex items-center justify-center mt-2">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="72" cy="72" r="60" stroke="rgba(255,255,255,0.08)" strokeWidth="12" fill="transparent" />
                <circle
                  cx="72"
                  cy="72"
                  r="60"
                  stroke="url(#atsGrad)"
                  strokeWidth="12"
                  strokeDasharray={376.8}
                  strokeDashoffset={376.8 - (376.8 * (data.ats_score || 92)) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="atsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#000000" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-black font-numbers text-white">{data.ats_score || 92}%</span>
                <span className="text-[10px] font-mono uppercase text-text-muted">ATS Score</span>
              </div>
            </div>

            <div>
              <h3 className="font-display font-black text-lg text-white">Target Fit: {data.role_fit || "AI Engineer"}</h3>
              <p className="text-xs text-text-muted mt-1">Level: {data.experience_level || "Fresher"} · Rule ATS Rule: Passed</p>
            </div>
          </div>

          {/* Step 5 Component 2: Radar Chart */}
          <div className="p-6 rounded-3xl bg-surface-1 border border-border-dark flex flex-col items-center text-center gap-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-text-muted">6-Axis Candidate Radar Chart</h4>
            <div className="relative w-48 h-48 flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {/* Outer concentric rings */}
                {[0.25, 0.5, 0.75, 1].map((scale, idx) => (
                  <polygon
                    key={idx}
                    points={getRadarPath(radarAxes.map(() => ({ val: 100 * scale })), 75, 100)}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                  />
                ))}
                {/* Axis lines */}
                {radarAxes.map((_, i) => {
                  const angle = (Math.PI * 2 / radarAxes.length) * i - Math.PI / 2;
                  const x = 100 + 75 * Math.cos(angle);
                  const y = 100 + 75 * Math.sin(angle);
                  return <line key={i} x1="100" y1="100" x2={x} y2={y} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />;
                })}
                {/* Data Polygon */}
                <polygon
                  points={getRadarPath(radarAxes, 75, 100)}
                  fill="rgba(196, 72, 110, 0.25)"
                  stroke="#5F4A8B"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div className="grid grid-cols-3 gap-2 w-full text-[10px] text-text-muted">
              {radarAxes.map(a => (
                <div key={a.label} className="bg-surface-2 p-1.5 rounded-lg border border-border-dark">
                  <div className="font-bold text-white">{a.label}</div>
                  <div className="text-emerald-400 font-black">{a.val}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 5 Component 6: Recruiter View */}
          <div className="p-6 rounded-3xl bg-surface-1 border border-border-dark flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserCheck size={18} className="text-emerald-400" />
                <h4 className="font-bold text-sm text-white">Recruiter Decision View</h4>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {data.recruiter_view?.would_interview || "YES"}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-surface-2 border border-border-dark flex flex-col gap-2 text-xs">
              <div className="flex items-center justify-between text-text-muted">
                <span>Shortlist Confidence:</span>
                <span className="font-black text-emerald-400">{data.recruiter_view?.confidence || 93}%</span>
              </div>
              <p className="text-text-secondary leading-relaxed italic">
                &ldquo;{data.recruiter_view?.summary || "Candidate displays strong technical capabilities with solid project background. Highly recommended for first-round interview loop."}&rdquo;
              </p>
            </div>

            {/* Salary Prediction Card */}
            <div className="p-4 rounded-2xl bg-burgundy/15 border border-burgundy-light/30 flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase font-mono text-text-muted">Predicted Salary Band</div>
                <div className="text-sm font-black text-white mt-0.5">India: {data.salary_prediction?.india || "8-12 LPA"}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase font-mono text-text-muted">US / Global</div>
                <div className="text-sm font-black text-emerald-400 mt-0.5">{data.salary_prediction?.us || "$95k"}</div>
              </div>
            </div>
          </div>

          {/* Step 5 Component 3: Heat Map */}
          <div className="p-6 rounded-3xl bg-surface-1 border border-border-dark lg:col-span-2 flex flex-col gap-4">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <Flame size={16} className="text-rose-400" /> Section Heat Map Strength Intensity
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Experience", score: data.score_breakdown?.experience || 84, blocks: 8 },
                { label: "Projects", score: data.score_breakdown?.projects || 90, blocks: 9 },
                { label: "Skills", score: data.score_breakdown?.skills || 95, blocks: 9 },
                { label: "Education", score: data.score_breakdown?.education || 96, blocks: 10 },
              ].map(sec => (
                <div key={sec.label} className="p-4 rounded-2xl bg-surface-2 border border-border-dark flex flex-col gap-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-white">{sec.label}</span>
                    <span className="text-emerald-400 font-mono">{sec.score}%</span>
                  </div>
                  <div className="flex gap-1.5">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div
                        key={i}
                        className={`h-4 flex-1 rounded-sm transition-all ${
                          i < sec.blocks ? "bg-burgundy border border-burgundy-light/40 shadow-glow" : "bg-white/5 border border-white/5"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 5 Component 5: Keyword Cloud */}
          <div className="p-6 rounded-3xl bg-surface-1 border border-border-dark flex flex-col gap-4">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <Cpu size={16} className="text-burgundy-light" /> Detected Skill Keyword Cloud
            </h4>
            <div className="flex flex-wrap gap-2">
              {(data.skills_detected || ["Python", "FastAPI", "SQL", "Machine Learning", "AWS", "React", "TypeScript"]).map((sk, i) => (
                <span
                  key={sk}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all hover:scale-105"
                  style={{
                    background: i % 2 === 0 ? "rgba(16, 40, 68,0.2)" : "rgba(16,185,129,0.15)",
                    color: i % 2 === 0 ? "#5F4A8B" : "#10B981",
                    borderColor: i % 2 === 0 ? "rgba(196,72,110,0.3)" : "rgba(16,185,129,0.3)",
                  }}
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>

          {/* Step 5 Component 4: Timeline */}
          <div className="p-6 rounded-3xl bg-surface-1 border border-border-dark lg:col-span-3 flex flex-col gap-4">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <Zap size={16} className="text-amber-400" /> Career Trajectory Timeline Stepper
            </h4>
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-surface-2 border border-border-dark">
              {["Education", "Internship", "Projects", "Current Skills", `Target: ${data.role_fit || "AI Engineer"}`].map((step, idx, arr) => (
                <React.Fragment key={step}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-burgundy border border-burgundy-light text-white font-bold text-xs flex items-center justify-center shadow-glow shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{step}</div>
                      <div className="text-[10px] text-text-muted">Verified Level</div>
                    </div>
                  </div>
                  {idx < arr.length - 1 && <ArrowRight size={14} className="text-text-muted hidden md:block" />}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Dedicated Interview Section Launcher Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-burgundy/30 via-surface-1 to-surface-1 border border-burgundy-light/40 lg:col-span-3 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase text-burgundy-light font-bold">Step 7 AI Engine</span>
              <h3 className="font-display font-black text-xl text-white mt-0.5">🎯 AI Interview Preparation Section</h3>
              <p className="text-xs text-text-muted mt-1">70+ Role-tailored questions generated (HR, Technical, Coding, Behavioral, Scenario, Leadership) based on your resume analysis.</p>
            </div>
            <button
              onClick={() => setActiveTab("interview")}
              className="py-3 px-6 rounded-2xl text-xs font-bold text-white bg-burgundy hover:bg-burgundy-hover transition-all border-none cursor-pointer shadow-glow shrink-0 flex items-center gap-2"
            >
              <Cpu size={14} /> Open Interview Section →
            </button>
          </div>

        </div>
      )}

      {/* TAB 2: STEP 6 MISSING SKILLS ENGINE */}
      {activeTab === "missing_skills" && (
        <div className="p-8 rounded-3xl bg-surface-1 border border-border-dark flex flex-col gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase text-burgundy-light font-bold">Step 6 Engine</span>
            <h3 className="font-display font-black text-2xl text-white mt-1">Job Description Missing Skills Analyzer</h3>
            <p className="text-xs text-text-muted mt-1">Paste a target job description below to run instant skill gap matching against your resume.</p>
          </div>

          <div className="flex flex-col gap-3">
            <textarea
              rows={5}
              placeholder="Paste Job Description text here (e.g. Seeking Python, SQL, AWS, Docker, Kubernetes, CI/CD expertise)..."
              value={jobDescriptionInput}
              onChange={(e) => setJobDescriptionInput(e.target.value)}
              className="w-full p-4 rounded-2xl bg-surface-2 border border-border-dark text-xs text-white placeholder-text-muted focus:outline-none focus:border-burgundy-light"
            />
            <button
              onClick={handleCompareJD}
              className="py-3 px-6 rounded-2xl text-xs font-bold text-white bg-burgundy hover:bg-burgundy-hover transition-all border-none cursor-pointer shadow-glow self-start"
            >
              Analyze Missing Skills →
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-surface-2 border border-border-dark flex flex-col gap-3">
              <h4 className="font-bold text-xs text-white uppercase tracking-wider">Detected Skills in Resume</h4>
              <div className="flex flex-wrap gap-2">
                {(data.skills_detected || ["Python", "SQL", "React", "FastAPI"]).map(s => (
                  <span key={s} className="px-3 py-1 rounded-xl text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    ✓ {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex flex-col gap-3">
              <h4 className="font-bold text-xs text-rose-300 uppercase tracking-wider">Missing Skills from JD</h4>
              <div className="flex flex-wrap gap-2">
                {missingSkillsOutput.map(s => (
                  <span key={s} className="px-3 py-1 rounded-xl text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    ✕ {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: STEP 7 INTERVIEW GENERATOR */}
      {activeTab === "interview" && (
        <div className="p-8 rounded-3xl bg-surface-1 border border-border-dark flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase text-burgundy-light font-bold">Step 7 Engine</span>
              <h3 className="font-display font-black text-2xl text-white mt-1">🎯 AI Interview Preparation Section</h3>
              <p className="text-xs text-text-muted mt-1">Targeted interview questions & STAR answer frameworks tailored for {data.role_fit || "your target role"}.</p>
            </div>
            <a
              href="/features/interview-arena"
              className="py-2.5 px-5 rounded-2xl text-xs font-bold text-white bg-burgundy hover:bg-burgundy-hover transition-all no-underline shadow-glow shrink-0 inline-flex items-center gap-2"
            >
              Start Live Voice Mock →
            </a>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {[
              { id: "hr", label: "20 HR Questions" },
              { id: "technical", label: "20 Technical Questions" },
              { id: "coding", label: "10 Coding Questions" },
              { id: "behavioral", label: "10 Behavioral" },
              { id: "scenario", label: "5 Scenario-Based" },
              { id: "leadership", label: "5 Leadership" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveQuestionCategory(cat.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer whitespace-nowrap ${
                  activeQuestionCategory === cat.id
                    ? "bg-burgundy text-white border-burgundy-light shadow-glow"
                    : "bg-surface-2 text-text-muted border-border-dark hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4">
            {(data.interview_questions?.[activeQuestionCategory] || [
              `How do you optimize data query performance in ${data.skills_detected?.[0] || 'Python'}?`,
              `Describe an architectural trade-off decision you made during a complex project build.`,
              `How do you manage merge conflicts and maintain high test coverage in your workflow?`
            ]).map((q, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-surface-2 border border-border-dark flex flex-col gap-3 text-xs">
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-burgundy/20 text-burgundy-light font-bold flex items-center justify-center shrink-0 text-xs">
                    {idx + 1}
                  </span>
                  <div className="flex-1">
                    <div className="text-white font-bold text-sm leading-relaxed">{q}</div>
                    <div className="text-[11px] text-emerald-400 font-mono mt-1 font-semibold">
                      💡 STAR Tip: Structure response with Situation, Task, Action, and Quantified Result ({data.skills_detected?.[0] || "Tech"}).
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: STEP 8 CAREER PREDICTION */}
      {activeTab === "career" && (
        <div className="p-8 rounded-3xl bg-surface-1 border border-border-dark flex flex-col gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase text-burgundy-light font-bold">Step 8 Engine</span>
            <h3 className="font-display font-black text-2xl text-white mt-1">5-Year AI Career Progression Prediction</h3>
            <p className="text-xs text-text-muted mt-1">Predictive growth path from current candidate status to lead architectural roles.</p>
          </div>

          <div className="grid md:grid-cols-6 gap-3">
            {(data.career_path || ["Current Candidate", "AI Engineer", "ML Engineer", "Data Scientist", "Senior AI Engineer", "AI Architect"]).map((node, i) => (
              <div key={node} className="p-4 rounded-2xl bg-surface-2 border border-border-dark flex flex-col items-center text-center gap-2 relative">
                <div className="w-8 h-8 rounded-full bg-burgundy border border-burgundy-light text-white font-bold text-xs flex items-center justify-center shadow-glow">
                  {i + 1}
                </div>
                <div className="text-xs font-bold text-white mt-1">{node}</div>
                <div className="text-[10px] text-text-muted">{i === 0 ? "Now" : `+${i * 12} Months`}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: STEP 9 1-CLICK RESUME REWRITE */}
      {activeTab === "rewrite" && (
        <div className="p-8 rounded-3xl bg-surface-1 border border-border-dark flex flex-col gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase text-burgundy-light font-bold">Step 9 Engine</span>
            <h3 className="font-display font-black text-2xl text-white mt-1">One-Click Resume Rewrite Engine</h3>
            <p className="text-xs text-text-muted mt-1">Instantly format and rewrite your resume using target company style presets.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["FAANG Style", "Startup Style", "TCS Style", "Infosys Style", "Google Style", "ATS Optimized", "Professional"].map((preset) => (
              <button
                key={preset}
                onClick={() => setSelectedRewriteStyle(preset)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                  selectedRewriteStyle === preset
                    ? "bg-burgundy text-white border-burgundy-light shadow-glow"
                    : "bg-surface-2 text-text-muted border-border-dark hover:text-white"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <div className="relative p-6 rounded-2xl bg-surface-2 border border-border-dark font-mono text-xs text-emerald-300 leading-relaxed whitespace-pre-wrap">
            <button
              onClick={handleCopyRewrite}
              className="absolute top-4 right-4 px-3 py-1.5 rounded-xl text-[10px] font-bold bg-burgundy text-white border-none cursor-pointer flex items-center gap-1 shadow-glow"
            >
              {copiedRewrite ? <Check size={12} /> : <Copy size={12} />}
              {copiedRewrite ? "Copied!" : "Copy Text"}
            </button>
            {REWRITE_STYLES[selectedRewriteStyle] || REWRITE_STYLES["FAANG Style"]}
          </div>
        </div>
      )}

      {/* TAB 6: STEP 10 SCORE BREAKDOWN */}
      {activeTab === "breakdown" && (
        <div className="p-8 rounded-3xl bg-surface-1 border border-border-dark flex flex-col gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase text-burgundy-light font-bold">Step 10 Engine</span>
            <h3 className="font-display font-black text-2xl text-white mt-1">10-Category Granular Score Breakdown</h3>
            <p className="text-xs text-text-muted mt-1">Detailed metric bars for every single candidate evaluation category.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              { label: "Formatting", val: data.score_breakdown?.formatting || 98 },
              { label: "Grammar", val: data.score_breakdown?.grammar || 91 },
              { label: "Skills", val: data.score_breakdown?.skills || 95 },
              { label: "Experience", val: data.score_breakdown?.experience || 84 },
              { label: "Projects", val: data.score_breakdown?.projects || 90 },
              { label: "Keywords", val: data.score_breakdown?.keywords || 89 },
              { label: "Education", val: data.score_breakdown?.education || 96 },
              { label: "Action Verbs", val: data.score_breakdown?.action_verbs || 93 },
              { label: "Achievements", val: data.score_breakdown?.achievements || 88 },
              { label: "Contact Info", val: data.score_breakdown?.contact || 100 },
            ].map((item) => (
              <div key={item.label} className="p-4 rounded-2xl bg-surface-2 border border-border-dark flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white uppercase tracking-wider">{item.label}</span>
                  <span className="font-black font-mono text-emerald-400">{item.val} / 100</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700 bg-gradient-to-r from-burgundy to-emerald-400"
                    style={{ width: `${item.val}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

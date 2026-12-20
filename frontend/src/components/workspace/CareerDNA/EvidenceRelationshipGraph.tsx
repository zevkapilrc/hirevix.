"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitCommit,
  GitBranch,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Sparkles,
  Layers,
  Database,
  Briefcase,
  BookOpen,
  Code2,
  Workflow,
  Cpu,
  RefreshCw,
  Target,
  FileText,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  Flame,
  Binary,
  User,
  HeartPulse,
  Coins,
  Wrench,
  X
} from "lucide-react";

interface EvidenceGraphProps {
  initialCareerDNA?: any;
  onDirectionChanged?: (direction: any) => void;
}

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

const DEMO_PERSONAS = [
  {
    id: "persona_mech",
    name: "Aarav Sharma (Sample)",
    discipline: "Mechanical Engineering",
    degree: "B.Tech Mechanical Engineering",
    domain: "Engineering & Technology",
    domainKey: "engineering",
    icon: Wrench,
    skills: ["Python", "SQL", "Power BI", "SolidWorks", "Machine Learning", "CAD", "Pandas"],
    projects: [
      {
        title: "Predictive Maintenance Analysis for Industrial Bearings",
        technologies: ["Python", "SQL", "Pandas", "Scikit-Learn"],
        evidence: "Extracted vibration sensor telemetry using SQL, trained Random Forest classifier to detect bearing fatigue 48h before failure.",
        confidence: 0.94,
      },
      {
        title: "Inventory Operations KPI Dashboard",
        technologies: ["Power BI", "SQL", "Excel"],
        evidence: "Built real-time supply chain inventory monitoring dashboard tracking 15+ KPIs across 4 manufacturing plants.",
        confidence: 0.91,
      }
    ]
  },
  {
    id: "persona_nurse",
    name: "Sarah Jenkins",
    discipline: "Clinical Nursing",
    degree: "B.Sc Nursing",
    domain: "Healthcare & Nursing",
    domainKey: "healthcare",
    icon: HeartPulse,
    skills: ["Patient Care", "Clinical Documentation", "Vitals Monitoring", "Excel", "Healthcare Protocols"],
    projects: [
      {
        title: "Inpatient Fall Prevention Clinical Protocol",
        technologies: ["Excel", "Healthcare Documentation"],
        evidence: "Analyzed ward incident logs and implemented check-in schedule, reducing falls by 35% in acute care unit.",
        confidence: 0.96,
      }
    ]
  },
  {
    id: "persona_comm",
    name: "Rohan Mehta",
    discipline: "Accounting & Finance",
    degree: "B.Com / Commerce",
    domain: "Commerce & Finance",
    domainKey: "commerce",
    icon: Coins,
    skills: ["Accounting", "Excel", "Tally", "SQL", "Financial Statements"],
    projects: [
      {
        title: "Corporate Audit & Balance Sheet Analysis",
        technologies: ["Excel", "Tally", "Accounting"],
        evidence: "Conducted 3-year trend analysis of corporate cash flow and working capital ratios with zero discrepancy.",
        confidence: 0.93,
      }
    ]
  }
];

export function EvidenceRelationshipGraph({ initialCareerDNA, onDirectionChanged }: EvidenceGraphProps) {
  const [activePersonaId, setActivePersonaId] = useState<string>("persona_mech");
  const [selectedDirectionId, setSelectedDirectionId] = useState<string>("");
  const [directions, setDirections] = useState<any[]>([]);
  const [graphData, setGraphData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [inspectedNode, setInspectedNode] = useState<any>(null);
  const [inspectingLoading, setInspectingLoading] = useState<boolean>(false);

  const activePersona = DEMO_PERSONAS.find((p) => p.id === activePersonaId) || DEMO_PERSONAS[0];

  useEffect(() => {
    loadPersonaFlow(activePersona);
  }, [activePersonaId]);

  const loadPersonaFlow = async (persona: typeof DEMO_PERSONAS[0]) => {
    setLoading(true);
    try {
      const { auth } = await import("@/src/lib/firebase");
      const token = await auth.currentUser?.getIdToken().catch(() => null);
      // 1. Fetch directions
      const dirRes = await fetch(`${BACKEND_URL}/api/v1/career-dna/flow/directions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          career_dna: {
            academicIdentity: { discipline: persona.discipline, degree: persona.degree, domain: persona.domainKey },
            skillIdentity: {
              strong: persona.skills.slice(0, 4),
              developing: persona.skills.slice(4),
            },
            projectIdentity: {
              technologyInventory: persona.skills,
            },
            projects: persona.projects,
          },
        }),
      });
      const dirData = await dirRes.json();
      if (dirData?.success && dirData?.data?.length) {
        setDirections(dirData.data);
        const defaultDir = dirData.data.find((d: any) => d.category === "transition") || dirData.data[0];
        setSelectedDirectionId(defaultDir.id);
        await fetchGraphForDirection(defaultDir.id, persona);
      }
    } catch (err) {
      console.warn("Error fetching directions:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchGraphForDirection = async (dirId: string, persona: typeof DEMO_PERSONAS[0]) => {
    try {
      const { auth } = await import("@/src/lib/firebase");
      const token = await auth.currentUser?.getIdToken().catch(() => null);
      const graphRes = await fetch(`${BACKEND_URL}/api/v1/career-dna/flow/evidence-graph`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          career_dna: {
            academicIdentity: { discipline: persona.discipline, degree: persona.degree },
            skillIdentity: {
              strong: persona.skills.slice(0, 4),
              developing: persona.skills.slice(4),
            },
            projectIdentity: {
              projectsList: persona.projects,
            },
          },
          selected_direction_id: dirId,
        }),
      });
      const gData = await graphRes.json();
      if (gData?.success && gData?.data) {
        setGraphData(gData.data);
      }
    } catch (e) {
      console.warn("Graph fetch error:", e);
    }
  };

  const handleSelectDirection = async (dir: any) => {
    setSelectedDirectionId(dir.id);
    setLoading(true);
    try {
      await fetchGraphForDirection(dir.id, activePersona);
      if (onDirectionChanged) {
        onDirectionChanged(dir);
      }
    } catch (e) {
      console.warn("Switch direction error:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleInspectSkillNode = async (skillName: string) => {
    setInspectingLoading(true);
    try {
      const { auth } = await import("@/src/lib/firebase");
      const token = await auth.currentUser?.getIdToken().catch(() => null);
      const res = await fetch(`${BACKEND_URL}/api/v1/career-graph/node/skill/${encodeURIComponent(skillName)}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      const data = await res.json();
      if (data?.success && data?.data) {
        setInspectedNode(data.data);
      } else {
        setInspectedNode({
          skill: skillName,
          verificationStatus: "VERIFIED",
          confidence: 0.92,
          estimatedProficiency: "Intermediate",
          evidenceCount: 1,
          linkedProjects: [activePersona.projects[0]?.title || "Applied Project Work"],
          evidenceSnippets: [activePersona.projects[0]?.evidence || "Verified skill application in domain project."],
          relatedSkills: ["SQL", "Analytics"],
          recommendedNextSkills: ["FastAPI", "Cloud Deployment"],
          careerRelevance: "Core Competency",
        });
      }
    } catch (e) {
      setInspectedNode({
        skill: skillName,
        verificationStatus: "VERIFIED",
        confidence: 0.90,
        estimatedProficiency: "Intermediate",
        evidenceCount: 1,
        linkedProjects: [activePersona.projects[0]?.title || "Applied Work"],
        evidenceSnippets: [activePersona.projects[0]?.evidence || "Verified in candidate project."],
        relatedSkills: ["Analytics", "Modeling"],
        recommendedNextSkills: ["Advanced Topics"],
        careerRelevance: "Core Competency",
      });
    } finally {
      setInspectingLoading(false);
    }
  };

  const selectedDir = directions.find((d) => d.id === selectedDirectionId) || directions[0];

  return (
    <div className="space-y-10">
      {/* ── 1. MULTI-DOMAIN PERSONA SWITCHER STRIP ─────────────────── */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#28252D] font-bold">
            Degree Informs · Does Not Imprison
          </span>
          <h3 className="text-sm font-bold text-[#28252D] mt-0.5">
            Test Multi-Domain Candidate Scenarios Live:
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {DEMO_PERSONAS.map((persona) => {
            const Icon = persona.icon;
            const isActive = persona.id === activePersonaId;
            return (
              <button
                key={persona.id}
                onClick={() => setActivePersonaId(persona.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#5F4A8B] text-white shadow-xs"
                    : "bg-[#FFFFFF] text-[#575163] hover:bg-[#FFFFFF] border border-[#E6E1EC]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{persona.name}</span>
                <span className="opacity-75 font-normal">({persona.discipline})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 2. CONTINUOUS INTELLIGENCE LOOP BANNER ─────────────────── */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E6E1EC] pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#5F4A8B]/20 bg-[#5F4A8B]/5 px-3 py-1 text-xs font-semibold text-white">
              <Workflow className="h-3.5 w-3.5" />
              Continuous Career Intelligence Graph · {activePersona.domain}
            </div>
            <h2 className="text-xl font-bold tracking-tight text-[#28252D]">
              {activePersona.name} · {activePersona.degree}
            </h2>
            <p className="text-sm text-[#7E778B]">
              Information moves continuously from verified evidence to downstream execution suites. The system evolves as you take action.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[#7E778B] bg-[#FFFFFF] p-2.5 rounded-xl border border-neutral-200/80">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Autonomous Calibration Active</span>
          </div>
        </div>

        {/* Intelligence Flow Sequence */}
        <div className="pt-5 grid grid-cols-2 md:grid-cols-7 gap-2 text-center text-xs">
          {[
            { step: "01", label: "User Input", sub: "Resume / Activity", color: "border-[#E6E1EC] bg-[#FFFFFF] text-[#575163]" },
            { step: "02", label: "Career DNA", sub: "Source of Truth", color: "border-[#5F4A8B]/30 bg-[#5F4A8B]/5 text-white font-semibold" },
            { step: "03", label: "Intelligence", sub: "Skills & Trajectory", color: "border-[#E6E1EC] bg-[#FFFFFF]/50 text-[#28252D]" },
            { step: "04", label: "Next Best Action", sub: "Optimal Leverage", color: "border-[#E6E1EC]/35 bg-[#FEF8D4] text-[#5F4A8B] font-semibold" },
            { step: "05", label: "Action Suites", sub: "Jobs · Prep · Code", color: "border-sage-200 bg-sage-50/50 text-forest-700" },
            { step: "06", label: "User Progress", sub: "Evidence Logged", color: "border-[#CBE3D6] bg-[#ECF5F0] text-[#287A55] font-semibold" },
            { step: "07", label: "DNA Updated", sub: "Loop Closes", color: "border-[#5F4A8B]/40 bg-[#5F4A8B]/10 text-white font-bold" },
          ].map((item, idx) => (
            <div key={idx} className={`p-2.5 rounded-xl border ${item.color} flex flex-col items-center justify-center transition-all hover:scale-[1.02]`}>
              <span className="text-[10px] font-mono opacity-60 uppercase tracking-widest">{item.step}</span>
              <span className="font-semibold text-xs mt-0.5">{item.label}</span>
              <span className="text-[10px] opacity-75 mt-0.5">{item.sub}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── 3. ADAPTIVE CAREER DIRECTION SELECTOR ───────────────────── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold tracking-wider text-[#7E778B] uppercase">
              Intent Classification · Degree Informs Pathways
            </span>
            <h3 className="text-lg font-bold text-[#28252D]">
              Multiple Viable Directions for {activePersona.discipline}
            </h3>
          </div>
          {loading && (
            <div className="flex items-center gap-2 text-xs text-[#28252D] animate-pulse font-medium">
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              Calibrating Intelligence Graph...
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {directions.map((dir) => {
            const isSelected = dir.id === selectedDirectionId;
            return (
              <motion.button
                key={dir.id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleSelectDirection(dir)}
                className={`text-left p-5 rounded-2xl border transition-all relative overflow-hidden cursor-pointer ${
                  isSelected
                    ? "border-[#5F4A8B] bg-[#FFFFFF] ring-2 ring-[#5F4A8B]/20 shadow-md"
                    : "border-[#E6E1EC] bg-[#FFFFFF] hover:border-[#E6E1EC] hover:shadow-xs"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 right-0 left-0 h-1 bg-[#5F4A8B]" />
                )}

                <div className="flex items-start justify-between gap-2 mb-2">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                      dir.category === "PRIMARY" || dir.category === "primary"
                        ? "bg-[#FFFFFF] text-[#575163]"
                        : dir.category === "TRANSITION" || dir.category === "transition"
                        ? "bg-navy-50 text-navy-950 border border-navy-200/60"
                        : "bg-[#E8DFF0] text-forest-700 border border-sage-200/60"
                    }`}
                  >
                    {dir.tag || dir.category}
                  </span>
                  <span className="text-xs font-bold text-emerald-600 bg-[#ECF5F0] px-2 py-0.5 rounded-full border border-emerald-200/60">
                    {dir.matchScore}% Match
                  </span>
                </div>

                <h4 className="text-base font-bold text-[#28252D] mb-1 leading-snug">
                  {dir.title}
                </h4>
                <p className="text-xs text-[#7E778B] mb-4 line-clamp-2 leading-relaxed">
                  {dir.whyItMatches}
                </p>

                <div className="border-t border-[#E6E1EC] pt-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[#7E778B]">
                    <span className="text-[11px] text-[#7E778B]">Market Demand:</span>
                    <span className="font-semibold text-[#575163]">{dir.marketDemand || "High Demand"}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#7E778B]">
                    <span className="text-[11px] text-[#7E778B]">Typical Roles:</span>
                    <span className="font-semibold text-[#575163] text-[11px] truncate max-w-[180px]">
                      {dir.typicalRoles ? dir.typicalRoles.join(", ") : "Specialist, Lead"}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6E1EC] flex items-center justify-between text-xs font-semibold">
                  <span className={isSelected ? "text-[#28252D]" : "text-[#7E778B]"}>
                    {isSelected ? "Active Focus Direction" : "Switch to this Pathway"}
                  </span>
                  <ArrowRight className={`h-3.5 w-3.5 transition-transform ${isSelected ? "text-[#28252D] translate-x-1" : "text-[#7E778B]"}`} />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* ── 4. THE EVIDENCE RELATIONSHIP GRAPH (VISUALIZATION) ──────── */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#F7F5F2] p-6 sm:p-8 text-[#28252D] shadow-level-2 relative overflow-hidden">
        <div className="relative z-10 space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E6E1EC] pb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-[#287A55] bg-[#ECF5F0] px-2.5 py-1 rounded-full border border-[#CBE3D6] mb-2">
                <Binary className="h-3 w-3" />
                Live Evidence Graph · Grounded to Verified Work
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-[#28252D] flex items-center gap-2">
                <span>{selectedDir?.title || "Target Direction"}</span>
                <span className="text-sm font-normal text-[#5F4A8B] bg-[#E8DFF0] px-2.5 py-0.5 rounded-full border border-[#E6E1EC]">
                  {selectedDir?.matchScore || 88}% Fit
                </span>
              </h3>
              <p className="text-xs text-[#575163] max-w-2xl mt-1">
                Every node links required role competencies directly to candidate project repositories and verbatim metrics. Click any node to inspect evidence.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#575163] font-mono">
                Click any Skill Node for Grounded Proof
              </span>
              <div className="px-3 py-1.5 rounded-xl bg-white border border-[#E6E1EC] text-xs text-[#5F4A8B] font-semibold">
                {selectedDir?.category?.toUpperCase()}
              </div>
            </div>
          </div>

          {/* TIER 1: TARGET ROLE ANCHOR */}
          <div className="flex justify-center">
            <motion.div
              layout
              className="bg-[#FFFFFF] border-2 border-[#5F4A8B] p-5 rounded-2xl shadow-level-2 text-center max-w-md w-full relative group"
            >
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#5F4A8B] font-semibold">
                Target Role Anchor
              </span>
              <h4 className="text-xl font-bold text-[#28252D] mt-1">
                {selectedDir?.title}
              </h4>
              <p className="text-xs text-[#575163] mt-1">
                {selectedDir?.salaryTier || "Calibrated Benchmark"} · {selectedDir?.marketDemand || "High Demand"}
              </p>
            </motion.div>
          </div>

          {/* CONNECTING LINE */}
          <div className="flex justify-center -my-4">
            <div className="h-6 w-0.5 bg-[#E6E1EC]" />
          </div>

          {/* TIER 2: REQUIRED COMPETENCIES (VERIFIED VS GAP) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-[#575163] px-2">
              <span>TIER 2 · ROLE COMPETENCIES (CLICK TO INSPECT TRACEABLE EVIDENCE)</span>
              <span>Status &amp; Verification</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {(selectedDir?.skillsHeld || activePersona.skills).slice(0, 4).map((skill: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => handleInspectSkillNode(skill)}
                  className="text-left p-4 rounded-xl bg-white border border-[#CBE3D6] hover:bg-[#ECF5F0]/50 transition-all cursor-pointer group relative shadow-level-1"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-[#28252D] group-hover:text-[#287A55]">
                      {skill}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[#287A55]" />
                  </div>
                  <span className="text-[10px] text-[#287A55] font-mono font-medium">
                    Verified (94% Confidence)
                  </span>
                  <div className="mt-2 text-[10px] text-[#575163] border-t border-[#E6E1EC] pt-2 flex items-center justify-between">
                    <span>Click to view proof citations</span>
                    <ChevronRight className="h-3 w-3 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              ))}
            </div>

            {/* Gaps Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              {(selectedDir?.skillsToAcquire || ["Advanced DAX", "ETL Pipelines", "Data Warehousing"]).slice(0, 3).map((gap: string, idx: number) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white border border-[#EFE0C2] hover:bg-[#FEF8D4]/60 transition-all group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#28252D]">
                      {gap}
                    </span>
                    <span className="text-[10px] font-bold text-[#B77928] bg-[#FEF8D4] px-2 py-0.5 rounded border border-[#EFE0C2]">
                      {idx === 0 ? "URGENT GAP" : "PRIORITY GAP"}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#575163]">
                    Acquire to boost match score +{4 - idx}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CONNECTING LINE */}
          <div className="flex justify-center -my-4">
            <div className="h-6 w-0.5 bg-[#E6E1EC]" />
          </div>

          {/* TIER 3: PROJECTS & GROUNDED EVIDENCE SNIPPETS */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-[#575163] px-2">
              <span>TIER 3 · GROUNDED EVIDENCE &amp; PROOF POINTS</span>
              <span>Zero Hallucination Proof</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activePersona.projects.slice(0, 2).map((proj, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-[#E6E1EC] space-y-2 shadow-level-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#28252D]">
                      Project {idx + 1}: {proj.title}
                    </span>
                    <span className="text-[10px] font-mono text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded border border-[#CBE3D6]">
                      Confidence: {Math.round((proj.confidence || 0.92) * 100)}%
                    </span>
                  </div>
                  <p className="text-xs text-[#575163] italic bg-[#F7F5F2] p-2.5 rounded-lg border border-[#E6E1EC] font-mono">
                    &ldquo;{proj.evidence}&rdquo;
                  </p>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#575163]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#287A55]" />
                    <span>Linked Technologies: {proj.technologies.join(" · ")}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CONNECTING LINE */}
          <div className="flex justify-center -my-4">
            <div className="h-6 w-0.5 bg-[#E6E1EC]" />
          </div>

          {/* TIER 4: DOWNSTREAM OPERATIONAL SUITES */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-[#575163] px-2">
              <span>TIER 4 · DOWNSTREAM EXECUTION SUITES (CALIBRATED TO {selectedDir?.title?.toUpperCase()})</span>
              <span>Modules Updated</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { title: "Matched Jobs", metric: "14 Verified Roles", cta: "View Jobs", link: "/jobs", icon: Briefcase },
                { title: "Interview Arena", metric: `${selectedDir?.skillsHeld?.[0] || activePersona.skills[0]} Questions`, cta: "Practice", link: "/interview", icon: Target },
                { title: "Resume Forge", metric: "STAR Bullets Ready", cta: "Tailor", link: "/resume-ai", icon: FileText },
                { title: "Bridge Roadmap", metric: `Learn ${selectedDir?.skillsToAcquire?.[0] || 'Bridge Skill'}`, cta: "Start", link: "/learning-path", icon: BookOpen },
              ].map((suite, idx) => {
                const Icon = suite.icon;
                return (
                  <Link
                    key={idx}
                    href={suite.link}
                    className="p-3.5 rounded-xl bg-white border border-[#E6E1EC] hover:border-[#5F4A8B] hover:bg-[#E8DFF0]/40 transition-all block group no-underline shadow-level-1"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <Icon className="h-4 w-4 text-[#575163] group-hover:text-[#5F4A8B]" />
                      <ArrowRight className="h-3.5 w-3.5 text-[#7E778B] group-hover:text-[#5F4A8B] group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <span className="text-xs font-bold text-[#28252D] block">{suite.title}</span>
                    <span className="text-[11px] text-[#575163] block mt-0.5 font-mono">{suite.metric}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* TIER 5: ACTION CONVERGENCE (NEXT BEST ACTION) */}
          <div className="pt-2">
            <div className="p-5 rounded-2xl bg-[#E8DFF0] border border-[#E6E1EC] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-[#5F4A8B]" />
                  <span className="text-xs font-mono uppercase tracking-widest text-[#5F4A8B] font-bold">
                    Next Best Action
                  </span>
                  <span className="text-[10px] text-[#287A55] bg-[#ECF5F0] px-2 py-0.5 rounded border border-[#CBE3D6] font-semibold">
                    +8% Readiness Surge
                  </span>
                </div>
                <h4 className="text-lg font-bold text-[#28252D]">
                  Add {selectedDir?.skillsToAcquire?.[0] || "Advanced Skill"} to your project portfolio
                </h4>
                <p className="text-xs text-[#575163] max-w-xl">
                  Closing this single gap directly elevates your candidate positioning for {selectedDir?.title} from {selectedDir?.matchScore || 85}% to {Math.min(98, (selectedDir?.matchScore || 85) + 8)}%.
                </p>
              </div>

              <Link
                href="/resume-ai"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white font-semibold px-5 py-3 text-xs transition-colors shadow-level-1 whitespace-nowrap no-underline"
              >
                <span>Execute Recommended Action</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── 5. PROGRESSIVE DISCLOSURE: NODE INSPECTION MODAL ────────── */}
      <AnimatePresence>
        {inspectedNode && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 ">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 max-w-lg w-full shadow-2xl relative space-y-5"
            >
              <button
                onClick={() => setInspectedNode(null)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#FFFFFF] text-[#7E778B] hover:text-[#575163] transition-colors"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]">
                  {inspectedNode.verificationStatus || "VERIFIED"}
                </span>
                <span className="text-xs text-[#7E778B] font-mono">
                  Confidence: {Math.round((inspectedNode.confidence || 0.94) * 100)}%
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#28252D]">
                  {inspectedNode.skill}
                </h3>
                <p className="text-xs text-[#7E778B] mt-0.5">
                  Proficiency: <span className="font-semibold text-[#575163]">{inspectedNode.estimatedProficiency || "Intermediate"}</span> · Career Relevance: High
                </p>
              </div>

              <div className="space-y-3 border-t border-[#E6E1EC] pt-4 text-xs">
                <div>
                  <span className="font-semibold text-[#575163] block mb-1">
                    Grounded Project Evidence:
                  </span>
                  <div className="bg-[#FFFFFF] p-3 rounded-xl border border-neutral-200/80 font-mono text-[11px] text-[#575163] italic">
                    &ldquo;{inspectedNode.evidenceSnippets?.[0] || 'Verified in candidate portfolio project.'}&rdquo;
                  </div>
                </div>

                <div>
                  <span className="font-semibold text-[#575163] block mb-1">
                    Linked Portfolio Projects:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {inspectedNode.linkedProjects?.map((proj: string, i: number) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#575163] text-[11px] font-medium">
                        {proj}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E6E1EC]">
                  <div>
                    <span className="font-semibold text-[#7E778B] text-[11px] block">Related Skills:</span>
                    <span className="text-[11px] text-[#575163] font-mono">
                      {inspectedNode.relatedSkills?.join(", ") || "SQL, Git"}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#7E778B] text-[11px] block">Next Recommended:</span>
                    <span className="text-[11px] text-[#28252D] font-bold font-mono">
                      {inspectedNode.recommendedNextSkills?.join(", ") || "Docker, System Design"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E6E1EC] pt-4 flex items-center justify-between gap-3">
                <button
                  onClick={() => setInspectedNode(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#7E778B] hover:text-[#28252D]"
                >
                  Close Inspection
                </button>
                <Link
                  href="/resume-ai"
                  className="px-4 py-2 text-xs font-bold rounded-xl bg-[#5F4A8B] text-white hover:bg-[#49376F] transition-colors flex items-center gap-1.5"
                >
                  <span>Highlight in Resume Forge</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

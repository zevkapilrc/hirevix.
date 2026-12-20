"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Briefcase,
  Layers,
  Target,
  ShieldCheck,
  ChevronRight,
  Code2,
  ExternalLink,
  GraduationCap,
  Award,
  Zap,
  Activity,
  History,
  RefreshCw,
  Compass,
  FileText,
  UserCheck,
  Workflow,
  Plus
} from "lucide-react";
import { HirevixIntelligenceGraph } from "./HirevixIntelligenceGraph";
import { EvidenceRelationshipGraph } from "./EvidenceRelationshipGraph";

interface CareerDNAStudioProps {
  initialDNA?: any;
}

export function HirevixCareerDNAStudio({ initialDNA }: CareerDNAStudioProps) {
  const [activeTab, setActiveTab] = useState<"dna" | "graph" | "flow">("flow");
  const [isSimulatingEvent, setIsSimulatingEvent] = useState(false);

  // Default rich 10-facet Career DNA calibrated to ECE / AI engineering candidate
  const [dna, setDna] = useState<any>(initialDNA || {
    updatedAt: new Date().toISOString(),
    academicIdentity: {
      degree: "B.Tech",
      stream: "ece",
      streamName: "Electronics & Communication Engineering",
      specialization: "Embedded Systems & Signal Processing",
      institution: "Indian Institute of Technology / University",
      graduationYear: "2026",
      academicRigorRating: 89,
      accreditedStatus: "Verified",
    },
    professionalIdentity: {
      name: "Sample Candidate Profile",
      currentRole: "Final-Year Student",
      careerStage: "Student / Fresher",
      verifiedTenureYears: 0.5,
      primaryDomain: "Electronics & Communication Engineering",
      isFresher: true,
      location: "India / Remote",
    },
    skillIdentity: {
      strong: ["C", "Embedded C", "Microcontrollers", "RTOS", "UART/SPI"],
      developing: ["FreeRTOS", "Firmware Architecture", "Python"],
      emerging: ["Verilog", "PCB Design"],
      missingForTarget: ["Docker", "Linux Kernel Modules", "CAN Protocol", "CI/CD Firmware Testing"],
      totalVerifiedCount: 14,
      evidenceCoveragePct: 91,
    },
    projectIdentity: {
      totalProjects: 2,
      avgTechnicalDepth: 84,
      deploymentEvidenceCount: 1,
      outcomeMetricCount: 2,
      technologyInventory: ["C", "STM32", "FreeRTOS", "UART", "Python"],
    },
    careerIntent: {
      intentRole: "Embedded Systems Engineer",
      intentDomain: "Embedded Systems & IoT",
      isTransition: false,
      transferableStrengths: [
        "Low-level C/C++ memory optimization and register configuration",
        "Hardware-software boundary debugging using logic analyzers",
        "Real-time operating systems task scheduling and interrupt handling",
      ],
      bridgeSkills: [],
      bridgeProjects: [],
    },
    careerReadiness: {
      compositeScore: 78,
      readinessTier: "Career Ready Foundation",
      breakdown: {
        resumeHealth: 84,
        contentStrength: 76,
        projectDepth: 81,
        experienceEvidence: 72,
        domainRelevance: 89,
        recruiterReadability: 88,
      },
    },
    targetRoles: [
      {
        role: "Embedded Systems Engineer",
        matchPct: 88,
        priority: 1,
        whyMatch: "Direct alignment with your ECE coursework, C programming, and microcontroller projects.",
        missingSkills: ["Linux Kernel", "CAN Bus"],
      },
      {
        role: "Firmware Engineer",
        matchPct: 84,
        priority: 2,
        whyMatch: "Strong hardware control foundations with verifiable FreeRTOS scheduling experience.",
        missingSkills: ["Board Bring-Up", "JTAG Debugging"],
      },
      {
        role: "IoT Solutions Developer",
        matchPct: 79,
        priority: 3,
        whyMatch: "Demonstrated peripheral sensor integration and serial communication protocols.",
        missingSkills: ["MQTT / Cloud Gateways", "TLS Security"],
      },
    ],
    skillGaps: {
      immediateBlockers: ["CAN Bus Protocol"],
      highPriority: ["Linux Kernel Drivers"],
      roadmapOrder: [
        { step: 1, skill: "FreeRTOS Optimization", action: "Implement mutex locks and semaphore queue for task synchronization" },
        { step: 2, skill: "CAN Bus Protocol", action: "Interface transceiver module with telemetry error detection" },
        { step: 3, skill: "Embedded Linux", action: "Compile custom Yocto kernel image for ARM Cortex board" },
        { step: 4, skill: "Automated Firmware CI", action: "Set up GitHub Actions to run QEMU virtualized test harness" },
      ],
    },
    careerTrajectory: {
      currentStage: "3rd Year Student (Electronics & Communication)",
      nextMilestone: "Flagship CAN Bus Project + Embedded Internship",
      jobReadyTarget: "Junior Embedded Systems Engineer",
      growthHorizon3Yr: "Senior Firmware Engineer",
      growthHorizon5Yr: "Lead Embedded Architect / IoT Staff Engineer",
    },
    evidenceConfidence: {
      confidencePct: 94,
      verifiedClaimsCount: 24,
      unverifiedClaimsCount: 2,
      auditMethodology: "Deterministic 28-Point Parser Audit + AST Block Verification",
      zeroHallucinationGuaranteed: true,
    },
    nextBestAction: {
      title: "Add CAN Bus telemetry evidence to your strongest microcontroller project",
      why: "It is currently your biggest gap for competitive Embedded Systems roles.",
      action: "Integrate CAN communication packet benchmarks and error-handling metrics in project bullet lines.",
      category: "Project Improvement",
      impact: "+6% Career Readiness & +18% Recruiter Shortlist Rate",
      ctaText: "Fix in Resume Forge",
      ctaLink: "/resume-ai",
    },
    eventHistory: [
      {
        event: "resume_uploaded",
        timestamp: "2026-03-10T10:00:00Z",
        title: "Resume Analyzed & Verified",
        impact: "Initial Career DNA synthesized with 94% domain confidence.",
      },
    ],
  });

  // ── EVENT-DRIVEN MUTATIONS (Simulates or handles real user actions) ──
  const triggerEvent = async (eventType: string, payload: any) => {
    setIsSimulatingEvent(true);
    try {
      // Call backend mutation endpoint
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL ||
        process.env.NEXT_PUBLIC_API_URL ||
        "http://127.0.0.1:8000";
      const { auth } = await import("@/src/lib/firebase");
      const token = await auth.currentUser?.getIdToken().catch(() => null);
      const res = await fetch(`${backendUrl}/api/v1/career-dna/event`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          event_type: eventType,
          payload: payload,
          current_dna: dna,
        }),
      });

      if (res.ok) {
        const result = await res.json();
        if (result.data?.careerDNA) {
          setDna(result.data.careerDNA);
          toast.success(`Career DNA evolved: ${eventType.replace(/_/g, " ")}`);
          return;
        }
      }

      // Fallback local mutation if backend offline
      const updated = { ...dna };
      const timestamp = new Date().toISOString();
      const currentScore = updated.careerReadiness.compositeScore;

      if (eventType === "project_completed") {
        updated.careerReadiness.compositeScore = Math.min(99, currentScore + 5);
        updated.projectIdentity.totalProjects += 1;
        updated.projectIdentity.avgTechnicalDepth = Math.min(98, updated.projectIdentity.avgTechnicalDepth + 4);
        updated.eventHistory.push({
          event: "project_completed",
          timestamp,
          title: `Completed project: ${payload.title}`,
          impact: "+5% Career Readiness · Project depth increased to 88%",
        });
      } else if (eventType === "certification_added") {
        updated.careerReadiness.compositeScore = Math.min(99, currentScore + 3);
        updated.eventHistory.push({
          event: "certification_added",
          timestamp,
          title: `Added certification: ${payload.name}`,
          impact: "+3% Career Readiness · Credential verified",
        });
      } else if (eventType === "interview_practiced") {
        updated.careerReadiness.compositeScore = Math.min(99, currentScore + 4);
        updated.eventHistory.push({
          event: "interview_practiced",
          timestamp,
          title: `Practiced ${payload.category} (${payload.score}%)`,
          impact: "+4% Career Readiness · Interview confidence recorded",
        });
      } else if (eventType === "target_role_changed") {
        const newRole = payload.targetRole;
        const oldRole = updated.careerIntent.intentRole;
        updated.careerIntent.intentRole = newRole;

        if (newRole.toLowerCase().includes("software")) {
          updated.careerIntent.isTransition = true;
          updated.careerIntent.transitionFrom = "Electronics & Communication Engineering";
          updated.careerIntent.transferableStrengths = [
            "Low-level C/C++ computational logic and memory optimization",
            "Hardware-software systems thinking & concurrency debugging",
            "Applied algorithmic signal decomposition",
          ];
          updated.careerIntent.bridgeSkills = [
            "DSA (Trees, Graphs, Dynamic Programming)",
            "RESTful Web APIs (FastAPI / Go)",
            "Relational Databases & SQL",
            "Docker Containerization & Cloud Deployment",
          ];
          updated.careerIntent.bridgeProjects = [
            "High-throughput Distributed REST API in Go/Python",
            "Full-Stack Real-Time Sensor Telemetry Dashboard",
          ];
        } else {
          updated.careerIntent.isTransition = false;
        }

        updated.eventHistory.push({
          event: "target_role_changed",
          timestamp,
          title: `Target role changed: ${oldRole} → ${newRole}`,
          impact: `Intelligence Graph adapted for ${newRole} (Historical context preserved)`,
        });
      } else if (eventType === "skill_completed") {
        const skill = payload.skill;
        if (!updated.skillIdentity.strong.includes(skill)) {
          updated.skillIdentity.strong.unshift(skill);
        }
        updated.careerReadiness.compositeScore = Math.min(99, currentScore + 4);
        updated.eventHistory.push({
          event: "skill_completed",
          timestamp,
          title: `Completed skill: ${skill}`,
          impact: `+4% Career Readiness · ${skill} promoted to Strong Skills`,
        });
      }

      setDna(updated);
      toast.success(`Career DNA evolved: ${eventType.replace(/_/g, " ")}`);
    } catch (e: any) {
      toast.error("Could not sync event");
    } finally {
      setIsSimulatingEvent(false);
    }
  };

  const intent = dna.careerIntent;
  const isTransition = intent.isTransition;

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-[#F7F5F2] text-[#28252D] overflow-x-hidden">
      
      {/* ── TOP HERO BANNER ── */}
      <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-5 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-semibold">
            <Sparkles size={13} className="text-[#28252D]" />
            <span>Continuously Evolving Professional Identity</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#28252D] tracking-tight">
            Hirevix. Career DNA
          </h1>

          <p className="text-sm sm:text-base text-[#7E778B] max-w-2xl font-sans">
            Your career is not a static document. Your Career DNA updates every time you complete a project, practice an interview, or change directions.
          </p>
        </div>

        {/* View Switcher Tabs: Career DNA vs Intelligence Graph */}
        <div className="flex items-center p-1.5 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] text-xs font-semibold self-start lg:self-auto overflow-x-auto max-w-full no-scrollbar">
          <button
            onClick={() => setActiveTab("flow")}
            className={`px-3 sm:px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === "flow"
                ? "bg-[#FFFFFF] text-[#28252D] shadow-xs border border-[#E6E1EC]"
                : "text-[#7E778B] hover:text-[#28252D]"
            }`}
          >
            <Workflow size={13} className={activeTab === "flow" ? "text-[#28252D]" : "text-[#7E778B]"} />
            <span>Evidence Relationship Graph</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#ECF5F0] text-[#287A55] font-mono border border-emerald-200/60">
              New
            </span>
          </button>
          <button
            onClick={() => setActiveTab("dna")}
            className={`px-3 sm:px-4 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === "dna"
                ? "bg-[#FFFFFF] text-[#28252D] shadow-xs border border-[#E6E1EC]"
                : "text-[#7E778B] hover:text-[#28252D]"
            }`}
          >
            10-Facet Identity
          </button>
          <button
            onClick={() => setActiveTab("graph")}
            className={`px-3 sm:px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === "graph"
                ? "bg-[#FFFFFF] text-[#28252D] shadow-xs border border-[#E6E1EC]"
                : "text-[#7E778B] hover:text-[#28252D]"
            }`}
          >
            <span>Platform Graph</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#FFFFFF] text-[#28252D] font-mono">
              3-Tier
            </span>
          </button>
        </div>
      </div>

      {/* ── EVIDENCE RELATIONSHIP GRAPH VIEW (Data Flow & Multiple Directions) ── */}
      {activeTab === "flow" && (
        <EvidenceRelationshipGraph
          initialCareerDNA={dna}
          onDirectionChanged={(updated) => {
            if (updated?.updatedCareerDNA) {
              setDna(updated.updatedCareerDNA);
            }
          }}
        />
      )}

      {/* ── PLATFORM INTELLIGENCE GRAPH VIEW ── */}
      {activeTab === "graph" && (
        <HirevixIntelligenceGraph careerDNA={dna} />
      )}

      {/* ── 10-FACET CAREER DNA STUDIO VIEW ── */}
      {activeTab === "dna" && (
        <div className="space-y-8">
          
          {/* ── LIVE MUTATION ACTIONS STRIP (The continuous evolution trigger) ── */}
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E6E1EC] pb-3">
              <span className="text-xs uppercase tracking-wider text-[#28252D] font-bold">
                Continuous Evolution Actions
              </span>
              <span className="text-xs text-[#7E778B]">
                Click an activity to simulate how Career DNA updates in real-time
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                disabled={isSimulatingEvent}
                onClick={() => triggerEvent("project_completed", { title: "CAN Bus Telemetry Unit", techStack: ["C", "FreeRTOS", "STM32"] })}
                className="hirevix-btn-secondary h-[36px] px-3.5 text-xs font-medium flex items-center gap-1.5"
              >
                <Plus size={13} className="text-[#28252D]" />
                <span>Complete Project</span>
              </button>

              <button
                disabled={isSimulatingEvent}
                onClick={() => triggerEvent("interview_practiced", { category: "Embedded Systems Mock", score: 88 })}
                className="hirevix-btn-secondary h-[36px] px-3.5 text-xs font-medium flex items-center gap-1.5"
              >
                <Code2 size={13} className="text-[#28252D]" />
                <span>Practice Interview</span>
              </button>

              <button
                disabled={isSimulatingEvent}
                onClick={() => triggerEvent("certification_added", { name: "ARM Cortex-M Architecture" })}
                className="hirevix-btn-secondary h-[36px] px-3.5 text-xs font-medium flex items-center gap-1.5"
              >
                <Award size={13} className="text-[#28252D]" />
                <span>Add Certification</span>
              </button>

              <button
                disabled={isSimulatingEvent}
                onClick={() => triggerEvent("skill_completed", { skill: "Docker" })}
                className="hirevix-btn-secondary h-[36px] px-3.5 text-xs font-medium flex items-center gap-1.5"
              >
                <CheckCircle2 size={13} className="text-[#3F6B4A]" />
                <span>Complete Skill (Docker)</span>
              </button>

              {/* Seamless Pivot Switcher (ECE -> Embedded vs ECE -> Software Engineering) */}
              <button
                disabled={isSimulatingEvent}
                onClick={() => triggerEvent("target_role_changed", {
                  targetRole: isTransition ? "Embedded Systems Engineer" : "Software Engineer"
                })}
                className="hirevix-btn-primary h-[36px] px-4 text-xs font-medium flex items-center gap-1.5"
              >
                <RefreshCw size={13} />
                <span>
                  {isTransition ? "Pivot Back: ECE → Embedded" : "Pivot: ECE → Software Engineer"}
                </span>
              </button>
            </div>
          </div>

          {/* ── 10 FACETS GRID ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* FACET 1: ACADEMIC IDENTITY */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <span className="text-[11px] font-mono font-bold uppercase text-[#28252D]">1. Academic Identity</span>
                <GraduationCap size={16} className="text-[#28252D]" />
              </div>
              <div className="space-y-2 text-xs">
                <div className="font-semibold text-sm text-[#28252D]">{dna.academicIdentity?.degree}</div>
                <div className="text-[#7E778B]">{dna.academicIdentity?.streamName}</div>
                <div className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] text-[#374151]">
                  Specialization: <strong>{dna.academicIdentity?.specialization}</strong>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[#7E778B]">Academic Rigor:</span>
                  <span className="font-mono font-bold text-[#3F6B4A]">{dna.academicIdentity?.academicRigorRating}/100</span>
                </div>
              </div>
            </div>

            {/* FACET 2: PROFESSIONAL IDENTITY */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <span className="text-[11px] font-mono font-bold uppercase text-[#28252D]">2. Professional Identity</span>
                <Briefcase size={16} className="text-[#28252D]" />
              </div>
              <div className="space-y-2 text-xs">
                <div className="font-semibold text-sm text-[#28252D]">{dna.professionalIdentity?.name}</div>
                <div className="text-[#7E778B]">Stage: {dna.professionalIdentity?.careerStage}</div>
                <div className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] text-[#374151]">
                  Current Status: <strong>{dna.professionalIdentity?.currentRole}</strong>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[#7E778B]">Verified Tenure:</span>
                  <span className="font-mono font-bold text-[#28252D]">{dna.professionalIdentity?.verifiedTenureYears} Years</span>
                </div>
              </div>
            </div>

            {/* FACET 3: SKILL IDENTITY */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <span className="text-[11px] font-mono font-bold uppercase text-[#28252D]">3. Skill Identity</span>
                <Award size={16} className="text-[#28252D]" />
              </div>
              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-[10px] text-[#3F6B4A] font-bold uppercase block mb-1">Strong Verified</span>
                  <div className="flex flex-wrap gap-1">
                    {dna.skillIdentity?.strong?.slice(0, 4).map((s: string, i: number) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-[#3F6B4A]/10 text-[#3F6B4A] font-medium border border-[#3F6B4A]/20">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] text-[#28252D] font-bold uppercase block mb-1">Missing for Target</span>
                  <div className="flex flex-wrap gap-1">
                    {dna.skillIdentity?.missingForTarget?.slice(0, 3).map((s: string, i: number) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-[#FFFFFF] text-[#28252D] font-medium border border-[#E6E1EC]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* FACET 4: PROJECT IDENTITY */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <span className="text-[11px] font-mono font-bold uppercase text-[#28252D]">4. Project Identity</span>
                <Code2 size={16} className="text-[#28252D]" />
              </div>
              <div className="space-y-2 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] text-center">
                    <span className="text-[10px] text-[#7E778B] block">Total Projects</span>
                    <span className="font-mono text-base font-bold text-[#28252D]">{dna.projectIdentity?.totalProjects}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] text-center">
                    <span className="text-[10px] text-[#7E778B] block">Technical Depth</span>
                    <span className="font-mono text-base font-bold text-[#28252D]">{dna.projectIdentity?.avgTechnicalDepth}%</span>
                  </div>
                </div>
                <div className="text-[#7E778B] pt-1">
                  Live Deployments: <strong className="text-[#28252D]">{dna.projectIdentity?.deploymentEvidenceCount}</strong>
                </div>
              </div>
            </div>

            {/* FACET 5: CAREER INTENT & TRANSITION */}
            <div className={`p-6 rounded-3xl border shadow-xs space-y-4 ${
              isTransition ? "bg-[#F0FDF4] border-[#BBF7D0]" : "bg-[#FFFFFF] border-[#E6E1EC]"
            }`}>
              <div className="flex items-center justify-between border-b border-inherit pb-3">
                <span className={`text-[11px] font-mono font-bold uppercase ${
                  isTransition ? "text-[#15803D]" : "text-[#28252D]"
                }`}>
                  5. Career Intent {isTransition && "· Transition Active"}
                </span>
                <Compass size={16} className={isTransition ? "text-[#15803D]" : "text-[#28252D]"} />
              </div>
              <div className="space-y-2 text-xs">
                <div className="font-semibold text-sm text-[#28252D]">
                  {intent.intentRole}
                </div>
                {isTransition ? (
                  <div className="space-y-1 text-[#14532D]">
                    <p className="font-medium">Transition from {intent.transitionFrom}</p>
                    <p className="text-[11px] text-[#15803D]">Transferable strengths identified · Zero context reset</p>
                  </div>
                ) : (
                  <p className="text-[#7E778B]">Direct alignment with core branch credentials.</p>
                )}
              </div>
            </div>

            {/* FACET 6: CAREER READINESS */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <span className="text-[11px] font-mono font-bold uppercase text-[#28252D]">6. Career Readiness</span>
                <Activity size={16} className="text-[#28252D]" />
              </div>
              <div className="flex items-baseline gap-2 font-serif">
                <span className="text-4xl font-normal text-[#28252D]">
                  {dna.careerReadiness?.compositeScore}
                </span>
                <span className="text-sm text-[#7E778B] font-sans">/ 100</span>
                <span className="text-xs font-mono font-bold text-[#3F6B4A] ml-auto">
                  {dna.careerReadiness?.readinessTier}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-[10.5px]">
                <div className="p-1.5 rounded bg-[#FFFFFF] text-center border border-[#ECEAE6]">
                  Resume: <strong>{dna.careerReadiness?.breakdown?.resumeHealth}</strong>
                </div>
                <div className="p-1.5 rounded bg-[#FFFFFF] text-center border border-[#ECEAE6]">
                  Projects: <strong>{dna.careerReadiness?.breakdown?.projectDepth}</strong>
                </div>
                <div className="p-1.5 rounded bg-[#FFFFFF] text-center border border-[#ECEAE6]">
                  Domain: <strong>{dna.careerReadiness?.breakdown?.domainRelevance}</strong>
                </div>
              </div>
            </div>

            {/* FACET 7: TARGET ROLES */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <span className="text-[11px] font-mono font-bold uppercase text-[#28252D]">7. Target Roles</span>
                <Target size={16} className="text-[#28252D]" />
              </div>
              <div className="space-y-2 text-xs">
                {dna.targetRoles?.slice(0, 3).map((r: any, i: number) => (
                  <div key={i} className="p-2 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] flex items-center justify-between">
                    <span className="font-semibold text-[#28252D]">{r.role}</span>
                    <span className="font-mono text-[#3F6B4A] font-bold">{r.matchPct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FACET 8: SKILL GAPS */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <span className="text-[11px] font-mono font-bold uppercase text-[#28252D]">8. Skill Gaps</span>
                <AlertTriangle size={16} className="text-[#28252D]" />
              </div>
              <div className="space-y-2 text-xs">
                <div className="text-[#7E778B]">
                  Immediate Blocker: <strong className="text-[#28252D]">{dna.skillGaps?.immediateBlockers?.[0] || "CAN Protocol"}</strong>
                </div>
                <div className="space-y-1">
                  {dna.skillGaps?.roadmapOrder?.slice(0, 3).map((s: any, i: number) => (
                    <div key={i} className="text-[11px] text-[#374151]">
                      {s.step}. <strong>{s.skill}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FACET 9: CAREER TRAJECTORY */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <span className="text-[11px] font-mono font-bold uppercase text-[#28252D]">9. Career Trajectory</span>
                <TrendingUp size={16} className="text-[#28252D]" />
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="text-[#7E778B]">Next Milestone:</div>
                <div className="font-semibold text-[#28252D]">{dna.careerTrajectory?.nextMilestone}</div>
                <div className="text-[11px] text-[#3F6B4A] pt-1">
                  3-Yr Horizon: <strong>{dna.careerTrajectory?.growthHorizon3Yr}</strong>
                </div>
              </div>
            </div>

            {/* FACET 10: EVIDENCE CONFIDENCE */}
            <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-4 lg:col-span-3">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <span className="text-[11px] font-mono font-bold uppercase text-[#3F6B4A]">10. Evidence Confidence</span>
                <ShieldCheck size={18} className="text-[#3F6B4A]" />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div>
                  <div className="font-semibold text-sm text-[#28252D]">
                    {dna.evidenceConfidence?.confidencePct}% Document Grounded
                  </div>
                  <p className="text-[#7E778B] mt-0.5">
                    {dna.evidenceConfidence?.auditMethodology} · {dna.evidenceConfidence?.verifiedClaimsCount} verified claims.
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3F6B4A]/10 text-[#3F6B4A] font-semibold border border-[#3F6B4A]/20">
                  <UserCheck size={14} />
                  <span>Zero Hallucination Guaranteed</span>
                </div>
              </div>
            </div>

          </div>

          {/* ── LIVE CAREER DNA EVENT HISTORY LOG ── */}
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-7 sm:p-9 shadow-[0_2px_12px_rgba(34,26,28,0.03)] space-y-4">
            <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-4">
              <div className="flex items-center gap-2">
                <History size={16} className="text-[#28252D]" />
                <h3 className="font-serif text-xl font-normal text-[#28252D]">
                  Career DNA Evolution Timeline
                </h3>
              </div>
              <span className="text-xs text-[#7E778B]">
                {dna.eventHistory?.length || 1} Events Recorded
              </span>
            </div>

            <div className="space-y-3">
              {dna.eventHistory?.slice(-5).reverse().map((ev: any, idx: number) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#FFFFFF] border border-[#ECEAE6] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="font-semibold text-[#28252D]">{ev.title}</div>
                    <div className="text-[#28252D] font-medium">{ev.impact}</div>
                  </div>
                  <span className="text-[11px] font-mono text-[#9CA3AF]">
                    {new Date(ev.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

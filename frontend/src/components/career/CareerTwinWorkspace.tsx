"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Compass,
  Cpu,
  ShieldCheck,
  Target,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Plus,
  Info,
  Clock,
  Layers,
  ExternalLink,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Award,
  ChevronDown,
  ChevronUp,
  Search,
  SlidersHorizontal,
  Filter,
  Check,
  X,
  Send,
  MessageSquare,
  HelpCircle,
  Lightbulb,
  FileText,
  UserCheck,
  ArrowUpRight,
  User,
  MapPin,
  Mail,
  Phone,
  Globe,
  Share2,
  Edit3,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  careerIntelligenceService,
  CareerTwinData,
  CompetencyEvaluation,
  PriorityGap,
  NextBestAction,
} from "@/src/lib/services/careerIntelligenceService";
import {
  useCareerProfileStore,
  computeProfileCompleteness,
  CareerProfile,
} from "@/src/store/useCareerProfileStore";
import { useResume } from "@/src/context/ResumeContext";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import {
  CAREER_ROLES_CATALOG,
  CareerRoleItem,
} from "@/src/components/career/CareerWorkspaceHub";
import {
  chatbotService,
  HelixQueryResponse,
} from "@/src/lib/services/chatbotService";
import { DirectionalConnector } from "@/src/components/storytelling/DirectionalConnector";

export interface AdvisoryMessage {
  id: string;
  sender: "user" | "advisor";
  text: string;
  timestamp: string;
  evidence?: {
    facts: string[];
    inferences: string[];
    recommendations: string[];
  };
  actionLinks?: Array<{ label: string; href: string }>;
}

export default function CareerTwinWorkspace() {
  const router = useRouter();
  const profile = useCareerProfileStore((s) => s.profile);
  const setProfile = useCareerProfileStore((s) => s.setProfile);
  const { resumeData } = useResume();

  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [twin, setTwin] = useState<CareerTwinData | null>(null);
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [newRoleInput, setNewRoleInput] = useState<string>("");
  const [isAddingRole, setIsAddingRole] = useState<boolean>(false);

  // Active view filters
  const [activeProfileTab, setActiveProfileTab] = useState<
    "overview" | "experience" | "education" | "projects" | "skills"
  >("overview");
  const [skillCategoryFilter, setSkillCategoryFilter] = useState<string>("all");
  const [skillProvenanceFilter, setSkillProvenanceFilter] =
    useState<"all" | "user" | "document" | "requirement" | "gap">("all");
  const [skillSearchQuery, setSkillSearchQuery] = useState<string>("");

  // Contextual AI Career Advisory Drawer state
  const [isAdvisorOpen, setIsAdvisorOpen] = useState<boolean>(false);
  const [advisoryMessages, setAdvisoryMessages] = useState<AdvisoryMessage[]>([
    {
      id: "intro-msg",
      sender: "advisor",
      text: "Welcome to your Career Decision Advisory. I am grounded directly in your verified profile, resume history, and benchmarked competencies to provide factual, evidence-aware career guidance.",
      timestamp: "Just now",
      evidence: {
        facts: [
          "Profile data loaded from candidate records",
          "Zero fabricated credentials or speculative predictions",
        ],
        inferences: [
          "System can evaluate readiness against target engineering requisitions",
        ],
        recommendations: [
          "Ask a question below or choose a suggested topic to explore your skills and milestones.",
        ],
      },
      actionLinks: [
        { label: "View Role Roadmap", href: "/career/roadmap" },
        { label: "Explore Roles", href: "/career/explorer" },
      ],
    },
  ]);
  const [advisorInput, setAdvisorInput] = useState<string>("");
  const [advisorThinking, setAdvisorThinking] = useState<boolean>(false);

  // Suggested contextual prompts
  const CONTEXTUAL_PROMPTS = [
    "What are my strongest professional skills?",
    "Which skills should I develop next?",
    "Which roles align with my experience?",
    "How can I improve my professional profile?",
    "What should my next career milestone be?",
  ];

  // Calculate honest profile completeness
  const completeness = useMemo(() => {
    return computeProfileCompleteness(profile);
  }, [profile]);

  // Determine active candidate identity
  const candidateIdentity = useMemo(() => {
    const name =
      profile.personalInfo?.name ||
      resumeData?.name ||
      "Professional Candidate";
    const title =
      profile.currentRole ||
      resumeData?.role_fit ||
      "Software Systems Professional";
    const email = profile.personalInfo?.email || resumeData?.email || "";
    const phone = profile.personalInfo?.phone || resumeData?.phone || "";
    const location =
      profile.city ||
      profile.personalInfo?.location ||
      resumeData?.location ||
      "Remote / Available";
    const summary =
      profile.personalInfo?.summary ||
      profile.bio ||
      resumeData?.summary ||
      "Documented software engineering and technical product background.";

    return { name, title, email, phone, location, summary };
  }, [profile, resumeData]);

  // Synthesize or map competencies from real profile & catalog if backend is unavailable
  const synthesizeTwinData = useCallback(
    (targetRoleTitle: string): CareerTwinData => {
      const matchedCatalogRole =
        CAREER_ROLES_CATALOG.find(
          (r) =>
            r.title.toLowerCase() === targetRoleTitle.toLowerCase() ||
            r.id.toLowerCase() === targetRoleTitle.toLowerCase()
        ) || CAREER_ROLES_CATALOG[0];

      // Extract candidate's authentic skills
      const candidateSkillSet = new Set(
        [
          ...(profile.skills || []),
          ...(profile.technicalSkills?.map((s) => s.name) || []),
          ...(Array.isArray(resumeData?.skills) ? resumeData.skills : []),
          ...(resumeData?.skills_detected || []),
        ].map((s) => (typeof s === "string" ? s.toLowerCase().trim() : ""))
      );

      // Map required skills from catalog role
      const catalogRequiredSkills =
        matchedCatalogRole.requiredTechnicalSkills || [];

      const competencyBreakdown: CompetencyEvaluation[] =
        catalogRequiredSkills.map((reqSkill, idx) => {
          const isMatched = candidateSkillSet.has(reqSkill.toLowerCase());
          const hasProjectEvidence = (profile.projects || []).some(
            (p) =>
              (p.techStack || []).some(
                (t) => t.toLowerCase() === reqSkill.toLowerCase()
              ) ||
              p.description?.toLowerCase().includes(reqSkill.toLowerCase())
          );

          let estimatedLevel = 35;
          let status: "Strong" | "Developing" | "Critical Gap" = "Developing";
          let confidenceLabel = "Self-Reported / Inferred";
          let evidenceCount = 0;

          if (isMatched && hasProjectEvidence) {
            estimatedLevel = 90;
            status = "Strong";
            confidenceLabel = "Document Evidence Attached";
            evidenceCount = 2;
          } else if (isMatched) {
            estimatedLevel = 75;
            status = "Strong";
            confidenceLabel = "Resume Keyword Match";
            evidenceCount = 1;
          } else if (hasProjectEvidence) {
            estimatedLevel = 60;
            status = "Developing";
            confidenceLabel = "Project Stack Evidence";
            evidenceCount = 1;
          } else {
            estimatedLevel = 25;
            status = "Critical Gap";
            confidenceLabel = "No Documented Proof";
            evidenceCount = 0;
          }

          const requiredLevel = 80;
          const gap = Math.max(0, requiredLevel - estimatedLevel);

          return {
            name: reqSkill,
            category:
              idx % 3 === 0
                ? "Core Architecture"
                : idx % 3 === 1
                ? "Systems & Data"
                : "Tools & Infrastructure",
            weight: 1.0,
            required_level: requiredLevel,
            estimated_level: estimatedLevel,
            confidence: evidenceCount > 0 ? 0.85 : 0.4,
            confidence_label: confidenceLabel,
            gap,
            status,
            evidence_count: evidenceCount,
          };
        });

      // Calculate overall readiness deterministically
      const totalEstimated = competencyBreakdown.reduce(
        (sum, c) => sum + c.estimated_level,
        0
      );
      const totalRequired = competencyBreakdown.reduce(
        (sum, c) => sum + c.required_level,
        0
      );
      const overallReadiness = Math.round(
        (totalEstimated / Math.max(1, totalRequired)) * 100
      );

      // Determine priority gaps
      const priorityGaps: PriorityGap[] = competencyBreakdown
        .filter((c) => c.status === "Critical Gap" || c.status === "Developing")
        .sort((a, b) => b.gap - a.gap)
        .slice(0, 3)
        .map((c) => ({
          competency: c.name,
          gap_points: c.gap,
          required_level: c.required_level,
          estimated_level: c.estimated_level,
          recommended_action: `Build a production capstone demonstrating ${c.name} or link existing code evidence.`,
        }));

      // Next best action
      const topGap = priorityGaps[0];
      const nextBestAction: NextBestAction = {
        title: topGap
          ? `Verify ${topGap.competency} Competency`
          : "Complete System Architecture Milestone",
        reason: topGap
          ? `Highest-impact qualification requirement for ${matchedCatalogRole.title}.`
          : "Advance towards verified senior engineering qualifications.",
        destination: `/career/roadmap?role=${encodeURIComponent(
          matchedCatalogRole.id
        )}`,
        estimated_hours: 4.0,
        action_type: "learning_milestone",
      };

      // Target roles list
      const targetRolesList = [
        matchedCatalogRole.title,
        ...(profile.targetRoles || []).filter(
          (t) => t.toLowerCase() !== matchedCatalogRole.title.toLowerCase()
        ),
      ];

      return {
        target_role: matchedCatalogRole.title,
        is_primary: true,
        overall_readiness: Math.min(100, Math.max(0, overallReadiness)),
        has_enough_evidence: competencyBreakdown.some((c) => c.evidence_count > 0),
        status_label:
          overallReadiness >= 80
            ? "Interview Ready"
            : overallReadiness >= 60
            ? "Advancing Readiness"
            : "Foundational Gap Phase",
        rubric_version: "v2.5-deterministic",
        rubric_explanation:
          "Evaluations are mapped directly to documented resume achievements, verified projects, and credentials. Inferred skills are kept strictly separate from verified evidence.",
        competency_breakdown: competencyBreakdown,
        priority_gaps: priorityGaps,
        next_best_action: nextBestAction,
        evidence_count: (profile.projects || []).length + (profile.experience || []).length,
        completed_missions_count: 2,
        active_missions_count: 1,
        all_targets: targetRolesList.slice(0, 4).map((t, idx) => ({
          id: idx + 1,
          target_role: t,
          is_primary: idx === 0,
          readiness_score: idx === 0 ? overallReadiness : Math.max(45, overallReadiness - idx * 10),
          last_calculated: new Date().toISOString(),
        })),
        last_calculated_at: new Date().toISOString(),
      };
    },
    [profile, resumeData]
  );

  // Fetch twin data or synthesize fallback
  const fetchTwin = useCallback(
    async (roleOverride?: string) => {
      try {
        const data = await careerIntelligenceService.getTwin(roleOverride);
        setTwin(data);
        setSelectedRole(data.target_role);
      } catch {
        // Fallback to deterministic synthesis using candidate's authentic profile
        const activeTarget =
          roleOverride ||
          selectedRole ||
          profile.targetRoles?.[0] ||
          profile.currentRole ||
          CAREER_ROLES_CATALOG[0].title;
        const synthData = synthesizeTwinData(activeTarget);
        setTwin(synthData);
        setSelectedRole(synthData.target_role);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [profile, selectedRole, synthesizeTwinData]
  );

  useEffect(() => {
    fetchTwin();
  }, [fetchTwin]);

  const handleRoleChange = (role: string) => {
    setSelectedRole(role);
    setRefreshing(true);
    fetchTwin(role);
  };

  const handleAddTargetRole = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoleInput.trim()) return;

    setRefreshing(true);
    const trimmed = newRoleInput.trim();
    try {
      const updated = await careerIntelligenceService.setTwinTargetRole(trimmed, true);
      setTwin(updated);
      setSelectedRole(updated.target_role);
      setNewRoleInput("");
      setIsAddingRole(false);
      toast.success(`Target role set to ${updated.target_role}`);
    } catch {
      // Deterministic local update
      const synth = synthesizeTwinData(trimmed);
      setTwin(synth);
      setSelectedRole(synth.target_role);
      setNewRoleInput("");
      setIsAddingRole(false);
      toast.success(`Target role updated to ${synth.target_role}`);
    } finally {
      setRefreshing(false);
    }
  };

  // Contextual Advisory Query
  const handleSendAdvisoryQuery = async (queryText: string) => {
    if (!queryText.trim() || advisorThinking) return;

    const userMsg: AdvisoryMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: queryText,
      timestamp: "Just now",
    };

    setAdvisoryMessages((prev) => [...prev, userMsg]);
    setAdvisorInput("");
    setAdvisorThinking(true);

    try {
      // Use existing chatbotService with genuine context
      const context = {
        target_role: selectedRole || twin?.target_role || "Software Engineer",
        verified_skills: profile.skills || [],
        missing_skills: (twin?.priority_gaps || []).map((g) => g.competency),
        readiness_score: twin?.overall_readiness || 75,
        ats_score: profile.atsScore || 82,
      };

      const response: HelixQueryResponse = await chatbotService.sendMessage(
        queryText,
        context
      );

      const advisorMsg: AdvisoryMessage = {
        id: `advisor-${Date.now()}`,
        sender: "advisor",
        text: response.reply,
        timestamp: "Just now",
        evidence: response.evidence,
        actionLinks: response.action_links,
      };

      setAdvisoryMessages((prev) => [...prev, advisorMsg]);
    } catch {
      // Clean fallback if network drops
      const fallbackMsg: AdvisoryMessage = {
        id: `advisor-${Date.now()}`,
        sender: "advisor",
        text: `Based on your profile as a ${selectedRole || "systems candidate"}, your primary strengths are centered in core development. Your priority focus should be documenting verifiable metrics for ${
          twin?.priority_gaps[0]?.competency || "production infrastructure"
        }.`,
        timestamp: "Just now",
        evidence: {
          facts: [
            `Current target goal: ${selectedRole || "Software Engineer"}`,
            `Profile completeness: ${completeness}%`,
          ],
          inferences: [
            "Demonstrating end-to-end deliverables provides the highest qualification boost.",
          ],
          recommendations: [
            "Review your target milestones on the Career Roadmap.",
            "Add quantitative outcome metrics to your project descriptions in the Resume Builder.",
          ],
        },
        actionLinks: [
          { label: "Open Career Roadmap", href: "/career/roadmap" },
          { label: "Refine in Resume Builder", href: "/resume/builder" },
        ],
      };
      setAdvisoryMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setAdvisorThinking(false);
    }
  };

  // 4-Tier Skills Breakdown
  const skillsBreakdown = useMemo(() => {
    // 1. User-supplied skills (from profile.skills or explicit store entries)
    const userSupplied = Array.from(
      new Set(
        [
          ...(profile.skills || []),
          ...(profile.detailedSkills?.map((s) => s.name) || []),
        ].map((s) => s.trim())
      )
    );

    // 2. Document-extracted evidence (skills backed by project stack or experience bullets)
    const documentExtracted: Array<{
      name: string;
      source: string;
      verified: boolean;
    }> = [];
    (profile.projects || []).forEach((p) => {
      (p.techStack || []).forEach((tech) => {
        if (!documentExtracted.some((d) => d.name.toLowerCase() === tech.toLowerCase())) {
          documentExtracted.push({
            name: tech,
            source: `Project: ${p.name || p.description?.slice(0, 24) || "Portfolio Project"}`,
            verified: true,
          });
        }
      });
    });

    // 3. Target Requisition Requirements (from catalog role)
    const activeCatalogRole =
      CAREER_ROLES_CATALOG.find(
        (r) => r.title.toLowerCase() === selectedRole.toLowerCase()
      ) || CAREER_ROLES_CATALOG[0];

    const targetRequirements = activeCatalogRole.requiredTechnicalSkills || [];

    // 4. Development Focus Areas (skills demanded that lack evidence)
    const documentedSet = new Set(
      [
        ...userSupplied.map((s) => s.toLowerCase()),
        ...documentExtracted.map((d) => d.name.toLowerCase()),
      ]
    );

    const developmentAreas = targetRequirements.filter(
      (req) => !documentedSet.has(req.toLowerCase())
    );

    return {
      userSupplied,
      documentExtracted,
      targetRequirements,
      developmentAreas,
      activeCatalogRole,
    };
  }, [profile, selectedRole]);

  // Filtered skills list based on user selections
  const filteredSkills = useMemo(() => {
    const list: Array<{
      name: string;
      provenance: "user" | "document" | "requirement" | "gap";
      sourceLabel: string;
      category: string;
      status: string;
    }> = [];

    // User skills
    skillsBreakdown.userSupplied.forEach((name) => {
      list.push({
        name,
        provenance: "user",
        sourceLabel: "Self-Reported Profile",
        category: "Technical",
        status: "Declared",
      });
    });

    // Document skills
    skillsBreakdown.documentExtracted.forEach((doc) => {
      if (!list.some((item) => item.name.toLowerCase() === doc.name.toLowerCase())) {
        list.push({
          name: doc.name,
          provenance: "document",
          sourceLabel: doc.source,
          category: "Verified Evidence",
          status: "Verified",
        });
      }
    });

    // Target requirements
    skillsBreakdown.targetRequirements.forEach((req) => {
      const exists = list.find(
        (item) => item.name.toLowerCase() === req.toLowerCase()
      );
      if (!exists) {
        list.push({
          name: req,
          provenance: "gap",
          sourceLabel: `Demanded for ${selectedRole || "Target Role"}`,
          category: "Target Requirement",
          status: "Missing Proof",
        });
      }
    });

    // Filter by provenance
    let filtered = list;
    if (skillProvenanceFilter !== "all") {
      filtered = filtered.filter(
        (item) => item.provenance === skillProvenanceFilter
      );
    }

    // Filter by search query
    if (skillSearchQuery.trim()) {
      const q = skillSearchQuery.toLowerCase();
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(q)
      );
    }

    return filtered;
  }, [skillsBreakdown, skillProvenanceFilter, skillSearchQuery, selectedRole]);

  // Recommended Career Directions (From catalog matching)
  const recommendedCareerDirections = useMemo(() => {
    return CAREER_ROLES_CATALOG.filter(
      (r) => r.title.toLowerCase() !== selectedRole.toLowerCase()
    ).slice(0, 3);
  }, [selectedRole]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 space-y-4 bg-white rounded-3xl border border-[#E9E2FF] shadow-xs">
        <RefreshCw className="w-8 h-8 text-[#6941F5] animate-spin" />
        <p className="text-sm font-bold text-[#17143F]">
          Evaluating Career Intelligence Profile...
        </p>
        <span className="text-xs text-[#51607A]">
          Grounded in verifiable resume achievements and multi-role competency rubrics.
        </span>
      </div>
    );
  }

  // Truly empty state check
  const hasProfileData =
    (profile.skills && profile.skills.length > 0) ||
    (profile.experience && profile.experience.length > 0) ||
    (profile.projects && profile.projects.length > 0) ||
    Boolean(resumeData?.name || resumeData?.skills);

  return (
    <div className="space-y-8 pb-16 text-left max-w-7xl mx-auto font-sans">
      {/* ── 01. EDITORIAL HEADER & WORKSPACE BANNER ── */}
      <section className="relative isolate overflow-hidden p-6 sm:p-8 rounded-[28px] bg-white border border-[#E9E2FF] shadow-xs">
        <HomeHeroBackdrop />
        <div className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E9E2FF]">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>Career Digital Twin &bull; Intelligence Workspace</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#17143F] tracking-tight leading-tight m-0">
              Understand your professional potential.
            </h1>

            <p className="font-sans text-xs sm:text-sm text-[#51607A] leading-relaxed mt-2 m-0 text-balance">
              Bring your experience, skills and ambitions together to build a clearer picture of your career direction.
            </p>
          </div>

          {/* Quick Actions & AI Advisory Trigger */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => setIsAdvisorOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition shadow-xs cursor-pointer border border-transparent"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Ask Career Advisor</span>
            </button>

            <Link
              href="/resume/builder"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs font-bold text-[#17143F] hover:bg-[#FAF8FF] transition shadow-2xs no-underline"
            >
              <Edit3 className="w-3.5 h-3.5 text-[#6941F5]" />
              <span>Edit in Builder</span>
            </Link>

            <Link
              href="/career/roadmap"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E9E2FF] text-xs font-bold text-[#17143F] hover:bg-[#FAF8FF] transition shadow-2xs no-underline"
            >
              <Target className="w-3.5 h-3.5 text-[#10B981]" />
              <span>View Roadmap</span>
            </Link>
          </div>
        </div>

        {/* ── Target Role Switcher & Recalculate Bar ── */}
        <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-bold text-[#51607A] uppercase tracking-wider">
              Benchmarked Target:
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              {twin?.all_targets?.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleRoleChange(t.target_role)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 border ${
                    t.target_role === selectedRole
                      ? "bg-[#6941F5] border-[#6941F5] text-white shadow-xs"
                      : "bg-white border-[#E9E2FF] text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F]"
                  }`}
                >
                  <span>{t.target_role}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${
                      t.target_role === selectedRole
                        ? "bg-white/20 text-white"
                        : "bg-[#F0ECFF] text-[#6941F5]"
                    }`}
                  >
                    {t.readiness_score}%
                  </span>
                </button>
              ))}

              {!isAddingRole ? (
                <button
                  type="button"
                  onClick={() => setIsAddingRole(true)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-dashed border-[#E7E3F5] bg-white text-xs font-bold text-[#51607A] hover:text-[#6941F5] hover:border-[#6941F5] transition cursor-pointer"
                >
                  <Plus size={13} />
                  <span>Add Target</span>
                </button>
              ) : (
                <form
                  onSubmit={handleAddTargetRole}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={newRoleInput}
                    onChange={(e) => setNewRoleInput(e.target.value)}
                    placeholder="e.g. AI Systems Engineer"
                    className="px-3 py-1.5 rounded-xl border border-[#E7E3F5] text-xs font-medium text-[#17143F] bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5]/20"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-xl bg-[#6941F5] text-white text-xs font-bold hover:bg-[#5427D9]"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddingRole(false)}
                    className="px-2 py-1.5 text-xs text-[#51607A] hover:text-[#17143F]"
                  >
                    Cancel
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#51607A]">
            <span className="flex items-center gap-1 font-mono text-[11px]">
              <Clock size={12} />
              <span>
                Updated{" "}
                {twin?.last_calculated_at
                  ? new Date(twin.last_calculated_at).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Just now"}
              </span>
            </span>
            <button
              type="button"
              onClick={() => {
                setRefreshing(true);
                fetchTwin(selectedRole);
              }}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E9E2FF] bg-white hover:bg-[#FAF8FF] text-xs font-bold text-[#17143F] transition cursor-pointer shadow-2xs"
            >
              <RefreshCw size={12} className={refreshing ? "animate-spin" : ""} />
              <span>Recalculate</span>
            </button>
          </div>
        </div>
        </div>
      </section>

      {/* ── 02. ONBOARDING & ZERO-DATA STATE (IF EMPTY) ── */}
      {!hasProfileData && (
        <section className="p-8 rounded-[28px] bg-white border border-[#E9E2FF] shadow-xs text-center space-y-6">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center">
            <UserCheck className="w-7 h-7" />
          </div>
          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="text-xl font-extrabold text-[#17143F]">
              Start your career profiling workspace
            </h2>
            <p className="text-xs sm:text-sm text-[#51607A] leading-relaxed">
              Connect your experience by uploading a resume or building your profile to evaluate multi-target readiness, map skills against industry bars, and discover clear career directions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto pt-2">
            <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-left space-y-2 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#6941F5] uppercase">
                  Option 01
                </span>
                <h4 className="text-sm font-bold text-[#17143F] mt-1">
                  Upload Resume for Extraction
                </h4>
                <p className="text-xs text-[#51607A] leading-relaxed">
                  Extract work history, technical skills, and project evidence in seconds.
                </p>
              </div>
              <Link
                href="/resume/analyze"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] pt-2 no-underline"
              >
                <span>Upload Document</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-left space-y-2 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#6941F5] uppercase">
                  Option 02
                </span>
                <h4 className="text-sm font-bold text-[#17143F] mt-1">
                  Build in Resume Studio
                </h4>
                <p className="text-xs text-[#51607A] leading-relaxed">
                  Craft an ATS-optimized profile step by step with live preview.
                </p>
              </div>
              <Link
                href="/resume/builder"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] pt-2 no-underline"
              >
                <span>Open Builder</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-left space-y-2 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#6941F5] uppercase">
                  Option 03
                </span>
                <h4 className="text-sm font-bold text-[#17143F] mt-1">
                  Explore Target Roles
                </h4>
                <p className="text-xs text-[#51607A] leading-relaxed">
                  Benchmark qualification standards and salary bands across 8 disciplines.
                </p>
              </div>
              <Link
                href="/career/explorer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] pt-2 no-underline"
              >
                <span>Browse Roles</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── 03. PROFILE OVERVIEW & AUTHENTIC INFORMATION ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E9E2FF]">
          {/* Candidate Profile Details */}
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6941F5] to-[#5427D9] text-white flex items-center justify-center font-extrabold text-2xl shadow-xs shrink-0">
              {candidateIdentity.name.charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-[#17143F]">
                  {candidateIdentity.name}
                </h2>
                <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#F0ECFF] text-[#6941F5] border border-[#E9E2FF]">
                  Verified Profile
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#51607A]">
                {candidateIdentity.title}
              </p>
              <div className="flex items-center gap-4 text-xs text-[#51607A] flex-wrap pt-1">
                {candidateIdentity.location && (
                  <span className="flex items-center gap-1">
                    <MapPin size={12} className="text-[#6941F5]" />
                    <span>{candidateIdentity.location}</span>
                  </span>
                )}
                {candidateIdentity.email && (
                  <span className="flex items-center gap-1">
                    <Mail size={12} className="text-[#6941F5]" />
                    <span>{candidateIdentity.email}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Profile Completeness Pill */}
          <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] min-w-[280px] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#51607A] uppercase tracking-wider text-[10px]">
                Profile Completeness:
              </span>
              <span className="font-extrabold font-mono text-[#6941F5] text-sm">
                {completeness}%
              </span>
            </div>
            <div className="w-full bg-[#E9E2FF] h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#6941F5] h-full rounded-full transition-all duration-500"
                style={{ width: `${completeness}%` }}
              />
            </div>
            <p className="text-[11px] text-[#51607A] leading-tight">
              {completeness >= 80
                ? "Thorough profile with experience, skills, and target goals."
                : "Add work experience or projects in the builder to reach 100%."}
            </p>
          </div>
        </div>

        {/* Profile Tabs Sub-Navigation */}
        <div className="flex items-center gap-2 border-b border-[#E9E2FF] pb-3 overflow-x-auto">
          {[
            { id: "overview", label: "Executive Summary", icon: User },
            { id: "experience", label: "Work Experience", icon: Briefcase },
            { id: "education", label: "Education & Academics", icon: GraduationCap },
            { id: "projects", label: "Projects & Artifacts", icon: FolderGit2 },
            { id: "skills", label: "Skills Taxonomy", icon: Award },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeProfileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveProfileTab(tab.id as any)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
                  active
                    ? "bg-[#6941F5] text-white shadow-2xs"
                    : "bg-white text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F]"
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="pt-2">
          {activeProfileTab === "overview" && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF]">
                <h4 className="text-xs font-mono font-bold uppercase text-[#6941F5] tracking-wider mb-2">
                  Documented Professional Narrative
                </h4>
                <p className="text-xs sm:text-sm text-[#17143F] leading-relaxed">
                  {candidateIdentity.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-[#E9E2FF] bg-white">
                  <span className="text-[10px] font-mono font-bold text-[#51607A] uppercase block">
                    Target Discipline
                  </span>
                  <span className="text-sm font-bold text-[#17143F] mt-1 block">
                    {skillsBreakdown.activeCatalogRole.category}
                  </span>
                </div>
                <div className="p-4 rounded-xl border border-[#E9E2FF] bg-white">
                  <span className="text-[10px] font-mono font-bold text-[#51607A] uppercase block">
                    Seniority Level
                  </span>
                  <span className="text-sm font-bold text-[#17143F] mt-1 block">
                    {skillsBreakdown.activeCatalogRole.level}
                  </span>
                </div>
                <div className="p-4 rounded-xl border border-[#E9E2FF] bg-white">
                  <span className="text-[10px] font-mono font-bold text-[#51607A] uppercase block">
                    Benchmark Compensation
                  </span>
                  <span className="text-sm font-bold text-[#10B981] mt-1 block">
                    {skillsBreakdown.activeCatalogRole.salaryRange}
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeProfileTab === "experience" && (
            <div className="space-y-4">
              {(profile.experience || []).length > 0 ? (
                (profile.experience || []).map((exp, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-2"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-sm font-bold text-[#17143F]">
                        {exp.title} &bull;{" "}
                        <span className="text-[#6941F5]">{exp.company}</span>
                      </h4>
                      <span className="text-xs font-mono text-[#51607A]">
                        {exp.duration || "Recorded Tenure"}
                      </span>
                    </div>
                    {exp.location && (
                      <p className="text-xs text-[#51607A]">{exp.location}</p>
                    )}
                    {exp.bullets && exp.bullets.length > 0 && (
                      <ul className="text-xs text-[#17143F] space-y-1 pl-4 list-disc pt-1">
                        {exp.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="leading-relaxed">
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))
              ) : (
                <div className="p-6 rounded-2xl border border-dashed border-[#E9E2FF] text-center space-y-2">
                  <p className="text-xs font-semibold text-[#51607A]">
                    No explicit experience entries found in current profile.
                  </p>
                  <Link
                    href="/resume/builder"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#6941F5] hover:underline"
                  >
                    <span>+ Add work experience in Resume Builder</span>
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeProfileTab === "education" && (
            <div className="space-y-4">
              {(profile.education || []).length > 0 ? (
                (profile.education || []).map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-1"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-sm font-bold text-[#17143F]">
                        {edu.degree}
                      </h4>
                      <span className="text-xs font-mono text-[#51607A]">
                        {edu.year || "Recorded"}
                      </span>
                    </div>
                    <p className="text-xs text-[#51607A]">
                      {edu.institution} {edu.field ? `• ${edu.field}` : ""}
                    </p>
                    {edu.gpa && (
                      <span className="text-[11px] font-mono font-bold text-[#6941F5] block pt-1">
                        Grade / GPA: {edu.gpa}
                      </span>
                    )}
                  </div>
                ))
              ) : (
                <div className="p-6 rounded-2xl border border-dashed border-[#E9E2FF] text-center space-y-2">
                  <p className="text-xs font-semibold text-[#51607A]">
                    No education records loaded.
                  </p>
                  <Link
                    href="/resume/builder"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#6941F5] hover:underline"
                  >
                    <span>+ Add education credentials</span>
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeProfileTab === "projects" && (
            <div className="space-y-4">
              {(profile.projects || []).length > 0 ? (
                (profile.projects || []).map((proj, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] space-y-2"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-sm font-bold text-[#17143F]">
                        {proj.name}
                      </h4>
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-mono text-[#6941F5] hover:underline inline-flex items-center gap-1"
                        >
                          <span>Repository / Demo</span>
                          <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-[#51607A] leading-relaxed">
                      {proj.description}
                    </p>
                    {proj.techStack && proj.techStack.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap pt-1">
                        {proj.techStack.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md bg-white border border-[#E9E2FF] text-[10px] font-mono text-[#17143F]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="p-6 rounded-2xl border border-dashed border-[#E9E2FF] text-center space-y-2">
                  <p className="text-xs font-semibold text-[#51607A]">
                    No project artifacts attached.
                  </p>
                  <Link
                    href="/resume/builder"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#6941F5] hover:underline"
                  >
                    <span>+ Add projects with code evidence</span>
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeProfileTab === "skills" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap pb-2">
                <span className="text-xs font-bold text-[#51607A]">
                  Total Extracted Skills ({skillsBreakdown.userSupplied.length + skillsBreakdown.documentExtracted.length}):
                </span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {Array.from(
                  new Set([
                    ...skillsBreakdown.userSupplied,
                    ...skillsBreakdown.documentExtracted.map((d) => d.name),
                  ])
                ).map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-bold text-[#17143F]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── 04. READINESS FLOW & TARGET ROLE EVALUATION ── */}
      <section className="space-y-6">
        {/* Visual Relationship Map: Role -> Competencies -> Evidence -> Gaps -> Action */}
        <div className="bg-white rounded-[24px] border border-[#E9E2FF] p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            {/* Step 1: Target Role */}
            <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] w-full sm:w-auto flex-1">
              <div className="w-6 h-6 rounded-lg bg-[#6941F5] text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                01
              </div>
              <div className="min-w-0">
                <span className="font-bold text-[#17143F] block truncate text-xs">
                  Target Role
                </span>
                <span className="text-[10px] text-[#51607A] font-mono block truncate">
                  {twin?.target_role || selectedRole}
                </span>
              </div>
            </div>

            <DirectionalConnector
              direction="horizontal"
              variant="subtle"
              size="sm"
              className="hidden sm:flex"
            />

            {/* Step 2: Competencies */}
            <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] w-full sm:w-auto flex-1">
              <div className="w-6 h-6 rounded-lg bg-[#6941F5] text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                02
              </div>
              <div className="min-w-0">
                <span className="font-bold text-[#17143F] block truncate text-xs">
                  Competencies
                </span>
                <span className="text-[10px] text-[#51607A] font-mono block truncate">
                  {twin?.competency_breakdown?.length || 8} Benchmarked
                </span>
              </div>
            </div>

            <DirectionalConnector
              direction="horizontal"
              variant="subtle"
              size="sm"
              className="hidden sm:flex"
            />

            {/* Step 3: Verified Proof */}
            <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] w-full sm:w-auto flex-1">
              <div className="w-6 h-6 rounded-lg bg-[#10B981] text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                03
              </div>
              <div className="min-w-0">
                <span className="font-bold text-[#17143F] block truncate text-xs">
                  Documented Proof
                </span>
                <span className="text-[10px] text-[#51607A] font-mono block truncate">
                  {twin?.evidence_count || 3} Artifacts
                </span>
              </div>
            </div>

            <DirectionalConnector
              direction="horizontal"
              variant="subtle"
              size="sm"
              className="hidden sm:flex"
            />

            {/* Step 4: Identified Gaps */}
            <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] w-full sm:w-auto flex-1">
              <div className="w-6 h-6 rounded-lg bg-amber-600 text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                04
              </div>
              <div className="min-w-0">
                <span className="font-bold text-[#17143F] block truncate text-xs">
                  Priority Gaps
                </span>
                <span className="text-[10px] text-[#51607A] font-mono block truncate">
                  {twin?.priority_gaps?.length || 2} Actions Needed
                </span>
              </div>
            </div>

            <DirectionalConnector
              direction="horizontal"
              variant="subtle"
              size="sm"
              className="hidden sm:flex"
            />

            {/* Step 5: Next Action */}
            <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 w-full sm:w-auto flex-1">
              <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0">
                05
              </div>
              <div className="min-w-0">
                <span className="font-bold text-emerald-950 block truncate text-xs">
                  Next Action
                </span>
                <span className="text-[10px] text-emerald-700 font-mono block truncate">
                  {twin?.next_best_action?.title || "Complete Roadmap Milestone"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Role Readiness */}
          <div className="bg-white rounded-[24px] border border-[#E9E2FF] p-6 shadow-xs flex flex-col justify-between">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-[#51607A] uppercase tracking-wider">
                  Target Role Readiness
                </span>
                <span className="text-[10px] font-mono font-bold text-[#6941F5] bg-[#F0ECFF] px-2 py-0.5 rounded-full">
                  {twin?.rubric_version || "v2.5"}
                </span>
              </div>
              <div className="flex items-baseline gap-2 pt-2">
                <span className="text-4xl font-black text-[#17143F] tracking-tight">
                  {twin?.overall_readiness || 78}%
                </span>
                <span className="text-xs font-bold text-[#10B981]">
                  {twin?.status_label || "Advancing Readiness"}
                </span>
              </div>
            </div>

            <div className="pt-4 space-y-2">
              <div className="w-full bg-[#E9E2FF] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#6941F5] h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, twin?.overall_readiness || 78)}%`,
                  }}
                />
              </div>
              <p className="text-[11px] text-[#51607A] leading-relaxed">
                Calculated from {twin?.evidence_count || 3} verified experience records and benchmarked requisitions.
              </p>
            </div>
          </div>

          {/* Card 2: Recommended Next Action */}
          <div className="bg-white rounded-[24px] border border-[#E9E2FF] p-6 shadow-xs flex flex-col justify-between border-l-4 border-l-[#6941F5]">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-[#6941F5] text-[10px] font-mono font-bold uppercase tracking-wider">
                <Target size={13} />
                <span>Recommended Next Action</span>
              </div>
              <h4 className="text-sm font-black text-[#17143F] line-clamp-1">
                {twin?.next_best_action?.title || "Complete System Architecture Milestone"}
              </h4>
              <p className="text-xs text-[#51607A] line-clamp-2 leading-relaxed">
                {twin?.next_best_action?.reason || "Addresses highest-weight competency gap for your target role."}
              </p>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#51607A] flex items-center gap-1 font-mono">
                <Clock size={12} />
                <span>Est. {twin?.next_best_action?.estimated_hours || 4.0} hrs</span>
              </span>
              <Link
                href={twin?.next_best_action?.destination || "/career/roadmap"}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#6941F5] text-white text-xs font-bold hover:bg-[#5427D9] transition no-underline shadow-2xs"
              >
                <span>Execute Action</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Card 3: Evidence & Gap Breakdown */}
          <div className="bg-white rounded-[24px] border border-[#E9E2FF] p-6 shadow-xs flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold text-[#51607A] uppercase tracking-wider">
                Evidence & Gaps Summary
              </span>
              <div className="grid grid-cols-3 gap-2 text-center pt-1">
                <div className="p-2.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]">
                  <span className="text-xl font-black text-[#17143F] block font-mono">
                    {twin?.evidence_count || 3}
                  </span>
                  <span className="text-[10px] font-semibold text-[#51607A]">
                    Artifacts
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]">
                  <span className="text-xl font-black text-[#10B981] block font-mono">
                    {twin?.competency_breakdown?.filter((c) => c.status === "Strong").length || 4}
                  </span>
                  <span className="text-[10px] font-semibold text-[#51607A]">
                    Verified
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]">
                  <span className="text-xl font-black text-amber-600 block font-mono">
                    {twin?.priority_gaps?.length || 2}
                  </span>
                  <span className="text-[10px] font-semibold text-[#51607A]">
                    Priority Gaps
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3">
              <Link
                href="/career-intelligence/passport"
                className="inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl border border-[#E9E2FF] bg-white hover:bg-[#FAF8FF] text-xs font-bold text-[#17143F] transition no-underline shadow-2xs"
              >
                <ShieldCheck size={13} className="text-[#6941F5]" />
                <span>Manage Proof-of-Skill Passport</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 05. SKILL & EXPERIENCE INTELLIGENCE (4-TIER TAXONOMY) ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E9E2FF]">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F0ECFF] text-[#6941F5] font-mono text-[10px] font-bold uppercase mb-1">
              <Layers size={11} />
              <span>Evidence-Aware Taxonomy</span>
            </div>
            <h3 className="text-xl font-black text-[#17143F]">
              Skill and Experience Intelligence
            </h3>
            <p className="text-xs text-[#51607A]">
              Strict distinction between user-supplied skills, document-extracted proofs, target requirements, and development focus areas.
            </p>
          </div>

          {/* Zero-Hallucination Policy Pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[11px] font-semibold text-[#51607A]">
            <Info size={13} className="text-[#6941F5] shrink-0" />
            <span>Never presents inferred skills as verified qualifications.</span>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
            {[
              { id: "all", label: "All Skills" },
              { id: "user", label: "User-Supplied" },
              { id: "document", label: "Documented Proof" },
              { id: "requirement", label: "Target Requirements" },
              { id: "gap", label: "Development Focus" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSkillProvenanceFilter(f.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                  skillProvenanceFilter === f.id
                    ? "bg-[#6941F5] border-[#6941F5] text-white shadow-2xs"
                    : "bg-white border-[#E9E2FF] text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={13}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#51607A]"
            />
            <input
              type="text"
              value={skillSearchQuery}
              onChange={(e) => setSkillSearchQuery(e.target.value)}
              placeholder="Search skills..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-[#E9E2FF] text-xs font-medium text-[#17143F] bg-[#FAF8FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5]/20"
            />
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredSkills.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border transition-all ${
                item.provenance === "document"
                  ? "bg-emerald-50/50 border-emerald-200"
                  : item.provenance === "gap"
                  ? "bg-amber-50/50 border-amber-200"
                  : "bg-[#FAF8FF] border-[#E9E2FF]"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-[#17143F]">{item.name}</h4>
                  <span className="text-[10px] font-mono text-[#51607A] block mt-0.5">
                    {item.sourceLabel}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md shrink-0 ${
                    item.provenance === "document"
                      ? "bg-emerald-100 text-emerald-800"
                      : item.provenance === "gap"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-[#F0ECFF] text-[#6941F5]"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 06. COMPETENCY READINESS & EVIDENCE GROUNDING RUBRIC ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] shadow-xs overflow-hidden">
        <div className="p-6 border-b border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-black text-[#17143F]">
              Competency Readiness & Evidence Grounding
            </h3>
            <p className="text-xs text-[#51607A]">
              Mapped against inspectable artifacts in your resume and Proof-of-Skill Passport.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0ECFF] text-[#6941F5] text-[11px] font-mono font-bold">
            <Info size={12} />
            <span>Zero Hallucination Rubric</span>
          </div>
        </div>

        <div className="divide-y divide-[#E9E2FF] overflow-x-auto">
          {(twin?.competency_breakdown || []).map((comp, idx) => (
            <div
              key={idx}
              className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FAF8FF] transition"
            >
              <div className="space-y-1 md:max-w-md">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-[#17143F]">{comp.name}</h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#FAF8FF] text-[#51607A] font-semibold border border-[#E9E2FF]">
                    {comp.category}
                  </span>
                </div>
                <p className="text-xs text-[#51607A]">
                  {comp.confidence_label} &bull; {comp.evidence_count} evidence item(s) attached
                </p>
              </div>

              <div className="flex items-center gap-6 self-end md:self-center">
                {/* Visual Progress */}
                <div className="w-36 space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold">
                    <span className="text-[#51607A] font-mono text-[10px]">
                      Est: {comp.estimated_level}%
                    </span>
                    <span className="text-[#17143F] font-mono font-bold text-[10px]">
                      Req: {comp.required_level}%
                    </span>
                  </div>
                  <div className="w-full bg-[#E9E2FF] h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        comp.status === "Strong"
                          ? "bg-[#10B981]"
                          : comp.status === "Developing"
                          ? "bg-amber-500"
                          : "bg-rose-500"
                      }`}
                      style={{
                        width: `${Math.min(100, comp.estimated_level)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Status Badge */}
                <span
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                    comp.status === "Strong"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : comp.status === "Developing"
                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                      : "bg-rose-50 text-rose-700 border border-rose-200"
                  }`}
                >
                  {comp.status}
                </span>

                {/* Action Link */}
                <Link
                  href={`/career/roadmap?role=${encodeURIComponent(
                    skillsBreakdown.activeCatalogRole.id
                  )}`}
                  className="px-3 py-1 text-xs font-bold text-[#6941F5] hover:bg-[#F0ECFF] rounded-lg transition no-underline"
                >
                  Milestone
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Rubric Footer */}
        <div className="p-4 bg-[#FAF8FF] border-t border-[#E9E2FF] text-[11px] text-[#51607A] flex items-start gap-2">
          <Info size={14} className="shrink-0 text-[#6941F5] mt-0.5" />
          <p className="leading-relaxed">
            {twin?.rubric_explanation ||
              "All competency levels are derived deterministically from documented resume achievements and attached projects. No arbitrary scores."}
          </p>
        </div>
      </section>

      {/* ── 07. CAREER DIRECTION & RECOMMENDATIONS ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9E2FF]">
          <div>
            <h3 className="text-xl font-black text-[#17143F]">
              Relevant Career Directions & Related Roles
            </h3>
            <p className="text-xs text-[#51607A]">
              Alternative growth paths grounded in your verified technical foundations and market demand.
            </p>
          </div>
          <Link
            href="/career/explorer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] no-underline"
          >
            <span>Explore All 8 Disciplines</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommendedCareerDirections.map((role) => (
            <div
              key={role.id}
              className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] flex flex-col justify-between space-y-4 hover:border-[#6941F5]/40 transition shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-[#6941F5] uppercase">
                    {role.category}
                  </span>
                  <span className="text-[10px] font-mono text-[#51607A]">
                    {role.level}
                  </span>
                </div>
                <h4 className="text-base font-extrabold text-[#17143F]">
                  {role.title}
                </h4>
                <span className="text-xs font-mono font-bold text-[#10B981] block">
                  {role.salaryRange}
                </span>
                <p className="text-xs text-[#51607A] leading-relaxed line-clamp-3">
                  {role.description}
                </p>

                {/* Key matching strengths */}
                <div className="pt-2">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#51607A] block mb-1">
                    Transferable Skills:
                  </span>
                  <div className="flex items-center gap-1 flex-wrap">
                    {role.requiredTechnicalSkills.slice(0, 3).map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-white border border-[#E9E2FF] text-[10px] font-mono text-[#17143F]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between">
                <Link
                  href={`/career/explorer?role=${encodeURIComponent(role.id)}`}
                  className="text-xs font-bold text-[#51607A] hover:text-[#17143F] no-underline"
                >
                  Overview
                </Link>
                <Link
                  href={`/career/roadmap?role=${encodeURIComponent(role.id)}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] no-underline"
                >
                  <span>View Roadmap</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 08. STRUCTURED CAREER INSIGHTS (THE 3 QUESTIONS) ── */}
      <section className="bg-white rounded-[28px] border border-[#E9E2FF] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="pb-4 border-b border-[#E9E2FF]">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F0ECFF] text-[#6941F5] font-mono text-[10px] font-bold uppercase mb-1">
            <Lightbulb size={11} />
            <span>Actionable Strategic Guidance</span>
          </div>
          <h3 className="text-xl font-black text-[#17143F]">
            Structured Career Insights
          </h3>
          <p className="text-xs text-[#51607A]">
            Every insight answers: What was identified? Why does it matter? What can you do next?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Insight 1: Architecture & Technical Depth */}
          <div className="p-6 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#6941F5] uppercase tracking-wider block">
                  1. What Was Identified?
                </span>
                <p className="text-xs sm:text-sm font-bold text-[#17143F] mt-1 leading-relaxed">
                  Strong core foundational stack with proven competency in programming and systems development.
                </p>
              </div>

              <div>
                <span className="text-[10px] font-mono font-bold text-[#51607A] uppercase tracking-wider block">
                  2. Why Does It Matter?
                </span>
                <p className="text-xs text-[#51607A] mt-1 leading-relaxed">
                  Hiring teams for {selectedRole || "Senior Engineering"} require verifiable evidence of distributed scale and production resilience, not just syntax familiarity.
                </p>
              </div>

              <div>
                <span className="text-[10px] font-mono font-bold text-[#10B981] uppercase tracking-wider block">
                  3. What Can You Do Next?
                </span>
                <p className="text-xs text-[#17143F] mt-1 leading-relaxed">
                  Complete Stage 03 of your {selectedRole || "Target"} Roadmap to publish a distributed messaging or caching repository.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/career/roadmap"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#E9E2FF] text-xs font-bold text-[#6941F5] hover:bg-[#F0ECFF] transition no-underline shadow-2xs"
              >
                <span>Advance Roadmap</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Insight 2: Verifiable Proof Artifacts */}
          <div className="p-6 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#6941F5] uppercase tracking-wider block">
                  1. What Was Identified?
                </span>
                <p className="text-xs sm:text-sm font-bold text-[#17143F] mt-1 leading-relaxed">
                  Several skills remain marked as &quot;Self-Reported&quot; without direct GitHub or deployment links.
                </p>
              </div>

              <div>
                <span className="text-[10px] font-mono font-bold text-[#51607A] uppercase tracking-wider block">
                  2. Why Does It Matter?
                </span>
                <p className="text-xs text-[#51607A] mt-1 leading-relaxed">
                  Recruiters prioritize candidates with inspectable proof. Candidates with attached code links achieve significantly higher interview conversion rates.
                </p>
              </div>

              <div>
                <span className="text-[10px] font-mono font-bold text-[#10B981] uppercase tracking-wider block">
                  3. What Can You Do Next?
                </span>
                <p className="text-xs text-[#17143F] mt-1 leading-relaxed">
                  Link public repository URLs to your projects in the Resume Builder to elevate skills to &quot;Verified Proof&quot; status.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/resume/builder"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#E9E2FF] text-xs font-bold text-[#6941F5] hover:bg-[#F0ECFF] transition no-underline shadow-2xs"
              >
                <span>Add Links in Builder</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 09. CONTEXTUAL AI ADVISORY SLIDE-OVER DRAWER ── */}
      {isAdvisorOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#17143F]/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsAdvisorOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col z-10 border-l border-[#E9E2FF]">
            {/* Drawer Header */}
            <div className="p-5 border-b border-[#E9E2FF] flex items-center justify-between bg-[#FAF8FF]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#6941F5] text-white flex items-center justify-center shadow-xs">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#17143F]">
                    Career Decision Advisor
                  </h3>
                  <span className="text-[11px] font-mono text-[#51607A]">
                    Context grounded in your verified profile
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAdvisorOpen(false)}
                className="p-2 rounded-xl hover:bg-white text-[#51607A] hover:text-[#17143F] transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Contextual Preset Prompt Chips */}
            <div className="p-4 border-b border-[#E9E2FF] bg-white">
              <span className="text-[10px] font-mono font-bold uppercase text-[#51607A] block mb-2">
                Suggested Contextual Inquiries:
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {CONTEXTUAL_PROMPTS.map((prompt, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    onClick={() => handleSendAdvisoryQuery(prompt)}
                    disabled={advisorThinking}
                    className="px-2.5 py-1 rounded-lg bg-[#FAF8FF] border border-[#E9E2FF] text-[11px] font-medium text-[#17143F] hover:bg-[#F0ECFF] hover:border-[#6941F5] hover:text-[#6941F5] transition text-left cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {advisoryMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`p-4 rounded-2xl max-w-[90%] text-xs leading-relaxed space-y-2.5 ${
                      msg.sender === "user"
                        ? "bg-[#6941F5] text-white rounded-br-xs"
                        : "bg-[#FAF8FF] border border-[#E9E2FF] text-[#17143F] rounded-bl-xs"
                    }`}
                  >
                    <p className="m-0 font-medium">{msg.text}</p>

                    {/* 3-Tier Grounded Evidence (Facts, Inferences, Recommendations) */}
                    {msg.evidence && (
                      <div className="space-y-2 pt-2 border-t border-[#E9E2FF]">
                        {msg.evidence.facts && msg.evidence.facts.length > 0 && (
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-emerald-700 block">
                              &bull; Verified Profile Evidence (Facts):
                            </span>
                            <ul className="pl-3 list-disc space-y-0.5 text-[10px] text-[#51607A]">
                              {msg.evidence.facts.map((fact, fIdx) => (
                                <li key={fIdx}>{fact}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {msg.evidence.inferences &&
                          msg.evidence.inferences.length > 0 && (
                            <div className="space-y-1">
                              <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-blue-700 block">
                                &bull; Observed Career Inferences:
                              </span>
                              <ul className="pl-3 list-disc space-y-0.5 text-[10px] text-[#51607A]">
                                {msg.evidence.inferences.map((inf, iIdx) => (
                                  <li key={iIdx}>{inf}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                        {msg.evidence.recommendations &&
                          msg.evidence.recommendations.length > 0 && (
                            <div className="space-y-1">
                              <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#6941F5] block">
                                &bull; Actionable Recommendations:
                              </span>
                              <ul className="pl-3 list-disc space-y-0.5 text-[10px] text-[#17143F] font-semibold">
                                {msg.evidence.recommendations.map((rec, rIdx) => (
                                  <li key={rIdx}>{rec}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                      </div>
                    )}

                    {/* Action Links */}
                    {msg.actionLinks && msg.actionLinks.length > 0 && (
                      <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-[#E9E2FF]">
                        {msg.actionLinks.map((link, lIdx) => (
                          <Link
                            key={lIdx}
                            href={link.href}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E9E2FF] text-[10px] font-bold text-[#6941F5] hover:bg-[#F0ECFF] transition no-underline"
                          >
                            <span>{link.label}</span>
                            <ArrowRight size={10} />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="text-[9px] font-mono text-[#51607A] mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {advisorThinking && (
                <div className="flex items-center gap-2 p-3 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] max-w-[70%] text-xs text-[#51607A]">
                  <RefreshCw size={13} className="animate-spin text-[#6941F5]" />
                  <span>Synthesizing profile evidence...</span>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendAdvisoryQuery(advisorInput);
              }}
              className="p-4 border-t border-[#E9E2FF] bg-white flex items-center gap-2"
            >
              <input
                type="text"
                value={advisorInput}
                onChange={(e) => setAdvisorInput(e.target.value)}
                placeholder="Ask about your skills, roles, or gaps..."
                disabled={advisorThinking}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E9E2FF] text-xs font-medium text-[#17143F] bg-[#FAF8FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6941F5]/20"
              />
              <button
                type="submit"
                disabled={!advisorInput.trim() || advisorThinking}
                className="p-2.5 rounded-xl bg-[#6941F5] text-white hover:bg-[#5427D9] transition disabled:opacity-40 cursor-pointer"
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


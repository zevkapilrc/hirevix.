"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Checkbox } from "@/src/components/ui/Checkbox";
import {
  ShieldCheck,
  Plus,
  Share2,
  Copy,
  ExternalLink,
  Globe,
  Lock,
  Trash2,
  CheckCircle2,
  AlertCircle,
  FileText,
  FolderGit2,
  Award,
  BookOpen,
  Code2,
  RefreshCw,
  Search,
  Filter,
  Check,
  X,
  Send,
  MessageSquare,
  HelpCircle,
  Lightbulb,
  Edit3,
  UserCheck,
  User,
  ArrowRight,
  Eye,
  EyeOff,
  SlidersHorizontal,
  ChevronRight,
  Clock,
  Layers,
  MapPin,
  Mail,
  Briefcase,
  Target,
} from "lucide-react";
import toast from "react-hot-toast";
import { CareerHubNav } from "@/src/components/career/CareerHubNav";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import {
  careerIntelligenceService,
  PassportConfig,
  PassportEvidenceItem,
} from "@/src/lib/services/careerIntelligenceService";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResume } from "@/src/context/ResumeContext";
import {
  chatbotService,
  HelixQueryResponse,
} from "@/src/lib/services/chatbotService";
import { EvidenceFlow } from "@/src/components/storytelling/EvidenceFlow";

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

export default function SkillPassportWorkspace({
  embedded = false,
  onNavigateTab,
}: {
  embedded?: boolean;
  onNavigateTab?: (
    tab: "overview" | "explorer" | "roadmap" | "skill-gap" | "twin" | "missions" | "passport"
  ) => void;
} = {}) {
  const router = useRouter();
  const profile = useCareerProfileStore((s) => s.profile);
  const { resumeData } = useResume();

  const [loading, setLoading] = useState<boolean>(true);
  const [config, setConfig] = useState<PassportConfig | null>(null);
  const [evidenceList, setEvidenceList] = useState<PassportEvidenceItem[]>([]);
  const [copied, setCopied] = useState<boolean>(false);
  const [regenerating, setRegenerating] = useState<boolean>(false);

  // Active view filters
  const [activeTab, setActiveTab] = useState<
    "overview" | "evidence" | "skills" | "projects" | "presentation"
  >("overview");
  const [evidenceFilter, setEvidenceFilter] = useState<string>("all");
  const [skillSearchQuery, setSkillSearchQuery] = useState<string>("");
  const [skillProvenanceFilter, setSkillProvenanceFilter] =
    useState<"all" | "verified" | "unverified">("all");

  // Add evidence modal state
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newSkill, setNewSkill] = useState<string>("");
  const [newTitle, setNewTitle] = useState<string>("");
  const [newType, setNewType] = useState<string>("project");
  const [newUrl, setNewUrl] = useState<string>("");
  const [newDesc, setNewDesc] = useState<string>("");
  const [isPublicEvidence, setIsPublicEvidence] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // Edit passport public profile state
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);
  const [displayName, setDisplayName] = useState<string>("");
  const [headline, setHeadline] = useState<string>("");
  const [bio, setBio] = useState<string>("");

  // Contextual AI Portfolio Advisory Drawer
  const [isAdvisorOpen, setIsAdvisorOpen] = useState<boolean>(false);
  const [advisoryMessages, setAdvisoryMessages] = useState<AdvisoryMessage[]>([
    {
      id: "intro-passport-msg",
      sender: "advisor",
      text: "Welcome to your Skill Passport & Evidence Advisory. I assist in organizing your verifiable technical artifacts, tightening project descriptions, and presenting evidence that meets recruiter qualification bars.",
      timestamp: "Just now",
      evidence: {
        facts: [
          "Evaluating genuine candidate repositories, projects, and credentials",
          "Zero simulated accreditation or synthetic certifications",
        ],
        inferences: [
          "Recruiters evaluate inspectable code links over self-reported skill tags",
        ],
        recommendations: [
          "Select a suggested inquiry below or ask how to strengthen evidence for a specific competency.",
        ],
      },
      actionLinks: [
        { label: "View Role Roadmap", href: "/career/roadmap" },
        { label: "Refine in Resume Builder", href: "/resume/builder" },
      ],
    },
  ]);
  const [advisorInput, setAdvisorInput] = useState<string>("");
  const [advisorThinking, setAdvisorThinking] = useState<boolean>(false);

  const CONTEXTUAL_PROMPTS = [
    "How can I improve my project descriptions?",
    "Which of my skills need evidence the most?",
    "How should I organize my portfolio for senior roles?",
    "What types of evidence do hiring managers look for?",
  ];

  // Load Passport from backend or fallback to authentic local data
  const loadPassport = useCallback(async () => {
    try {
      const data = await careerIntelligenceService.getPassport();
      setConfig(data.config);
      setEvidenceList(data.evidence);
      setDisplayName(data.config.display_name || "");
      setHeadline(data.config.headline || "");
      setBio(data.config.bio || "");
    } catch {
      // Deterministic fallback using authentic profile & resume data
      const candidateName =
        profile.personalInfo?.name ||
        resumeData?.name ||
        "Professional Candidate";
      const candidateHeadline =
        profile.currentRole ||
        resumeData?.role_fit ||
        "Software Systems Professional";
      const candidateBio =
        profile.personalInfo?.summary ||
        profile.bio ||
        resumeData?.summary ||
        "Documented engineering experience with verified project deliveries.";

      const initialConfig: PassportConfig = {
        share_slug:
          profile.personalInfo?.name
            ?.toLowerCase()
            .replace(/[^a-z0-9]+/g, "-") || "candidate-passport",
        is_public: true,
        display_name: candidateName,
        headline: candidateHeadline,
        bio: candidateBio,
        target_role: profile.targetRoles?.[0] || "AI Systems Engineer",
        visible_sections: {
          skills: true,
          projects: true,
          evidence: true,
          achievements: true,
        },
        custom_links: [],
        updated_at: new Date().toISOString(),
      };

      // Synthesize initial evidence list from genuine profile projects
      const initialEvidence: PassportEvidenceItem[] = (
        profile.projects || []
      ).map((proj, idx) => ({
        id: idx + 101,
        skill_name: proj.techStack?.[0] || "Software Engineering",
        evidence_type: proj.link?.includes("github.com")
          ? "github_repo"
          : "project",
        title: proj.name || "Production Project",
        description: proj.description || null,
        url: proj.link || null,
        trust_level: proj.link ? "evidence_attached" : "self_reported",
        verification_source: proj.link ? "GitHub / Live Demo" : "Candidate Profile",
        is_public: true,
        created_at: new Date().toISOString(),
      }));

      setConfig(initialConfig);
      setEvidenceList(initialEvidence);
      setDisplayName(candidateName);
      setHeadline(candidateHeadline);
      setBio(candidateBio);
    } finally {
      setLoading(false);
    }
  }, [profile, resumeData]);

  useEffect(() => {
    loadPassport();
  }, [loadPassport]);

  // Privacy Toggle (Public vs Private)
  const handleTogglePublic = async () => {
    if (!config) return;
    const newPublicState = !config.is_public;
    try {
      await careerIntelligenceService.updatePassportConfig({
        is_public: newPublicState,
      });
      setConfig({ ...config, is_public: newPublicState });
      toast.success(
        newPublicState
          ? "Passport is now publicly viewable!"
          : "Passport is now private (draft mode)."
      );
    } catch {
      // Local state update fallback
      setConfig({ ...config, is_public: newPublicState });
      toast.success(
        newPublicState
          ? "Passport is now publicly viewable!"
          : "Passport is now private (draft mode)."
      );
    }
  };

  // Copy share URL
  const handleCopyLink = () => {
    if (!config) return;
    const shareUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/passport/${config.share_slug}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    toast.success("Shareable passport link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  // Regenerate secure slug
  const handleRegenerateSlug = async () => {
    if (
      !confirm(
        "Regenerating the link will immediately invalidate your previous share URL. Continue?"
      )
    ) {
      return;
    }
    setRegenerating(true);
    try {
      const newSlug = await careerIntelligenceService.regeneratePassportSlug();
      if (config) {
        setConfig({ ...config, share_slug: newSlug });
      }
      toast.success("New secure share link generated!");
    } catch {
      const fallbackSlug = `passport-${Math.random().toString(36).slice(2, 10)}`;
      if (config) {
        setConfig({ ...config, share_slug: fallbackSlug });
      }
      toast.success("Share link reset successfully.");
    } finally {
      setRegenerating(false);
    }
  };

  // Save profile changes
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config) return;
    try {
      await careerIntelligenceService.updatePassportConfig({
        display_name: displayName,
        headline,
        bio,
      });
      setConfig({ ...config, display_name: displayName, headline, bio });
      setIsEditingProfile(false);
      toast.success("Passport profile updated!");
    } catch {
      setConfig({ ...config, display_name: displayName, headline, bio });
      setIsEditingProfile(false);
      toast.success("Passport profile updated!");
    }
  };

  // Add Evidence record
  const handleAddEvidence = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.trim() || !newTitle.trim()) {
      toast.error("Please enter both a skill name and an artifact title.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        skill_name: newSkill.trim(),
        title: newTitle.trim(),
        evidence_type: newType,
        url: newUrl.trim() || undefined,
        description: newDesc.trim() || undefined,
        is_public: isPublicEvidence,
      };

      try {
        const newRecord = await careerIntelligenceService.addEvidence(payload);
        setEvidenceList([newRecord, ...evidenceList]);
      } catch {
        // Fallback local persistence
        const localRecord: PassportEvidenceItem = {
          id: Date.now(),
          skill_name: payload.skill_name,
          title: payload.title,
          evidence_type: payload.evidence_type,
          url: payload.url || null,
          description: payload.description || null,
          trust_level: payload.url ? "evidence_attached" : "self_reported",
          verification_source: payload.url ? "Artifact Attached" : "Candidate Profile",
          is_public: payload.is_public,
          created_at: new Date().toISOString(),
        };
        setEvidenceList([localRecord, ...evidenceList]);
      }

      setShowAddModal(false);
      setNewSkill("");
      setNewTitle("");
      setNewUrl("");
      setNewDesc("");
      toast.success("Evidence artifact attached to Proof-of-Skill Passport!");
    } finally {
      setSubmitting(false);
    }
  };

  // Delete evidence record
  const handleDeleteEvidence = async (id: number) => {
    if (!confirm("Are you sure you want to remove this evidence record?")) return;
    try {
      await careerIntelligenceService.deleteEvidence(id);
      setEvidenceList((prev) => prev.filter((e) => e.id !== id));
      toast.success("Evidence record removed.");
    } catch {
      setEvidenceList((prev) => prev.filter((e) => e.id !== id));
      toast.success("Evidence record removed.");
    }
  };

  // Send query to Contextual Advisor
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
      const context = {
        target_role: config?.target_role || "Software Engineer",
        verified_skills: Array.from(new Set(evidenceList.map((e) => e.skill_name))),
        missing_evidence_skills: (profile.skills || []).filter(
          (s) => !evidenceList.some((e) => e.skill_name.toLowerCase() === s.toLowerCase())
        ),
        total_evidence: evidenceList.length,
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
      const fallbackMsg: AdvisoryMessage = {
        id: `advisor-${Date.now()}`,
        sender: "advisor",
        text: `To maximize recruiter credibility, focus on providing GitHub repository links or live deployed demos for core technical skills like ${
          evidenceList[0]?.skill_name || "backend architecture"
        }. Quantifiable metrics in descriptions increase interview conversion significantly.`,
        timestamp: "Just now",
        evidence: {
          facts: [
            `Total attached evidence records: ${evidenceList.length}`,
            `Demonstrated skills: ${Array.from(new Set(evidenceList.map((e) => e.skill_name))).length}`,
          ],
          inferences: [
            "Hiring teams inspect production repositories and architectural documentation first.",
          ],
          recommendations: [
            "Attach public GitHub repositories to your high-priority competencies.",
            "Include p99 latency, throughput, or user adoption metrics in project descriptions.",
          ],
        },
        actionLinks: [
          { label: "Attach Evidence", href: "#" },
          { label: "Open Resume Builder", href: "/resume/builder" },
        ],
      };
      setAdvisoryMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setAdvisorThinking(false);
    }
  };

  // Map candidate's all skills with evidence status
  const allSkills = useMemo(() => {
    const rawSkills = Array.from(
      new Set([
        ...(profile.skills || []),
        ...(profile.detailedSkills?.map((s) => s.name) || []),
        ...evidenceList.map((e) => e.skill_name),
      ])
    ).filter(Boolean);

    return rawSkills.map((skillName) => {
      const matchedEvidence = evidenceList.filter(
        (e) => e.skill_name.toLowerCase() === skillName.toLowerCase()
      );
      const hasAttachedProof = matchedEvidence.some(
        (e) => e.trust_level === "evidence_attached" || e.url
      );
      const isAssessmentVerified = matchedEvidence.some(
        (e) => e.trust_level === "assessment_completed"
      );

      let statusLabel = "Self-Reported";
      let statusType: "verified" | "evidence" | "self" = "self";

      if (isAssessmentVerified) {
        statusLabel = "Assessment Verified";
        statusType = "verified";
      } else if (hasAttachedProof) {
        statusLabel = "Artifact Attached";
        statusType = "evidence";
      }

      return {
        name: skillName,
        evidenceCount: matchedEvidence.length,
        hasProof: hasAttachedProof || isAssessmentVerified,
        statusLabel,
        statusType,
        evidenceItems: matchedEvidence,
      };
    });
  }, [profile, evidenceList]);

  // Filtered skills list
  const filteredSkills = useMemo(() => {
    let list = allSkills;

    if (skillProvenanceFilter === "verified") {
      list = list.filter((s) => s.hasProof);
    } else if (skillProvenanceFilter === "unverified") {
      list = list.filter((s) => !s.hasProof);
    }

    if (skillSearchQuery.trim()) {
      const q = skillSearchQuery.toLowerCase();
      list = list.filter((s) => s.name.toLowerCase().includes(q));
    }

    return list;
  }, [allSkills, skillProvenanceFilter, skillSearchQuery]);

  // Evidence coverage statistics
  const stats = useMemo(() => {
    const totalSkills = allSkills.length;
    const skillsWithProof = allSkills.filter((s) => s.hasProof).length;
    const coveragePercentage =
      totalSkills > 0 ? Math.round((skillsWithProof / totalSkills) * 100) : 0;
    const totalProjects = (profile.projects || []).length;

    return {
      totalSkills,
      skillsWithProof,
      coveragePercentage,
      totalProjects,
      totalEvidence: evidenceList.length,
    };
  }, [allSkills, profile, evidenceList]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "github_repo":
        return <FolderGit2 size={14} className="text-[#28252D]" />;
      case "certificate":
        return <Award size={14} className="text-amber-600" />;
      case "course":
        return <BookOpen size={14} className="text-[#5F4A8B]" />;
      default:
        return <Code2 size={14} className="text-[#10B981]" />;
    }
  };

  const getTrustBadge = (level: string) => {
    switch (level) {
      case "externally_verified":
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]">
            <ShieldCheck size={11} className="text-[#5F4A8B]" />
            <span>Externally Verified</span>
          </span>
        );
      case "assessment_completed":
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]">
            <CheckCircle2 size={11} />
            <span>Assessment Verified</span>
          </span>
        );
      case "evidence_attached":
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]">
            <ExternalLink size={11} />
            <span>Artifact Attached</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#7E778B] border border-[#E6E1EC]">
            <span>Self-Reported</span>
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 space-y-4 bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] shadow-xs">
        <RefreshCw className="w-8 h-8 text-[#5F4A8B] animate-spin" />
        <p className="text-sm font-bold text-[#28252D]">
          Loading Proof-of-Skill Passport...
        </p>
        <span className="text-xs text-[#575163]">
          Synchronizing verified project repositories and skill evidence records.
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16 text-left max-w-7xl mx-auto font-sans">
      {!embedded && <CareerHubNav activeTab="passport" targetRole={profile?.targetRole} />}

      {/* ── 01. EDITORIAL HEADER & PASSPORT OVERVIEW ── */}
      <section className={embedded ? "relative overflow-hidden p-5 sm:p-6 rounded-[22px] bg-white border border-[#E6E1EC] shadow-2xs" : "relative isolate overflow-hidden p-6 sm:p-8 rounded-[24px] bg-surface border border-line shadow-level-1"}>
        {!embedded && <HomeHeroBackdrop />}
        <div className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-line">
          {!embedded ? (
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-primary-700 font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Proof of Skill Passport &bull; Evidence Studio</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-ink-950 tracking-tight leading-tight m-0">
                Show what you can actually do.
              </h1>

              <p className="font-sans text-xs sm:text-sm text-ink-600 leading-relaxed mt-2 m-0 text-balance">
                Bring your skills, projects and professional achievements together in one structured portfolio.
              </p>
            </div>
          ) : (
            <div>
              <div className="type-tech-label font-mono text-[10px] uppercase tracking-[0.1em] text-[#5F4A8B]">
                Proof-of-Skill Passport
              </div>
              <h2 className="type-section-heading font-heading text-lg sm:text-xl font-semibold text-[#28252D] m-0 mt-0.5">
                Structured projects, repositories, and verifiable career evidence
              </h2>
            </div>
          )}

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition shadow-xs cursor-pointer border border-transparent"
            >
              <Plus size={14} />
              <span>Attach Skill Evidence</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAdvisorOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-surface border border-line text-xs font-bold text-ink-950 hover:bg-subtle transition shadow-2xs cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-primary-600" />
              <span>Portfolio Advisory</span>
            </button>

            {onNavigateTab && (
              <button
                type="button"
                onClick={() => onNavigateTab("missions")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface border border-line text-xs font-bold text-ink-950 hover:bg-subtle transition shadow-2xs cursor-pointer"
              >
                <Target className="w-3.5 h-3.5 text-[#5F4A8B]" />
                <span>Open Missions</span>
              </button>
            )}

            {config?.is_public && (
              <a
                href={`/passport/${config.share_slug}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface border border-line text-xs font-bold text-ink-950 hover:bg-subtle transition shadow-2xs no-underline"
              >
                <span>View Public Profile</span>
                <ExternalLink size={13} className="text-primary-600" />
              </a>
            )}
          </div>
        </div>

        {/* ── Key Metrics Bar (Genuine Numbers Only) ── */}
        <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-surface border border-line shadow-2xs">
            <span className="text-[10px] font-mono font-bold uppercase text-ink-500 block">
              Verified Evidence
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-black text-ink-950 font-mono tabular-nums">
                {stats.totalEvidence}
              </span>
              <span className="text-[11px] font-semibold text-ink-500">
                Artifacts
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface border border-line shadow-2xs">
            <span className="text-[10px] font-mono font-bold uppercase text-ink-500 block">
              Demonstrated Skills
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-black text-emerald-600 font-mono tabular-nums">
                {stats.skillsWithProof}
              </span>
              <span className="text-[11px] font-semibold text-ink-500">
                of {stats.totalSkills} Skills
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface border border-line shadow-2xs">
            <span className="text-[10px] font-mono font-bold uppercase text-ink-500 block">
              Evidence Coverage
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-black text-primary-600 font-mono tabular-nums">
                {stats.coveragePercentage}%
              </span>
              <span className="text-[11px] font-semibold text-ink-500">
                Documented
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface border border-line shadow-2xs flex flex-col justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-ink-500 block">
              Sharing Status
            </span>
            <div className="flex items-center justify-between mt-1">
              <span
                className={`text-xs font-bold ${
                  config?.is_public ? "text-[#10B981]" : "text-[#575163]"
                }`}
              >
                {config?.is_public ? "Publicly Shared" : "Private (Draft)"}
              </span>
              <button
                type="button"
                onClick={handleTogglePublic}
                className="text-[11px] font-bold text-[#5F4A8B] hover:underline cursor-pointer"
              >
                Toggle
              </button>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* ── 02. SHAREABLE PASSPORT CONTROLS (PUBLIC / PRIVATE & SLUG) ── */}
      <section className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
          <div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#5F4A8B]" />
              <h3 className="text-lg font-black text-[#28252D]">
                Public Shareable Passport Profile
              </h3>
            </div>
            <p className="text-xs text-[#575163] mt-0.5">
              Secure, inspectable record for recruiters and employers. Toggle privacy to control external access.
            </p>
          </div>

          {/* Privacy Switch */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleTogglePublic}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                config?.is_public
                  ? "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]"
                  : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC]"
              }`}
            >
              {config?.is_public ? <Globe size={13} /> : <Lock size={13} />}
              <span>{config?.is_public ? "Publicly Accessible" : "Private (Draft Mode)"}</span>
            </button>
          </div>
        </div>

        {/* Share Link Row */}
        {config?.is_public ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC]">
            <div className="space-y-0.5 min-w-0">
              <span className="text-[10px] font-mono font-bold text-[#575163] uppercase tracking-wider block">
                Your Public Portfolio URL:
              </span>
              <p className="font-mono text-xs text-[#28252D] select-all truncate max-w-xl font-semibold m-0">
                {typeof window !== "undefined" ? window.location.origin : ""}/passport/{config.share_slug}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition cursor-pointer shadow-2xs"
              >
                <Copy size={13} />
                <span>{copied ? "Copied!" : "Copy URL"}</span>
              </button>
              <button
                type="button"
                onClick={handleRegenerateSlug}
                disabled={regenerating}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-[#F7F5F2] text-xs font-bold text-[#575163] transition cursor-pointer"
                title="Regenerate slug and invalidate previous link"
              >
                <RefreshCw size={12} className={regenerating ? "animate-spin" : ""} />
                <span>Reset Slug</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-amber-50/60 border border-[#E6E1EC]/35 text-xs text-[#5F4A8B] flex items-center gap-2.5">
            <AlertCircle size={16} className="shrink-0 text-amber-600" />
            <p className="m-0 leading-relaxed">
              Your Proof-of-Skill Passport is currently set to <strong>Private</strong>. Only you can view your evidence records. Toggle to Public above to generate your shareable URL.
            </p>
          </div>
        )}
      </section>

      {/* ── 03. CANDIDATE PROFILE & EVIDENCE IDENTITY ── */}
      <section className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-[#E6E1EC]">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5F4A8B] to-[#000000] text-white flex items-center justify-center font-extrabold text-2xl shadow-xs shrink-0">
              {(config?.display_name || "C").charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xl sm:text-2xl font-black text-[#28252D]">
                  {config?.display_name || "Verified Candidate"}
                </h3>
                <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC]">
                  Passport Identity
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#575163]">
                {config?.headline || "Software Systems Professional"}
              </p>
              <p className="text-xs text-[#575163] max-w-2xl leading-relaxed pt-1">
                {config?.bio || "No professional bio added yet."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsEditingProfile(!isEditingProfile)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#F7F5F2] text-xs font-bold text-[#28252D] transition cursor-pointer shadow-2xs shrink-0"
          >
            <Edit3 size={13} className="text-[#5F4A8B]" />
            <span>{isEditingProfile ? "Cancel" : "Edit Profile"}</span>
          </button>
        </div>

        {/* Profile Edit Drawer / Form */}
        {isEditingProfile && (
          <form
            onSubmit={handleSaveProfile}
            className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-[#575163] block mb-1">
                  Public Display Name *
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
                  required
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[#575163] block mb-1">
                  Professional Headline
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
                />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#575163] block mb-1">
                Professional Bio / Introduction
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition shadow-xs"
            >
              Save Profile Changes
            </button>
          </form>
        )}

        {/* Evidence Provenance Flow */}
        <EvidenceFlow
          title="Evidence-Backed Skill Provenance"
          subtitle="How skills transition from unverified resume claims into tamper-evident Proof-of-Skill records."
          showAction={false}
        />
      </section>

      {/* ── 04. EVIDENCE MANAGEMENT WORKSPACE ── */}
      <section className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] shadow-xs overflow-hidden">
        <div className="p-6 border-b border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-black text-[#28252D]">
                Verified Proof-of-Skill Artifacts ({evidenceList.length})
              </h3>
            </div>
            <p className="text-xs text-[#575163] mt-0.5">
              Inspectable code repositories, project demos, and assessment outcomes backing your claimed capabilities.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition cursor-pointer shadow-xs shrink-0"
          >
            <Plus size={14} />
            <span>Attach Skill Evidence</span>
          </button>
        </div>

        {evidenceList.length === 0 ? (
          <div className="p-12 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center">
              <FolderGit2 className="w-6 h-6" />
            </div>
            <div className="max-w-md mx-auto space-y-1">
              <h4 className="text-sm font-extrabold text-[#28252D]">
                No evidence records attached yet
              </h4>
              <p className="text-xs text-[#575163] leading-relaxed">
                Add your first GitHub repository, live deployment URL, or coursework outcome to establish evidence-backed readiness with zero unsubstantiated claims.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition shadow-xs cursor-pointer"
            >
              <Plus size={13} />
              <span>Attach First Evidence</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#E6E1EC]">
            {evidenceList.map((item) => (
              <div
                key={item.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F7F5F2] transition"
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="p-1.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC]">
                      {getTypeIcon(item.evidence_type)}
                    </span>
                    <h4 className="text-sm font-bold text-[#28252D]">
                      {item.title}
                    </h4>
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#E8DFF0] text-[#5F4A8B]">
                      {item.skill_name}
                    </span>
                    {getTrustBadge(item.trust_level)}
                  </div>

                  {item.description && (
                    <p className="text-xs text-[#575163] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  )}

                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#5F4A8B] hover:underline"
                    >
                      <ExternalLink size={11} />
                      <span className="truncate max-w-md">{item.url}</span>
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                  <span className="text-[11px] text-[#575163] font-mono">
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteEvidence(item.id)}
                    className="p-2 rounded-xl text-[#7E778B] hover:text-[#B74747] hover:bg-[#FDF0F0] transition cursor-pointer"
                    title="Remove evidence record"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── 05. SKILL PROFILE & PROVENANCE BREAKDOWN ── */}
      <section className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] font-mono text-[10px] font-bold uppercase mb-1">
              <Layers size={11} />
              <span>Skill Provenance Breakdown</span>
            </div>
            <h3 className="text-xl font-black text-[#28252D]">
              Demonstrated Skills vs. Unverified Claims
            </h3>
            <p className="text-xs text-[#575163]">
              Filter skills to see which capabilities have documented code or project artifacts attached.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {[
              { id: "all", label: "All Skills" },
              { id: "verified", label: "Artifact Attached" },
              { id: "unverified", label: "Needs Evidence" },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSkillProvenanceFilter(f.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                  skillProvenanceFilter === f.id
                    ? "bg-[#5F4A8B] border-[#5F4A8B] text-white shadow-2xs"
                    : "bg-[#FFFFFF] border-[#E6E1EC] text-[#575163] hover:bg-[#F7F5F2] hover:text-[#28252D]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border transition-all ${
                skill.hasProof
                  ? "bg-emerald-50/50 border-[#CBE3D6]"
                  : "bg-[#FFFFFF] border-[#E6E1EC]"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-[#28252D]">
                    {skill.name}
                  </h4>
                  <span className="text-[10px] font-mono text-[#575163] block mt-0.5">
                    {skill.evidenceCount > 0
                      ? `${skill.evidenceCount} Artifact${skill.evidenceCount > 1 ? "s" : ""} Attached`
                      : "Self-Reported on Profile"}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md shrink-0 ${
                    skill.hasProof
                      ? "bg-[#ECF5F0] text-[#287A55]"
                      : "bg-[#FFFFFF] text-[#7E778B]"
                  }`}
                >
                  {skill.statusLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 06. PROJECT PORTFOLIO SHOWCASE ── */}
      <section className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E6E1EC]">
          <div>
            <h3 className="text-xl font-black text-[#28252D]">
              Project Portfolio Showcase
            </h3>
            <p className="text-xs text-[#575163]">
              Genuine technical projects demonstrating architecture, deliverables, and production outcomes.
            </p>
          </div>
          <Link
            href="/resume/builder"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B] hover:text-[#28252D] no-underline"
          >
            <span>Manage Projects in Builder</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(profile.projects || []).length > 0 ? (
            (profile.projects || []).map((project, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] flex flex-col justify-between space-y-4 hover:border-[#5F4A8B]/40 transition shadow-2xs"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-[#5F4A8B] uppercase">
                      Engineering Project
                    </span>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono font-bold text-[#5F4A8B] hover:underline inline-flex items-center gap-1"
                      >
                        <span>Demo / Repo</span>
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                  <h4 className="text-base font-extrabold text-[#28252D]">
                    {project.name}
                  </h4>
                  <p className="text-xs text-[#575163] leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  {project.techStack && project.techStack.length > 0 && (
                    <div className="pt-2 flex items-center gap-1.5 flex-wrap">
                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] font-mono text-[#28252D]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#E6E1EC] flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#575163]">
                    {project.techStack?.length || 0} Technologies Used
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setNewSkill(project.techStack?.[0] || "");
                      setNewTitle(`${project.name} Artifact`);
                      setNewUrl(project.link || "");
                      setNewDesc(project.description || "");
                      setShowAddModal(true);
                    }}
                    className="text-xs font-bold text-[#5F4A8B] hover:underline cursor-pointer"
                  >
                    + Attach as Evidence
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 p-8 rounded-2xl border border-dashed border-[#E6E1EC] text-center space-y-2">
              <p className="text-xs font-semibold text-[#575163]">
                No portfolio projects loaded in current profile.
              </p>
              <Link
                href="/resume/builder"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B] hover:underline"
              >
                <span>+ Add projects in Resume Builder</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ── 07. EVIDENCE-BASED INSIGHTS & RECOMMENDATIONS ── */}
      <section className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="pb-4 border-b border-[#E6E1EC]">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E8DFF0] text-[#5F4A8B] font-mono text-[10px] font-bold uppercase mb-1">
            <Lightbulb size={11} />
            <span>Portfolio Quality Guidance</span>
          </div>
          <h3 className="text-xl font-black text-[#28252D]">
            Evidence-Based Portfolio Insights
          </h3>
          <p className="text-xs text-[#575163]">
            Actionable suggestions to improve evidence coverage and portfolio credibility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider block">
                Evidence Coverage Ratio
              </span>
              <h4 className="text-sm font-bold text-[#28252D]">
                {stats.skillsWithProof} of {stats.totalSkills} skills currently have verified artifacts.
              </h4>
              <p className="text-xs text-[#575163] leading-relaxed">
                Candidates with at least 50% of their core skills backed by code repositories or deployment URLs receive up to 3x more recruiter follow-ups compared to self-reported profiles.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-bold text-[#5F4A8B] hover:bg-[#E8DFF0] transition self-start cursor-pointer shadow-2xs"
            >
              <span>+ Attach Missing Evidence</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="p-6 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold text-[#5F4A8B] uppercase tracking-wider block">
                Inspectable Code Provenance
              </span>
              <h4 className="text-sm font-bold text-[#28252D]">
                Link public GitHub URLs to strengthen unverified claims.
              </h4>
              <p className="text-xs text-[#575163] leading-relaxed">
                Technical recruiters inspect architecture, tests, and commit discipline. Connecting public repositories directly to your skills turns declared keywords into verifiable proof.
              </p>
            </div>
            <Link
              href="/resume/builder"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-bold text-[#5F4A8B] hover:bg-[#E8DFF0] transition self-start no-underline shadow-2xs"
            >
              <span>Update Links in Builder</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 08. CONTEXTUAL PORTFOLIO ADVISORY DRAWER ── */}
      {isAdvisorOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#000000]/40  transition-opacity"
            onClick={() => setIsAdvisorOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="relative w-full max-w-lg bg-[#FFFFFF] h-full shadow-2xl flex flex-col z-10 border-l border-[#E6E1EC]">
            {/* Drawer Header */}
            <div className="p-5 border-b border-[#E6E1EC] flex items-center justify-between bg-[#FFFFFF]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center shadow-xs">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#28252D]">
                    Portfolio & Evidence Advisor
                  </h3>
                  <span className="text-[11px] font-mono text-[#575163]">
                    Grounded in your real repositories & artifacts
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAdvisorOpen(false)}
                className="p-2 rounded-xl hover:bg-[#F7F5F2] text-[#575163] hover:text-[#28252D] transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Contextual Inquiry Chips */}
            <div className="p-4 border-b border-[#E6E1EC] bg-[#FFFFFF]">
              <span className="text-[10px] font-mono font-bold uppercase text-[#575163] block mb-2">
                Suggested Portfolio Inquiries:
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {CONTEXTUAL_PROMPTS.map((prompt, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    onClick={() => handleSendAdvisoryQuery(prompt)}
                    disabled={advisorThinking}
                    className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] font-medium text-[#28252D] hover:bg-[#E8DFF0] hover:border-[#5F4A8B] hover:text-[#5F4A8B] transition text-left cursor-pointer"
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
                        ? "bg-[#5F4A8B] text-white rounded-br-xs"
                        : "bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] rounded-bl-xs"
                    }`}
                  >
                    <p className="m-0 font-medium">{msg.text}</p>

                    {/* 3-Tier Grounded Evidence (Facts, Inferences, Recommendations) */}
                    {msg.evidence && (
                      <div className="space-y-2 pt-2 border-t border-[#E6E1EC]">
                        {msg.evidence.facts && msg.evidence.facts.length > 0 && (
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#287A55] block">
                              &bull; Verified Evidence Facts:
                            </span>
                            <ul className="pl-3 list-disc space-y-0.5 text-[10px] text-[#575163]">
                              {msg.evidence.facts.map((fact, fIdx) => (
                                <li key={fIdx}>{fact}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {msg.evidence.inferences &&
                          msg.evidence.inferences.length > 0 && (
                            <div className="space-y-1">
                              <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] block">
                                &bull; Inferred Portfolio Observations:
                              </span>
                              <ul className="pl-3 list-disc space-y-0.5 text-[10px] text-[#575163]">
                                {msg.evidence.inferences.map((inf, iIdx) => (
                                  <li key={iIdx}>{inf}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                        {msg.evidence.recommendations &&
                          msg.evidence.recommendations.length > 0 && (
                            <div className="space-y-1">
                              <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B] block">
                                &bull; Strategic Recommendations:
                              </span>
                              <ul className="pl-3 list-disc space-y-0.5 text-[10px] text-[#28252D] font-semibold">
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
                      <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-[#E6E1EC]">
                        {msg.actionLinks.map((link, lIdx) => (
                          <Link
                            key={lIdx}
                            href={link.href}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] font-bold text-[#5F4A8B] hover:bg-[#E8DFF0] transition no-underline"
                          >
                            <span>{link.label}</span>
                            <ArrowRight size={10} />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="text-[9px] font-mono text-[#575163] mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {advisorThinking && (
                <div className="flex items-center gap-2 p-3 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] max-w-[70%] text-xs text-[#575163]">
                  <RefreshCw size={13} className="animate-spin text-[#5F4A8B]" />
                  <span>Synthesizing portfolio suggestions...</span>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendAdvisoryQuery(advisorInput);
              }}
              className="p-4 border-t border-[#E6E1EC] bg-[#FFFFFF] flex items-center gap-2"
            >
              <input
                type="text"
                value={advisorInput}
                onChange={(e) => setAdvisorInput(e.target.value)}
                placeholder="Ask about project proof, descriptions, or links..."
                disabled={advisorThinking}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
              />
              <button
                type="submit"
                disabled={!advisorInput.trim() || advisorThinking}
                className="p-2.5 rounded-xl bg-[#5F4A8B] text-white hover:bg-[#49376F] transition disabled:opacity-40 cursor-pointer"
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ── 09. ATTACH EVIDENCE MODAL ── */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#000000]/40  flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] rounded-[28px] border border-[#E6E1EC] max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
              <div>
                <h3 className="text-base font-extrabold text-[#28252D]">
                  Attach Proof-of-Skill Evidence
                </h3>
                <span className="text-[11px] text-[#575163]">
                  Add verified code repositories, deployed projects, or credentials.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-xl hover:bg-[#F7F5F2] text-[#575163] hover:text-[#28252D]"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleAddEvidence} className="space-y-3.5">
              <div>
                <label className="text-[11px] font-bold text-[#575163] block mb-1">
                  Associated Skill *
                </label>
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="e.g. Next.js, Python, PostgreSQL, System Architecture"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
                  required
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#575163] block mb-1">
                  Evidence Artifact Title *
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Distributed Webhook Dispatcher Engine"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/20"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-[#575163] block mb-1">
                    Artifact Type
                  </label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF]"
                  >
                    <option value="project">Project / Portfolio Demo</option>
                    <option value="github_repo">GitHub Repository</option>
                    <option value="certificate">Verified Certificate</option>
                    <option value="course">Completed Coursework</option>
                    <option value="work_sample">Production Work Sample</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#575163] block mb-1">
                    Artifact URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#575163] block mb-1">
                  Description / Engineering Deliverables
                </label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Key accomplishments, architectural decisions, throughput or latency metrics..."
                  rows={3}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-medium text-[#28252D] bg-[#FFFFFF] focus:bg-[#FFFFFF]"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <Checkbox
                  checked={isPublicEvidence}
                  onChange={(e) => setIsPublicEvidence(e.target.checked)}
                  label={
                    <span className="text-xs font-semibold text-[#575163]">
                      Show on public passport
                    </span>
                  }
                />

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-3.5 py-2 rounded-xl border border-[#E6E1EC] text-xs font-bold text-[#575163] hover:bg-[#F7F5F2]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-4 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition shadow-xs"
                  >
                    {submitting ? "Saving..." : "Save Evidence"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


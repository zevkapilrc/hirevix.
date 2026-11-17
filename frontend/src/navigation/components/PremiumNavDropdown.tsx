"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import {
  FilePlus2,
  ScanText,
  Layers,
  UserCheck,
  ArrowRight,
  FilePenLine,
  Briefcase,
  Compass,
  Target,
  GraduationCap,
  Sparkles,
  Bookmark,
  MessageSquare,
  Mic,
  HelpCircle,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  BrainCircuit,
  AlignLeft,
  Palette,
  Crown,
  TrendingUp,
  Dna,
  Map,
  BookOpen,
  Library,
  Kanban,
  Search,
  Sliders,
  DollarSign,
  Building2,
  Globe,
} from "lucide-react";
import { NavDropdownSection } from "../types";

export interface PremiumNavDropdownProps {
  section: NavDropdownSection;
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

/* ─────────────────────────────────────────────────────────────
   SHARED ITEM COMPONENT
   Strict spacing: Title → description (4-6px), 18-20px Lucide icons,
   Cobalt accent hover, subtle micro-translation.
   ───────────────────────────────────────────────────────────── */
interface DropdownItemProps {
  href: string;
  title: string;
  description?: string;
  icon?: React.ElementType;
  badge?: string;
  thumbnail?: string;
  onClick?: () => void;
  compact?: boolean;
}

export function DropdownItem({
  href,
  title,
  description,
  icon: Icon,
  badge,
  thumbnail,
  onClick,
  compact = false,
}: DropdownItemProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      role="menuitem"
      className={`group relative flex items-start gap-3 rounded-xl transition-all duration-150 no-underline select-none outline-none focus-visible:ring-2 focus-visible:ring-navy-400/40 hover:bg-navy-50 dark:hover:bg-navy-950/40 ${
        compact ? "p-2" : "py-2 px-2.5"
      }`}
    >
      {/* ── Template Thumbnail Chip (or Icon) ── */}
      {thumbnail ? (
        <div className="shrink-0 w-8 h-11 rounded-lg border border-[var(--hairline)] bg-[var(--surface-2)] overflow-hidden shadow-soft group-hover:border-navy-300 transition-all mt-0.5 relative">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover object-top opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200"
            loading="lazy"
          />
          {Icon && (
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-navy-900 text-white flex items-center justify-center shadow-xs">
              <Icon size={8} strokeWidth={1.5} />
            </div>
          )}
        </div>
      ) : Icon ? (
        <div
          className={`shrink-0 rounded-xl bg-navy-50 dark:bg-navy-950/40 border border-navy-100 dark:border-navy-900/40 flex items-center justify-center transition-all duration-150 text-navy-900 dark:text-navy-300 ${
            compact ? "w-8 h-8 min-w-[32px] mt-0.5" : "w-[34px] h-[34px] min-w-[34px] mt-0.5"
          }`}
          aria-hidden="true"
        >
          <Icon
            size={compact ? 16 : 18}
            strokeWidth={1.5}
            className="transition-colors duration-150"
          />
        </div>
      ) : null}

      {/* ── Text Content ── */}
      <div className="flex-1 min-w-0 pr-1">
        <div className="flex items-center gap-1.5">
          <span className="text-[13.5px] font-semibold text-[var(--text)] tracking-[-0.01em] transition-colors duration-150 group-hover:text-navy-900 dark:group-hover:text-navy-400 truncate">
            {title}
          </span>
          {badge && (
            <span className="text-[9.5px] font-mono font-medium px-2 py-0.5 rounded-full bg-navy-50 text-navy-800 border border-navy-100 dark:bg-navy-950/40 dark:text-navy-300 dark:border-navy-900/30 tracking-tight leading-none shrink-0">
              {badge}
            </span>
          )}
        </div>

        {description && (
          <p className="text-[11.5px] text-[var(--text-2)] leading-[1.38] mt-[3px] line-clamp-1 font-normal transition-colors duration-150 group-hover:text-[var(--text)]">
            {description}
          </p>
        )}
      </div>

      {/* ── Subtle Micro Chevron ── */}
      <div className="self-center shrink-0 text-[var(--text-3)] group-hover:text-navy-900 dark:group-hover:text-navy-400 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-150">
        <ChevronRight size={13} strokeWidth={1.5} />
      </div>
    </Link>
  );
}

/* ─────────────────────────────────────────────────────────────
   SHARED SECTION LABEL
   ───────────────────────────────────────────────────────────── */
export function DropdownSectionLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`text-[11px] font-mono font-medium tracking-[0.08em] text-[var(--text-3)] uppercase select-none pb-2 mb-1 border-b border-[var(--hairline)] ${className}`}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   1. RESUME AI DROPDOWN CONTENT
   ───────────────────────────────────────────────────────────── */
function ResumeAIDropdownContent({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex h-full gap-6">
      {/* ── LEFT COLUMN (420px) ── */}
      <div className="w-[410px] shrink-0 flex flex-col justify-between py-0.5">
        <div>
          <DropdownSectionLabel>Resume AI</DropdownSectionLabel>
          <div className="space-y-1 mt-2">
            <DropdownItem
              href="/resume/builder"
              title="Resume Studio (Forge)"
              description="Build a high-impact, verified single-column resume."
              icon={FilePlus2}
              badge="Builder"
              onClick={onClose}
            />
            <DropdownItem
              href="/resume-ai"
              title="ATS Diagnostic & Scanner"
              description="28-point deterministic audit against Workday & Taleo."
              icon={ScanText}
              badge="ATS 99%"
              onClick={onClose}
            />
            <DropdownItem
              href="/resume/create"
              title="Guided Resume Flow"
              description="Role-tailored experience with live content suggestions."
              icon={Layers}
              onClick={onClose}
            />
            <DropdownItem
              href="/profile"
              title="Master Career Profile"
              description="Central repository of verified career DNA and metrics."
              icon={UserCheck}
              onClick={onClose}
            />
          </div>
        </div>

        {/* Subtle bottom meta */}
        <div className="pt-2 border-t border-[#E7E3F5] flex items-center justify-between text-[11.5px] text-[#6B6585]">
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-[#17143F]" />
            Enterprise ATS verified (Workday, Taleo, Greenhouse)
          </span>
          <Link
            href="/resume-ai"
            onClick={onClose}
            className="font-semibold text-[#17143F] hover:underline"
          >
            Overview →
          </Link>
        </div>
      </div>

      {/* ── SUBTLE VERTICAL DIVIDER ── */}
      <div className="w-[1px] bg-[#E7E3F5] self-stretch" />

      {/* ── RIGHT COLUMN: INTEGRATED FEATURE PANEL ── */}
      <div className="flex-1 h-full">
        <div className="h-full rounded-[10px] bg-[#EEE9E0] border border-[#E7E3F5] p-5 flex flex-col justify-between transition-colors">
          {/* Top Section */}
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFFCF7] border border-[#E7E3F5] text-[10.5px] font-bold text-[#17143F] tracking-[0.06em] uppercase shadow-2xs">
              <Sparkles size={11} strokeWidth={2.2} className="text-[#E7E3F5]" />
              AI Resume Intelligence
            </div>

            <div className="space-y-1.5">
              <h3 className="text-[17px] font-bold text-[#1B1535] tracking-[-0.02em] leading-snug">
                Build a resume that gets interviews.
              </h3>
              <p className="text-[12px] text-[#6B6585] leading-relaxed">
                Engineered for tech, product, and executive roles with verified 99%+ ATS parser compliance across Workday, Taleo, and Greenhouse.
              </p>
            </div>
          </div>

          {/* Middle Metric Badge Strip */}
          <div className="p-3 rounded-[8px] bg-[#FFFCF7] border border-[#E7E3F5] space-y-1.5 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11.5px] font-semibold text-[#1B1535] flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-[#16A34A]" />
                ATS Parser Benchmark
              </span>
              <span className="text-[11px] font-bold text-[#16A34A] bg-[#FAF8FF] px-1.5 py-0.5 rounded">
                99% Pass Rate
              </span>
            </div>
            <p className="text-[11px] text-[#6B6585] leading-tight">
              Single-column hierarchy, standard typography, and clean metadata syntax.
            </p>
          </div>

          {/* Bottom Action */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-[11.5px] text-[#6B6585]">
              Ready in under 5 minutes
            </span>
            <Link
              href="/resume/builder"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] bg-[#6941F5] hover:bg-[#1B1535] text-white text-[12.5px] font-semibold tracking-tight transition-all duration-150 shadow-2xs no-underline group/btn"
            >
              <span>Create Resume</span>
              <ArrowRight
                size={13}
                className="transition-transform duration-150 group-hover/btn:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   2. TEMPLATES DROPDOWN CONTENT
   ───────────────────────────────────────────────────────────── */
function TemplatesDropdownContent({ onClose }: { onClose: () => void }) {
  const resumeTemplates = [
    {
      id: "tpl-pro",
      name: "Professional",
      desc: "Classic single-column corporate layout",
      href: "/templates?style=professional",
      icon: Briefcase,
      thumbnail: "/templates/previews/corporate-ats.svg",
    },
    {
      id: "tpl-modern",
      name: "Modern",
      desc: "Tech and engineering hierarchy",
      href: "/templates?style=modern",
      icon: Sparkles,
      thumbnail: "/templates/previews/modern-pro.svg",
    },
    {
      id: "tpl-minimal",
      name: "Minimal",
      desc: "Clean typography and whitespace",
      href: "/templates?style=minimal",
      icon: AlignLeft,
      thumbnail: "/templates/previews/minimal-ats.svg",
    },
    {
      id: "tpl-creative",
      name: "Creative",
      desc: "Accents for design and product",
      href: "/templates?style=creative",
      icon: Palette,
      thumbnail: "/templates/previews/creative-portfolio.svg",
    },
    {
      id: "tpl-exec",
      name: "Executive",
      desc: "Prestigious format for leadership",
      href: "/templates?style=executive",
      icon: Crown,
      thumbnail: "/templates/previews/executive-gold.svg",
    },
    {
      id: "tpl-ats",
      name: "ATS Friendly",
      desc: "100% parser-safe standard",
      href: "/templates?style=ats-friendly",
      icon: CheckCircle2,
      thumbnail: "/templates/previews/classic-ats.svg",
    },
  ];

  return (
    <div className="flex h-full gap-6">
      {/* ── LEFT COLUMN: RESUME TEMPLATES (440px) ── */}
      <div className="w-[430px] shrink-0 flex flex-col justify-between py-0.5">
        <div>
          <DropdownSectionLabel>Resume Templates</DropdownSectionLabel>

          {/* 6 Templates in clean 2-column balanced grid */}
          <div className="grid grid-cols-2 gap-2 mt-2">
            {resumeTemplates.map((tpl) => (
              <DropdownItem
                key={tpl.id}
                href={tpl.href}
                title={tpl.name}
                description={tpl.desc}
                icon={tpl.icon}
                thumbnail={tpl.thumbnail}
                onClick={onClose}
                compact
              />
            ))}
          </div>
        </div>

        {/* Bottom subtle link */}
        <div className="pt-2 border-t border-[#E7E3F5] flex items-center justify-between text-[11.5px] text-[#6B6585]">
          <span>Single & double-column layouts available</span>
          <Link
            href="/templates"
            onClick={onClose}
            className="font-semibold text-[#17143F] hover:underline"
          >
            All 30+ Templates →
          </Link>
        </div>
      </div>

      {/* ── SUBTLE VERTICAL DIVIDER ── */}
      <div className="w-[1px] bg-[#E7E3F5] self-stretch" />

      {/* ── RIGHT COLUMN: ADDITIONAL FORMATS (FLEX-1) ── */}
      <div className="flex-1 h-full flex flex-col justify-between py-0.5">
        <div>
          <DropdownSectionLabel>Additional Documents</DropdownSectionLabel>
          <div className="space-y-1.5 mt-2">
            <DropdownItem
              href="/cover-letter"
              title="Cover Letter AI"
              description="Matching letter formats tailored to your target role."
              icon={FilePenLine}
              badge="Matched"
              onClick={onClose}
            />
            <DropdownItem
              href="/application-tracker"
              title="Job Applications"
              description="Application status tracker and submission packages."
              icon={Briefcase}
              badge="Toolkit"
              onClick={onClose}
            />
            <DropdownItem
              href="/profile"
              title="Professional Branding"
              description="LinkedIn headlines, bios, and elevator pitch assets."
              icon={UserCheck}
              badge="Brand Kit"
              onClick={onClose}
            />
          </div>
        </div>

        {/* Bottom integrated note card */}
        <div className="p-3 rounded-[8px] bg-[#EEE9E0] border border-[#E7E3F5] flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="text-[12px] font-semibold text-[#1B1535]">
              Recruiter-Approved Formats
            </div>
            <p className="text-[11px] text-[#6B6585]">
              Formats tested across Fortune 500 ATS platforms.
            </p>
          </div>
          <Link
            href="/templates"
            onClick={onClose}
            className="text-[11.5px] font-bold text-[#17143F] hover:underline shrink-0 ml-2"
          >
            Browse Suite →
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   3. TOOLS DROPDOWN CONTENT
   ───────────────────────────────────────────────────────────── */
/* ─────────────────────────────────────────────────────────────
   3. JOBS DROPDOWN CONTENT
   ───────────────────────────────────────────────────────────── */
function JobsDropdownContent({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex h-full flex-col justify-between py-0.5">
      <div className="grid grid-cols-2 gap-8 h-full">
        {/* COLUMN 1: DISCOVER & MATCH */}
        <div className="flex flex-col border-r border-[#E7E3F5] pr-6">
          <DropdownSectionLabel>Discover &amp; Match</DropdownSectionLabel>
          <div className="space-y-1 mt-2 flex-1">
            <DropdownItem
              href="/jobs"
              title="Recommended Roles"
              description="High-match openings scored directly against your profile."
              icon={Briefcase}
              badge="85%+ Match"
              onClick={onClose}
            />
            <DropdownItem
              href="/job-match"
              title="Job Match Center"
              description="Live compatibility and skill scoring matrix."
              icon={Sparkles}
              badge="Smart"
              onClick={onClose}
            />
            <DropdownItem
              href="/jobs"
              title="Search &amp; Filters"
              description="Filter requisitions by salary, stack, and location."
              icon={Search}
              onClick={onClose}
            />
            <DropdownItem
              href="/job-tailoring"
              title="Job Tailoring Studio"
              description="Multi-strategy ATS keyword optimization."
              icon={Sliders}
              onClick={onClose}
            />
          </div>
        </div>

        {/* COLUMN 2: PIPELINE & TELEMETRY */}
        <div className="flex flex-col">
          <DropdownSectionLabel>Pipeline &amp; Tracking</DropdownSectionLabel>
          <div className="space-y-1 mt-2 flex-1">
            <DropdownItem
              href="/application-tracker"
              title="Application Tracker"
              description="Multi-stage Kanban interview pipeline."
              icon={Kanban}
              badge="Kanban"
              onClick={onClose}
            />
            <DropdownItem
              href="/saved-jobs"
              title="Saved Pipeline"
              description="Bookmarked roles and application deadlines."
              icon={Bookmark}
              onClick={onClose}
            />
            <DropdownItem
              href="/salary"
              title="Salary Intelligence"
              description="Market compensation bands & predictor."
              icon={DollarSign}
              onClick={onClose}
            />
            <DropdownItem
              href="/job-center"
              title="Job Center Hub"
              description="Central command for all requisitions and tracking."
              icon={Building2}
              onClick={onClose}
            />
          </div>
        </div>
      </div>

      {/* ── SHARED FOOTER STRIP ── */}
      <div className="pt-2 border-t border-[#E7E3F5] flex items-center justify-between text-[11.5px] text-[#6B6585] mt-2">
        <span>Verified live job pipeline calibrated to your career credentials</span>
        <Link
          href="/jobs"
          onClick={onClose}
          className="font-semibold text-[#17143F] hover:underline"
        >
          Explore All Jobs →
        </Link>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   4. INTERVIEW DROPDOWN CONTENT
   ───────────────────────────────────────────────────────────── */
function InterviewDropdownContent({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex h-full flex-col justify-between py-0.5">
      <div className="grid grid-cols-2 gap-8 h-full">
        {/* COLUMN 1: SIMULATION & PRACTICE */}
        <div className="flex flex-col border-r border-[#E7E3F5] pr-6">
          <DropdownSectionLabel>Simulation &amp; Practice</DropdownSectionLabel>
          <div className="space-y-1 mt-2 flex-1">
            <DropdownItem
              href="/interview"
              title="AI Mock Interview Arena"
              description="Real-time AI voice simulator with conversational scoring."
              icon={Mic}
              badge="Live Voice"
              onClick={onClose}
            />
            <DropdownItem
              href="/interview/questions"
              title="Question Bank"
              description="Tier-1 company interview questions with benchmark answers."
              icon={HelpCircle}
              onClick={onClose}
            />
            <DropdownItem
              href="/interview/technical"
              title="Technical &amp; System Design"
              description="Defend architecture choices, scalability, and code."
              icon={Target}
              onClick={onClose}
            />
            <DropdownItem
              href="/interview/behavioral"
              title="Behavioral &amp; STAR"
              description="Formulate structured STAR stories for leadership rounds."
              icon={MessageSquare}
              onClick={onClose}
            />
          </div>
        </div>

        {/* COLUMN 2: DEFENSE & ANALYTICS */}
        <div className="flex flex-col">
          <DropdownSectionLabel>Defense &amp; Analytics</DropdownSectionLabel>
          <div className="space-y-1 mt-2 flex-1">
            <DropdownItem
              href="/interview/resume"
              title="Project Defense"
              description="Stress-test claims and achievements on your resume."
              icon={ShieldCheck}
              badge="Defense"
              onClick={onClose}
            />
            <DropdownItem
              href="/interview/analytics"
              title="Session Analytics"
              description="Speech velocity, filler words, and scoring rubrics."
              icon={TrendingUp}
              onClick={onClose}
            />
            <DropdownItem
              href="/interview/history"
              title="Session History"
              description="Review past recordings and evaluation reports."
              icon={Layers}
              onClick={onClose}
            />
            <DropdownItem
              href="/interview/coach"
              title="AI Coach Drawer"
              description="On-demand interview coaching and personalized tips."
              icon={Sparkles}
              onClick={onClose}
            />
          </div>
        </div>
      </div>

      {/* ── SHARED FOOTER STRIP ── */}
      <div className="pt-2 border-t border-[#E7E3F5] flex items-center justify-between text-[11.5px] text-[#6B6585] mt-2">
        <span>Simulate real hiring loops with voice, code, and behavioral AI</span>
        <Link
          href="/interview"
          onClick={onClose}
          className="font-semibold text-[#17143F] hover:underline"
        >
          Launch Interview Arena →
        </Link>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   5. CAREER & SKILLS DROPDOWN CONTENT
   ───────────────────────────────────────────────────────────── */
function CareerDropdownContent({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex h-full flex-col justify-between py-0.5">
      <div className="grid grid-cols-2 gap-8 h-full">
        {/* COLUMN 1: TRAJECTORY & MILESTONES */}
        <div className="flex flex-col border-r border-[#E7E3F5] pr-6">
          <DropdownSectionLabel>Trajectory &amp; Direction</DropdownSectionLabel>
          <div className="space-y-1 mt-2 flex-1">
            <DropdownItem
              href="/career-path"
              title="Career Roadmap"
              description="Calibrate milestones and promotion criteria."
              icon={Compass}
              badge="Active"
              onClick={onClose}
            />
            <DropdownItem
              href="/career-dna"
              title="Career Goals &amp; DNA"
              description="Define target roles, compensation & timelines."
              icon={Dna}
              onClick={onClose}
            />
            <DropdownItem
              href="/career-radar"
              title="Career Readiness Radar"
              description="Holistic evaluation across technical & leadership domains."
              icon={GraduationCap}
              onClick={onClose}
            />
            <DropdownItem
              href="/career-insights"
              title="Role Explorer"
              description="Explore industry benchmarks and demand trends."
              icon={Map}
              onClick={onClose}
            />
          </div>
        </div>

        {/* COLUMN 2: SKILLS & LEARNING */}
        <div className="flex flex-col">
          <DropdownSectionLabel>Skills &amp; Learning Hub</DropdownSectionLabel>
          <div className="space-y-1 mt-2 flex-1">
            <DropdownItem
              href="/skill-gap"
              title="Skill Gap Analysis"
              description="Benchmark missing competencies against target roles."
              icon={Target}
              badge="Diagnostic"
              onClick={onClose}
            />
            <DropdownItem
              href="/skill-dna"
              title="Skill DNA Matrix"
              description="Verified competencies and proof-of-work graph."
              icon={Sparkles}
              onClick={onClose}
            />
            <DropdownItem
              href="/learning-hub"
              title="Learning Ecosystem"
              description="Curated courses and credential roadmaps."
              icon={BookOpen}
              onClick={onClose}
            />
            <DropdownItem
              href="/learning-roadmap"
              title="Competency Roadmap"
              description="Gamified milestone checklist and assessments."
              icon={Library}
              onClick={onClose}
            />
          </div>
        </div>
      </div>

      {/* ── SHARED FOOTER STRIP ── */}
      <div className="pt-2 border-t border-[#E7E3F5] flex items-center justify-between text-[11.5px] text-[#6B6585] mt-2">
        <span>Calibrate your trajectory, bridge skill gaps, and track milestones</span>
        <Link
          href="/career-path"
          onClick={onClose}
          className="font-semibold text-[#17143F] hover:underline"
        >
          Explore Career Path →
        </Link>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   6. STUDIO & TOOLS DROPDOWN CONTENT
   ───────────────────────────────────────────────────────────── */
function ToolsDropdownContent({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex h-full flex-col justify-between py-0.5">
      {/* ── 3 EQUAL VISUAL WEIGHT COLUMNS ── */}
      <div className="grid grid-cols-3 gap-6 h-full">
        {/* COLUMN 1: CAREER INTELLIGENCE */}
        <div className="flex flex-col border-r border-[#E7E3F5] pr-5">
          <DropdownSectionLabel>Career Intelligence</DropdownSectionLabel>
          <div className="space-y-1 mt-2 flex-1">
            <DropdownItem
              href="/career-intelligence/twin"
              title="Career Twin"
              description="Understand your career readiness against target roles."
              icon={BrainCircuit}
              badge="Twin"
              onClick={onClose}
            />
            <DropdownItem
              href="/career-intelligence/passport"
              title="Skill Passport"
              description="Prove what you can do with verified evidence."
              icon={ShieldCheck}
              badge="Verified"
              onClick={onClose}
            />
            <DropdownItem
              href="/career-intelligence/missions"
              title="Career Missions"
              description="Turn career goals into personalized action tasks."
              icon={Target}
              badge="Adaptive"
              onClick={onClose}
            />
          </div>
        </div>

        {/* COLUMN 2: RESUME & DOCUMENTS */}
        <div className="flex flex-col border-r border-[#E7E3F5] pr-5">
          <DropdownSectionLabel>Resume &amp; Documents</DropdownSectionLabel>
          <div className="space-y-1 mt-2 flex-1">
            <DropdownItem
              href="/resume/analyze"
              title="Resume Analyzer"
              description="Deterministic 28-point ATS diagnostic."
              icon={ScanText}
              badge="ATS"
              onClick={onClose}
            />
            <DropdownItem
              href="/resume/builder"
              title="Resume Builder"
              description="Recruiter-approved single-column ATS builder."
              icon={FilePenLine}
              onClick={onClose}
            />
            <DropdownItem
              href="/job-tailoring"
              title="Resume Tailoring to JD"
              description="Calibrate resume to match exact job requirements."
              icon={Sliders}
              badge="Smart"
              onClick={onClose}
            />
            <DropdownItem
              href="/templates?type=cover-letter"
              title="Cover Letter Generator"
              description="Evidence-grounded role-tailored letters."
              icon={FilePlus2}
              onClick={onClose}
            />
          </div>
        </div>

        {/* COLUMN 3: EXPLORE & PREP */}
        <div className="flex flex-col">
          <DropdownSectionLabel>Explore &amp; Prep</DropdownSectionLabel>
          <div className="space-y-1 mt-2 flex-1">
            <DropdownItem
              href="/career-path"
              title="Career Path"
              description="Calibrate trajectory across 1,200+ industry tracks."
              icon={Compass}
              onClick={onClose}
            />
            <DropdownItem
              href="/jobs"
              title="Semantic Job Matcher"
              description="Vector similarity matching against active openings."
              icon={Briefcase}
              onClick={onClose}
            />
            <DropdownItem
              href="/interview"
              title="Interview Arena"
              description="Adaptive technical drills and interview rubrics."
              icon={MessageSquare}
              onClick={onClose}
            />
            <DropdownItem
              href="/application-tracker"
              title="Application Tracker"
              description="Multi-stage interview Kanban pipeline."
              icon={Kanban}
              onClick={onClose}
            />
          </div>
        </div>
      </div>

      {/* ── SHARED FOOTER STRIP ── */}
      <div className="pt-2 border-t border-[#E7E3F5] flex items-center justify-between text-[11.5px] text-[#6B6585] mt-2">
        <span>Complete suite of evidence-backed career intelligence and acceleration tools</span>
        <Link
          href="/tools"
          onClick={onClose}
          className="font-semibold text-[#17143F] hover:underline"
        >
          View All Tools →
        </Link>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   MASTER PREMIUM DROPDOWN WRAPPER
   - Width: 760px, Height: 390px (Desktop)
   - Border radius: 14px
   - Border: 1px solid #E7E3F5
   - Surface: Warm Ivory / Surface Primary (#FFFCF7)
   ───────────────────────────────────────────────────────────── */
export function PremiumNavDropdown({
  section,
  isOpen,
  onClose,
  className = "",
}: PremiumNavDropdownProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const isResume = section.categoryKey === "resume" || section.id === "resume-dropdown" || section.id === "resume";
  const isTemplates = section.categoryKey === "templates" || section.id === "templates-dropdown" || section.id === "templates";
  const isJobs = section.categoryKey === "jobs" || section.id === "jobs-dropdown" || section.id === "jobs";
  const isInterview = section.categoryKey === "interview" || section.id === "interview-dropdown" || section.id === "interview";
  const isCareer = section.categoryKey === "career" || section.categoryKey === "learning" || section.id === "career-dropdown" || section.id === "career";
  const isTools = section.categoryKey === "tools" || section.id === "tools-dropdown" || section.id === "tools";

  return (
    <div
      ref={panelRef}
      role="menu"
      aria-label={`${section.label} menu`}
      aria-hidden={!isOpen}
      className={`absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50 transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isOpen
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible"
          : "opacity-0 -translate-y-1.5 scale-[0.985] pointer-events-none invisible"
      } ${className}`}
      style={{
        width: "760px",
        maxWidth: "calc(100vw - 2rem)",
      }}
    >
      {/* ── Fixed dimensions outer container: 760px × 390px, 24px radius ── */}
      <div
        style={{
          height: "390px",
        }}
        className="bg-[var(--surface)] rounded-[24px] border border-[var(--hairline)] shadow-modal p-5 overflow-hidden transition-all duration-200 select-none text-[var(--text)]"
      >
        {isResume && <ResumeAIDropdownContent onClose={onClose} />}
        {isTemplates && <TemplatesDropdownContent onClose={onClose} />}
        {isJobs && <JobsDropdownContent onClose={onClose} />}
        {isInterview && <InterviewDropdownContent onClose={onClose} />}
        {isCareer && <CareerDropdownContent onClose={onClose} />}
        {isTools && <ToolsDropdownContent onClose={onClose} />}

        {/* Fallback for any other section */}
        {!isResume && !isTemplates && !isJobs && !isInterview && !isCareer && !isTools && (
          <ToolsDropdownContent onClose={onClose} />
        )}
      </div>
    </div>
  );
}

export default PremiumNavDropdown;

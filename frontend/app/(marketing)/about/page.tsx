"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  FileText,
  Compass,
  MessageSquare,
  Briefcase,
  GraduationCap,
  LayoutTemplate,
  Mail,
  ShieldCheck,
  Lock,
  X,
  Send,
  CheckCircle2,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { ScrollReveal } from "@/src/components/ui/ScrollReveal";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";

const ECOSYSTEM_MODULES = [
  {
    id: "resume",
    title: "Resume",
    description:
      "Build and manage professional resumes using structured editing, A4 layouts, and repeatable 28-point ATS checks.",
    href: "/resume",
    cta: "Open Resume",
    icon: FileText,
  },
  {
    id: "career",
    title: "Career",
    description:
      "Explore career roles across industries, understand skill gaps, and follow structured career roadmaps.",
    href: "/career",
    cta: "Explore Career",
    icon: Compass,
  },
  {
    id: "interview",
    title: "Interview",
    description:
      "Prepare with role-specific question banks, coding practice, system design, preparation plans, and performance insights.",
    href: "/interview",
    cta: "Start Practice",
    icon: MessageSquare,
  },
  {
    id: "jobs",
    title: "Jobs",
    description:
      "Discover relevant job opportunities across India and remote roles, with transparent application destinations and tracking.",
    href: "/jobs",
    cta: "Browse Jobs",
    icon: Briefcase,
  },
  {
    id: "learning",
    title: "Learning",
    description:
      "Discover curated courses, learning paths, and verified free resources mapped to real job-relevant skills.",
    href: "/learning",
    cta: "Explore Learning",
    icon: GraduationCap,
  },
  {
    id: "templates",
    title: "Templates",
    description:
      "Create resumes, cover letters, personal branding documents, job descriptions, and professional career documents.",
    href: "/templates",
    cta: "Browse Templates",
    icon: LayoutTemplate,
  },
];

const JOURNEY_STEPS = [
  { num: "01", title: "Discover yourself", desc: "Capture your background, skills, and goals once in a central profile." },
  { num: "02", title: "Build your profile", desc: "Author clean, readable resumes and career documents without re-typing." },
  { num: "03", title: "Identify opportunities", desc: "Explore career paths and roles aligned with your strengths and direction." },
  { num: "04", title: "Develop skills", desc: "Close real skill gaps with structured learning paths and free resources." },
  { num: "05", title: "Prepare for interviews", desc: "Practice role-specific questions with structured frameworks and plans." },
  { num: "06", title: "Apply and grow", desc: "Discover active openings, apply directly, and track your progress." },
];

const PRINCIPLES = [
  { num: "01", title: "Clarity", desc: "Present useful information in a structured, understandable way without unnecessary jargon." },
  { num: "02", title: "Practicality", desc: "Focus on tools that help users take meaningful, concrete actions on their career." },
  { num: "03", title: "Accessibility", desc: "Make quality career preparation, templates, and learning resources easier to discover and use." },
  { num: "04", title: "Continuous improvement", desc: "Build experiences that support ongoing learning and long-term professional growth." },
  { num: "05", title: "Integrity", desc: "Present accurate information grounded in real data and avoid misleading or fabricated claims." },
  { num: "06", title: "User-first design", desc: "Prioritize readability, privacy, speed, and meaningful user control over every document." },
];

const AUDIENCES = [
  { title: "Students", desc: "Build a strong first resume and explore real career paths early." },
  { title: "Fresh graduates", desc: "Structure academic projects, skills, and applications for entry-level roles." },
  { title: "Internship seekers", desc: "Tailor concise resumes and prepare for foundational interview rounds." },
  { title: "Early-career professionals", desc: "Identify skill gaps and plan deliberate growth into your next role." },
  { title: "Experienced professionals", desc: "Maintain executive-ready documents and benchmark readiness across domains." },
  { title: "Career switchers", desc: "Map transferable strengths and follow practical roadmaps into a new field." },
  { title: "Job seekers", desc: "Keep resume checks, applications, and interview prep connected in one place." },
  { title: "Personal brand builders", desc: "Create consistent cover letters, profile sheets, and portfolio documents." },
];

const ABOUT_FAQS = [
  {
    q: "What is Hirevix.?",
    a: "Hirevix. is a connected career operating system that brings resume building, ATS analysis, career role exploration, skill gap analysis, learning resources, interview preparation, job discovery, and professional templates into one platform.",
  },
  {
    q: "Who can use Hirevix.?",
    a: "Students, fresh graduates, internship seekers, early-career professionals, experienced specialists, career switchers, and anyone organizing their job search or personal brand.",
  },
  {
    q: "What can I do with Hirevix.?",
    a: "You can create and analyze A4 resumes, explore 130+ career paths with roadmaps, practice from a 10,600+ interview question bank, browse curated courses, discover active jobs, and customize 1,350+ editable document templates.",
  },
  {
    q: "Does Hirevix. support different career roles?",
    a: "Yes. Hirevix. spans software, AI, data, cloud, cybersecurity, product, design, business, finance, marketing, sales, HR, operations, core engineering, healthcare, legal, education, and more.",
  },
  {
    q: "Can I build and analyze my resume?",
    a: "Yes. Resume Studio supports structured editing and export, while the Resume Analyzer runs 28 repeatable checks covering formatting, sections, clarity, and ATS compatibility.",
  },
  {
    q: "Does Hirevix. provide interview preparation?",
    a: "Yes. The Interview module includes a role-based Question Bank, coding and system design practice, structured preparation plans, and performance insights based on your actual sessions.",
  },
  {
    q: "Can I discover learning resources?",
    a: "Yes. The Learning Hub organizes courses, skill categories, learning paths, and verified free resources linked directly to their official providers.",
  },
  {
    q: "Does Hirevix. provide professional templates?",
    a: "Yes. Hirevix. offers editable templates across resumes, cover letters, personal branding, job descriptions, professional documents, student & academic, creative, and business categories.",
  },
  {
    q: "Does Hirevix. offer free features?",
    a: "Yes. Core resume checks, career exploration, question bank browsing, learning discovery, and a generous set of free templates are available without a paid plan. Optional Pro upgrades unlock additional premium templates and features.",
  },
  {
    q: "How can I contact Hirevix.?",
    a: "You can reach our support team through the Contact Us page, email hirevixai@gmail.com, or write directly to the founder at zevkapilrc@gmail.com.",
  },
];

export default function AboutPage() {
  const { user } = useFirebaseAuth();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [founderModalOpen, setFounderModalOpen] = useState(false);
  const [founderName, setFounderName] = useState("");
  const [founderFromEmail, setFounderFromEmail] = useState("");
  const [founderSubject, setFounderSubject] = useState("");
  const [founderMessage, setFounderMessage] = useState("");
  const [founderSending, setFounderSending] = useState(false);
  const [founderError, setFounderError] = useState("");
  const [founderSent, setFounderSent] = useState(false);

  const openFounderModal = () => {
    setFounderName((prev) => prev || user?.displayName || "");
    setFounderFromEmail((prev) => prev || user?.email || "");
    setFounderError("");
    setFounderSent(false);
    setFounderModalOpen(true);
  };

  const handleFounderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFounderError("");
    setFounderSending(true);
    try {
      const res = await fetch("/api/contact/founder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: founderName.trim(),
          senderEmail: founderFromEmail.trim(),
          subject: founderSubject.trim(),
          message: founderMessage.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFounderError(data?.error || "Failed to send message. Please try again.");
        return;
      }
      setFounderSent(true);
      setFounderSubject("");
      setFounderMessage("");
    } catch (err: any) {
      setFounderError(err?.message || "Network error. Please try again.");
    } finally {
      setFounderSending(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F2] text-[#28252D] font-sans">
      <MarketingNavbar />

      <main id="main-content" className="flex-1 w-full">
        {/* ── 01. HERO ── */}
        <section className="relative isolate overflow-hidden border-b border-[#E6E1EC] bg-[#F7F5F2]">
          <HomeHeroBackdrop mode="mesh" />
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-14 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEE8FA] border border-[#D4C6EE] text-[#5B34A3] type-tech-label text-[11px] uppercase tracking-[0.12em]">
                  <span>About Hirevix.</span>
                </div>

                <h1 className="type-hero text-3xl sm:text-5xl text-[#28252D] tracking-[-0.03em] leading-[1.08] m-0">
                  Your potential deserves{" "}
                  <span className="text-[#6D44B8]">a better platform.</span>
                </h1>

                <p className="type-body text-base sm:text-lg text-[#575163] leading-[1.65] m-0 max-w-2xl">
                  Hirevix. brings your career journey together — helping you build a stronger resume, discover opportunities, develop valuable skills and prepare for the future of work.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/templates"
                    className="type-button inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-sm font-semibold transition no-underline shadow-sm"
                  >
                    <span>Explore Hirevix.</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/signup"
                    className="type-button inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white hover:bg-[#EEE8FA] border border-[#E6E1EC] text-[#28252D] text-sm font-semibold transition no-underline"
                  >
                    <span>Get Started Free</span>
                  </Link>
                </div>
              </div>

              {/* Clean Colorful Product Ecosystem Composition */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl bg-white border border-[#D9CEE6] p-6 shadow-[0_18px_42px_-16px_rgba(109,68,184,0.22)] space-y-4 text-left">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#6D44B8] via-[#10B981] to-[#F5C542]"
                  />
                  <div className="type-tech-label text-[10.5px] uppercase tracking-wider text-[#6D44B8] pt-1">
                    Connected Career Architecture
                  </div>
                  <div className="space-y-2">
                    {[
                      { step: "Resume", bg: "bg-[#F5F1FC] border-[#DDD3EE]", num: "text-[#6D44B8]", dot: "bg-[#6D44B8]" },
                      { step: "Career", bg: "bg-[#ECFDF5] border-[#A7F3D0]", num: "text-[#047857]", dot: "bg-[#10B981]" },
                      { step: "Learning", bg: "bg-[#EFF6FF] border-[#BFDBFE]", num: "text-[#1D4ED8]", dot: "bg-[#3B82F6]" },
                      { step: "Interview", bg: "bg-[#FFFBEB] border-[#FDE68A]", num: "text-[#B45309]", dot: "bg-[#F59E0B]" },
                      { step: "Jobs", bg: "bg-[#F0FDFA] border-[#99F6E4]", num: "text-[#0F766E]", dot: "bg-[#14B8A6]" },
                    ].map((item, i) => (
                      <div
                        key={item.step}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border ${item.bg} transition-transform duration-150 hover:translate-x-1`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`font-mono text-[11px] font-bold ${item.num}`}>
                            0{i + 1}
                          </span>
                          <span className="text-sm font-semibold text-[#28252D]">
                            {item.step}
                          </span>
                        </div>
                        <span className={`w-2.5 h-2.5 rounded-full ${item.dot}`} />
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-[#575163] m-0 pt-2 border-t border-[#E6E1EC]">
                    Supported by editable Templates &amp; Personal Branding across every stage.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 02. OUR PURPOSE ── */}
        <section className="bg-white border-b border-[#E6E1EC] py-14 sm:py-20">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-2 text-left">
              <span className="type-tech-label text-[11px] uppercase tracking-[0.14em] text-[#6D44B8] block">
                Our Purpose
              </span>
              <ScrollReveal
                mode="scrub"
                splitBy="words"
                effect="fade"
                stagger={0.05}
                smoothing={0}
                baseOpacity={0.1}
                baseRotation={2}
                baseOffset={0}
                enableBlur={true}
                blurStrength={4}
                containerClassName="m-0"
                textClassName="type-page-heading text-2xl sm:text-4xl text-[#28252D] tracking-tight leading-[1.12]"
              >
                Careers should move forward with clarity, not confusion.
              </ScrollReveal>
            </div>
            <div className="lg:col-span-7 space-y-4 text-left type-body text-sm sm:text-base text-[#575163] leading-[1.7]">
              <p className="m-0">
                Building a successful career involves more than creating a resume or applying for jobs. It requires understanding your strengths, identifying skill gaps, learning continuously, preparing for opportunities and presenting yourself with confidence.
              </p>
              <p className="m-0 text-[#28252D]">
                Hirevix. brings these essential career activities into one connected platform, helping individuals make informed decisions and take meaningful steps toward their professional goals.
              </p>
            </div>
          </div>
        </section>

        {/* ── 03. WHAT IS HIREVIX.? ── */}
        <section className="bg-[#F7F5F2] border-b border-[#E6E1EC] py-14 sm:py-20">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-10">
            <div className="max-w-2xl space-y-2 text-left">
              <span className="type-tech-label text-[11px] uppercase tracking-[0.14em] text-[#6D44B8] block">
                What Is Hirevix.?
              </span>
              <ScrollReveal
                mode="scrub"
                splitBy="words"
                effect="fade"
                stagger={0.05}
                smoothing={0}
                baseOpacity={0.1}
                baseRotation={2}
                baseOffset={0}
                enableBlur={true}
                blurStrength={4}
                containerClassName="m-0"
                textClassName="type-page-heading text-2xl sm:text-3xl text-[#28252D] tracking-tight"
              >
                One connected platform for your career journey.
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ECOSYSTEM_MODULES.map((m) => {
                const Icon = m.icon;
                return (
                  <Link
                    key={m.id}
                    href={m.href}
                    className="group p-6 rounded-2xl bg-white border border-[#E6E1EC] hover:border-[#6D44B8]/50 hover:shadow-sm transition flex flex-col justify-between gap-5 no-underline text-left"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-[#EEE8FA] border border-[#D4C6EE] text-[#6D44B8] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="type-section-heading text-lg text-[#28252D] m-0">
                        {m.title}
                      </h3>
                      <p className="type-body text-sm text-[#575163] leading-relaxed m-0">
                        {m.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6D44B8] group-hover:translate-x-0.5 transition-transform">
                      {m.cta}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 04 & 05. MISSION & VISION ── */}
        <section className="bg-white border-b border-[#E6E1EC] py-14 sm:py-20">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#FAF9F7] border border-[#E6E1EC] p-8 space-y-3 text-left">
              <span className="type-tech-label text-[11px] uppercase tracking-[0.14em] text-[#6D44B8]">
                Our Mission
              </span>
              <h2 className="type-section-heading text-2xl text-[#28252D] m-0">
                Making career growth more accessible and actionable.
              </h2>
              <p className="type-body text-sm text-[#575163] leading-[1.7] m-0">
                Our mission is to make professional development more structured, accessible and practical by bringing career preparation, learning, personal branding and opportunity discovery together in one platform. We aim to help people understand where they are, identify what they need to improve and take their next career step with greater confidence.
              </p>
            </div>

            <div className="rounded-2xl bg-[#EEE8FA]/55 border border-[#D4C6EE] p-8 space-y-3 text-left">
              <span className="type-tech-label text-[11px] uppercase tracking-[0.14em] text-[#5B34A3]">
                Our Vision
              </span>
              <h2 className="type-section-heading text-2xl text-[#28252D] m-0">
                A more connected future for every career journey.
              </h2>
              <p className="type-body text-sm text-[#575163] leading-[1.7] m-0">
                We envision a future where people have better access to the tools, knowledge and guidance needed to navigate their professional lives — from their first resume to continuous career development.
              </p>
            </div>
          </div>
        </section>

        {/* ── 06. HOW HIREVIX. CONNECTS THE JOURNEY ── */}
        <section className="bg-[#F7F5F2] border-b border-[#E6E1EC] py-14 sm:py-20">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-10">
            <div className="max-w-2xl space-y-2 text-left">
              <span className="type-tech-label text-[11px] uppercase tracking-[0.14em] text-[#6D44B8] block">
                How It Connects
              </span>
              <h2 className="type-page-heading text-2xl sm:text-3xl text-[#28252D] tracking-tight m-0">
                Six connected stages from profile to growth
              </h2>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 m-0 p-0 list-none">
              {JOURNEY_STEPS.map((step) => (
                <li
                  key={step.num}
                  className="p-5 rounded-2xl bg-white border border-[#E6E1EC] space-y-2 text-left"
                >
                  <span className="font-mono text-xs text-[#6D44B8] font-semibold block">
                    {step.num}
                  </span>
                  <h3 className="text-sm font-semibold text-[#28252D] m-0">
                    {step.title}
                  </h3>
                  <p className="type-body text-xs text-[#575163] leading-relaxed m-0">
                    {step.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── 07. OUR PRODUCT PRINCIPLES ── */}
        <section className="bg-white border-b border-[#E6E1EC] py-14 sm:py-20">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-10">
            <div className="max-w-2xl space-y-2 text-left">
              <span className="type-tech-label text-[11px] uppercase tracking-[0.14em] text-[#6D44B8] block">
                Product Principles
              </span>
              <h2 className="type-page-heading text-2xl sm:text-3xl text-[#28252D] tracking-tight m-0">
                Built around what actually moves careers forward.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 border-t border-[#E6E1EC] pt-8">
              {PRINCIPLES.map((p) => (
                <div key={p.num} className="space-y-2 text-left">
                  <span className="type-tech-label text-[11px] text-[#6D44B8]">
                    {p.num}
                  </span>
                  <h3 className="type-section-heading text-lg text-[#28252D] m-0">
                    {p.title}
                  </h3>
                  <p className="type-body text-sm text-[#575163] leading-relaxed m-0">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 08. WHO HIREVIX. IS FOR ── */}
        <section className="bg-[#F7F5F2] border-b border-[#E6E1EC] py-14 sm:py-20">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-10">
            <div className="max-w-2xl space-y-2 text-left">
              <span className="type-tech-label text-[11px] uppercase tracking-[0.14em] text-[#6D44B8] block">
                Who It&apos;s For
              </span>
              <h2 className="type-page-heading text-2xl sm:text-3xl text-[#28252D] tracking-tight m-0">
                Designed for every career stage and discipline
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {AUDIENCES.map((aud) => (
                <div
                  key={aud.title}
                  className="p-5 rounded-2xl bg-white border border-[#E6E1EC] space-y-1.5 text-left"
                >
                  <h3 className="text-sm font-semibold text-[#28252D] m-0">
                    {aud.title}
                  </h3>
                  <p className="type-body text-xs text-[#575163] leading-relaxed m-0">
                    {aud.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 09 & 10. TRUST, PRIVACY & FOUNDER DISPATCH ── */}
        <section className="bg-white border-b border-[#E6E1EC] py-14 sm:py-20">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
            <div className="rounded-3xl bg-[#FAF9F7] border border-[#E6E1EC] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-left">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECF5F0] border border-[#CBE3D6] text-[#287A55] type-tech-label text-[11px] uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Trust &amp; Privacy</span>
                </div>
                <h2 className="type-page-heading text-2xl sm:text-3xl text-[#28252D] tracking-tight m-0">
                  Your career information deserves responsible handling.
                </h2>
                <p className="type-body text-sm text-[#575163] leading-relaxed m-0">
                  Hirevix. uses Firebase Authentication, keeps sensitive API keys server-side, separates deterministic ATS scoring from optional AI guidance, and lets you review our policies openly.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
                  <Link href="/privacy" className="text-[#6D44B8] hover:underline no-underline">Privacy Policy</Link>
                  <Link href="/terms" className="text-[#6D44B8] hover:underline no-underline">Terms</Link>
                  <Link href="/cookies" className="text-[#6D44B8] hover:underline no-underline">Cookie Policy</Link>
                  <Link href="/contact" className="text-[#6D44B8] hover:underline no-underline">Contact Us</Link>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={openFounderModal}
                  className="type-button h-11 px-6 rounded-xl bg-[#174C3C] hover:bg-[#113A2E] text-white text-sm font-semibold transition inline-flex items-center justify-center gap-2 border-none cursor-pointer shadow-sm"
                >
                  <Mail className="w-4 h-4" />
                  <span>Write to Founder</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── 11. FAQ ACCORDION ── */}
        <section className="bg-[#F7F5F2] border-b border-[#E6E1EC] py-14 sm:py-20">
          <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <span className="type-tech-label text-[11px] uppercase tracking-[0.14em] text-[#6D44B8] block">
                Frequently Asked Questions
              </span>
              <h2 className="type-page-heading text-2xl sm:text-3xl text-[#28252D] tracking-tight m-0">
                Common questions about Hirevix.
              </h2>
            </div>

            <div className="space-y-2.5">
              {ABOUT_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-xl bg-white border border-[#E6E1EC] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer bg-transparent border-none"
                    >
                      <span className="text-sm font-semibold text-[#28252D]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#6D44B8] shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-[#575163] leading-relaxed border-t border-[#F3EEF8] pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 12. FINAL CTA ── */}
        <section className="bg-white py-16 sm:py-20">
          <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#287A55] font-medium">
              <Lock className="w-3.5 h-3.5" />
              <span>Private, connected, and free to start</span>
            </div>
            <h2 className="type-page-heading text-3xl sm:text-4xl text-[#28252D] tracking-tight m-0">
              Take the next step in your career.
            </h2>
            <p className="type-body text-sm sm:text-base text-[#575163] max-w-xl mx-auto m-0 leading-relaxed">
              Build your profile, develop your skills and prepare for the opportunities ahead with Hirevix.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href="/signup"
                className="type-button h-11 px-6 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-sm font-semibold transition inline-flex items-center gap-2 no-underline shadow-sm"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/templates"
                className="type-button h-11 px-6 rounded-xl bg-white hover:bg-[#EEE8FA] border border-[#E6E1EC] text-[#28252D] text-sm font-semibold transition inline-flex items-center no-underline"
              >
                Explore the Platform
              </Link>
            </div>
          </div>
        </section>
      </main>

      <HirevixFooter />

      {founderModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          onClick={() => setFounderModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white border border-[#E6E1EC] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#174C3C] text-white">
              <div>
                <h3 className="text-base font-bold font-heading m-0">Write to Founder</h3>
                <p className="text-xs text-white/80 m-0 mt-0.5">Direct message to zevkapilrc@gmail.com</p>
              </div>
              <button
                type="button"
                onClick={() => setFounderModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 border-none bg-transparent cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {founderSent ? (
              <div className="p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#ECFDF5] text-[#174C3C] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-[#28252D] m-0">Message Sent to Founder</h4>
                  <p className="text-xs text-[#575163] m-0">
                    Your note was delivered to <span className="font-mono font-semibold">zevkapilrc@gmail.com</span> with your email (<span className="font-mono">{founderFromEmail}</span>) as Reply-To.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFounderModalOpen(false)}
                  className="h-10 px-5 rounded-xl bg-[#174C3C] text-white text-xs font-semibold border-none cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleFounderSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#575163] mb-1">From (Your Email)</label>
                    <input
                      type="email"
                      required
                      value={founderFromEmail}
                      onChange={(e) => setFounderFromEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-10 px-3 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#174C3C]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#575163] mb-1">To (Founder)</label>
                    <input
                      type="email"
                      readOnly
                      value="zevkapilrc@gmail.com"
                      className="w-full h-10 px-3 rounded-xl border border-[#E6E1EC] bg-[#F7F5F2] text-xs font-mono text-[#575163] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#575163] mb-1">Your Name (Optional)</label>
                  <input
                    type="text"
                    value={founderName}
                    onChange={(e) => setFounderName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-10 px-3 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#174C3C]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#575163] mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    minLength={3}
                    value={founderSubject}
                    onChange={(e) => setFounderSubject(e.target.value)}
                    placeholder="Product feedback, partnership, or question"
                    className="w-full h-10 px-3 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#174C3C]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#575163] mb-1">Message</label>
                  <textarea
                    required
                    minLength={10}
                    rows={4}
                    value={founderMessage}
                    onChange={(e) => setFounderMessage(e.target.value)}
                    placeholder="Write your message to the founder..."
                    className="w-full p-3 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:border-[#174C3C] resize-none"
                  />
                </div>

                {founderError && (
                  <p className="text-xs text-red-600 font-medium m-0">{founderError}</p>
                )}

                <div className="flex items-center justify-between gap-3 pt-1">
                  <a
                    href={`mailto:zevkapilrc@gmail.com?subject=${encodeURIComponent(founderSubject || "Message to Hirevix Founder")}`}
                    className="text-xs font-medium text-[#575163] hover:text-[#174C3C] underline"
                  >
                    Open in Mail App
                  </a>
                  <button
                    type="submit"
                    disabled={founderSending}
                    className="h-10 px-5 rounded-xl bg-[#174C3C] hover:bg-[#113A2E] text-white text-xs font-semibold inline-flex items-center gap-1.5 border-none cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{founderSending ? "Sending..." : "Send to Founder"}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

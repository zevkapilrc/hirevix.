"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Search,
  Filter,
  ExternalLink,
  Bookmark,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  MapPin,
  DollarSign,
  Clock,
  Zap,
  Plus,
  Trash2,
  Edit3,
  Save,
  Table,
  Layers,
  ArrowUpRight,
  Sparkles,
  Check,
  Globe,
  ChevronDown,
  Flame,
  Columns,
  PlayCircle,
  BookOpen,
  Code2,
  TrendingUp,
  Award,
  Target,
  X,
  Cpu,
  UserCheck,
  RefreshCw,
  BarChart3,
  Calendar,
  Send,
  Building2,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { MarketingNavbar } from "@/src/navigation/components/MarketingNavbar";
import { HirevixFooter } from "@/src/components/layout/HirevixFooter";
import { JobDiscovery } from "@/src/components/workspace/JobCenter/JobDiscovery";

type JobCategory = "all" | "tech" | "ai" | "product" | "data" | "finance" | "devops" | "security" | "marketing";
type ApplicationStatus = "Saved" | "Applied" | "Interviewing" | "Offer Received" | "Rejected";

interface FeaturedJobItem {
  id: string;
  company: string;
  companyLogoBg: string;
  role: string;
  salary: string;
  type: string;
  mode: string;
  category: string;
  matchedScore: number;
}

const FEATURED_JOBS: FeaturedJobItem[] = [
  {
    id: "fj-1",
    company: "Dribbble",
    companyLogoBg: "#E5457B",
    role: "Product Designer",
    salary: "$50K - $110K / Year",
    type: "Full Time",
    mode: "Remote",
    category: "Design",
    matchedScore: 96,
  },
  {
    id: "fj-2",
    company: "Behance",
    companyLogoBg: "#6941F5",
    role: "Web Developer",
    salary: "$90K - $150K / Year",
    type: "Full Time",
    mode: "Remote",
    category: "Development",
    matchedScore: 94,
  },
  {
    id: "fj-3",
    company: "Upwork",
    companyLogoBg: "#16A34A",
    role: "WordPress Developer",
    salary: "$75K - $105K / Year",
    type: "Full Time",
    mode: "Remote",
    category: "Development",
    matchedScore: 91,
  },
  {
    id: "fj-4",
    company: "Dribbble",
    companyLogoBg: "#E5457B",
    role: "Sr. UI Designer",
    salary: "$70K - $120K / Year",
    type: "Full Time",
    mode: "Remote",
    category: "Design",
    matchedScore: 98,
  },
  {
    id: "fj-5",
    company: "Instagram",
    companyLogoBg: "#E5457B",
    role: "Marketing Manager",
    salary: "$60K - $80K / Year",
    type: "Full Time",
    mode: "Remote",
    category: "Marketing",
    matchedScore: 89,
  },
  {
    id: "fj-6",
    company: "Google",
    companyLogoBg: "#6941F5",
    role: "Lead UI/UX Designer",
    salary: "$90K - $110K / Year",
    type: "Full Time",
    mode: "Remote",
    category: "Design",
    matchedScore: 99,
  },
];

interface TrackedJob {
  id: string;
  company: string;
  role: string;
  salary: string;
  status: ApplicationStatus;
  appliedDate: string;
  notes: string;
  applyUrl?: string;
}

export default function GlobalJobsPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "browse" | "tracker">("overview");
  const [trackedJobs, setTrackedJobs] = useState<TrackedJob[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newJobCompany, setNewJobCompany] = useState("");
  const [newJobRole, setNewJobRole] = useState("");
  const [newJobSalary, setNewJobSalary] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("hv_global_jobs_tracker");
    if (saved) {
      try {
        setTrackedJobs(JSON.parse(saved));
      } catch (e) {}
    } else {
      setTrackedJobs([
        {
          id: "t1",
          company: "Google",
          role: "Lead UI/UX Designer",
          salary: "$110,000",
          status: "Interviewing",
          appliedDate: "2026-07-15",
          notes: "Scheduled Interview tomorrow at 10:30 AM",
        },
        {
          id: "t2",
          company: "RoyalGulf Soft",
          role: "Product Designer",
          salary: "$95,000",
          status: "Applied",
          appliedDate: "2026-07-18",
          notes: "Applied via 1-click tailored resume submission",
        },
      ]);
    }
  }, []);

  const saveTrackedJobs = (jobs: TrackedJob[]) => {
    setTrackedJobs(jobs);
    localStorage.setItem("hv_global_jobs_tracker", JSON.stringify(jobs));
  };

  return (
    <div className="min-h-screen bg-white text-[#17143F] font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5] flex flex-col overflow-x-hidden">
      <MarketingNavbar />

      <main className="flex-1 w-full text-left">
        {/* ── 1. HERO SECTION (REFERENCE IMAGE 2 - HIREUP STYLE) ── */}
        <section className="relative pt-12 pb-20 overflow-hidden bg-gradient-to-b from-[#FAF8FF] via-[#FAF8FF] to-white border-b border-[#E9E2FF]">
          {/* Subtle radial lavender glows */}
          <div
            className="absolute top-0 right-1/4 w-[650px] h-[650px] bg-gradient-to-b from-[#F0ECFF] via-[#E9E2FF] to-transparent rounded-full blur-3xl pointer-events-none -z-10 opacity-70"
            aria-hidden="true"
          />
          <div
            className="absolute top-20 left-10 w-[450px] h-[450px] bg-[#F0ECFF] rounded-full blur-3xl pointer-events-none -z-10 opacity-60"
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold uppercase tracking-wider mb-6 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Inclusive workplaces for all</span>
            </div>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#17143F] tracking-tight leading-[1.15] max-w-4xl mx-auto m-0">
              Find Your <span className="text-[#6941F5]">Dream Jobs</span> And plan your next future with us
            </h1>

            {/* Subtitle */}
            <p className="mt-4 text-base sm:text-lg text-[#51607A] leading-relaxed max-w-2xl mx-auto m-0">
              Connect with top employers and explore thousands of opportunities tailored to your skills and career goals. Start your journey toward a brighter future today.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setActiveTab("browse")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] active:bg-[#4D28C4] text-white font-semibold text-sm transition-all shadow-md shadow-[#6941F5]/25 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer border-none"
              >
                <span>Find Jobs Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#how-it-works"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#FAF8FF] text-[#17143F] hover:text-[#6941F5] border border-[#E9E2FF] hover:border-[#6941F5]/40 font-semibold text-sm transition-all shadow-2xs cursor-pointer no-underline"
              >
                <span>Learn More</span>
                <ChevronRight className="w-4 h-4 text-[#51607A]" />
              </a>
            </div>

            {/* ── INTERACTIVE MOCKUP STAGE WITH FLOATING CARDS ── */}
            <div className="mt-16 max-w-5xl mx-auto relative">
              {/* Floating Pill Top-Left: Total applicants +140 */}
              <div className="hidden lg:flex absolute -top-6 -left-8 z-20 items-center gap-3 p-3.5 rounded-[18px] bg-white border border-[#E9E2FF] shadow-[0_10px_30px_rgba(105,65,245,0.12)]">
                <div className="w-8 h-8 rounded-full bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center font-bold text-xs">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-[#17143F]">+140</div>
                  <div className="text-[10px] text-[#10B981] font-semibold">+15% vs last month</div>
                </div>
              </div>

              {/* Floating Pill Top-Right: Total Job Offers +20 */}
              <div className="hidden lg:flex absolute -top-4 -right-6 z-20 items-center gap-3 p-3.5 rounded-[18px] bg-white border border-[#E9E2FF] shadow-[0_10px_30px_rgba(105,65,245,0.12)]">
                <div className="w-8 h-8 rounded-full bg-[#E8F8F0] text-[#10B981] flex items-center justify-center font-bold text-xs">
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-[#17143F]">+20</div>
                  <div className="text-[10px] text-[#10B981] font-semibold">+8% vs last month</div>
                </div>
              </div>

              {/* Floating Pill Bottom-Right: Interview Scheduled */}
              <div className="hidden lg:flex absolute -bottom-6 -right-10 z-20 items-center gap-3 p-3.5 rounded-[18px] bg-white border border-[#E9E2FF] shadow-[0_10px_30px_rgba(105,65,245,0.12)]">
                <div className="w-8 h-8 rounded-full bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center font-bold text-xs">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-[#17143F]">Interview Scheduled</div>
                  <div className="text-[10px] text-[#51607A]">Tomorrow at 10:30 AM</div>
                </div>
              </div>

              {/* Center Dashboard Mockup Card */}
              <div className="rounded-[28px] bg-white border border-[#E9E2FF] shadow-2xl p-6 sm:p-8 text-left relative overflow-hidden">
                {/* Mockup Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E9E2FF]">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#17143F] m-0">Good Morning Alexandar</h3>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">Here is the current status for today</p>
                  </div>
                  <div className="flex items-center gap-2 p-1.5 px-3 bg-[#FAF8FF] rounded-full border border-[#E9E2FF] w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-[#51607A]" />
                    <span className="text-xs text-[#51607A]">Search Anything Here...</span>
                  </div>
                </div>

                {/* Stat Metric Trio */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                  <div className="p-4 rounded-[18px] bg-[#FAF8FF] border border-[#E9E2FF]">
                    <div className="text-xs text-[#51607A] font-medium">Total applicants</div>
                    <div className="text-2xl font-bold text-[#17143F] mt-1">+140</div>
                    <div className="text-[10px] text-[#10B981] font-semibold mt-0.5">+15% vs month</div>
                  </div>
                  <div className="p-4 rounded-[18px] bg-[#FAF8FF] border border-[#E9E2FF]">
                    <div className="text-xs text-[#51607A] font-medium">Total Interviewed</div>
                    <div className="text-2xl font-bold text-[#17143F] mt-1">+100</div>
                    <div className="text-[10px] text-[#10B981] font-semibold mt-0.5">+12% vs month</div>
                  </div>
                  <div className="p-4 rounded-[18px] bg-[#FAF8FF] border border-[#E9E2FF]">
                    <div className="text-xs text-[#51607A] font-medium">Total Job Offers</div>
                    <div className="text-2xl font-bold text-[#17143F] mt-1">+20</div>
                    <div className="text-[10px] text-[#10B981] font-semibold mt-0.5">+8% vs month</div>
                  </div>
                </div>

                {/* Vacancy Statistics Bar Mockup */}
                <div className="p-4 rounded-[18px] bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="w-full sm:w-1/2">
                    <div className="text-xs font-bold text-[#17143F] mb-2">Vacancy Statistics</div>
                    <div className="flex items-end gap-2 h-16 pt-2">
                      {[40, 65, 30, 85, 95, 55, 75, 90].map((h, i) => (
                        <div key={i} className="flex-1 bg-[#E9E2FF] rounded-t-sm h-full flex items-end overflow-hidden">
                          <div
                            className={`w-full rounded-t-sm ${i === 4 ? "bg-[#6941F5]" : "bg-[#6941F5]/40"}`}
                            style={{ height: `${h}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="w-full sm:w-1/2 p-3.5 rounded-[16px] bg-white border border-[#E9E2FF]">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold text-[#17143F]">Recommended Job</div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8F8F0] text-[#10B981]">
                        99% Match
                      </span>
                    </div>
                    <div className="mt-2 text-xs font-semibold text-[#17143F]">Google · Lead UI/UX Designer</div>
                    <div className="text-[11px] text-[#51607A] mt-0.5">$90K - $110K / Year · Full Time · Remote</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. TRUSTED BY 2000 COMPANIES LOGO BAND ── */}
        <section className="py-12 bg-white border-b border-[#E9E2FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#51607A] mb-8">
              Trusted by 2000 companies
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-75 grayscale hover:grayscale-0 transition-all">
              {["coinbase", "Spotify", "slack", "Dropbox", "Webflow", "zoom"].map((brand, idx) => (
                <div key={idx} className="font-bold text-lg sm:text-xl tracking-tight text-[#17143F] flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#6941F5]" />
                  <span>{brand}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. HOW IT WORKS (3 SIMPLE STEPS) ── */}
        <section id="how-it-works" className="py-20 bg-[#FAF8FF] border-b border-[#E9E2FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[11px] font-semibold text-[#6941F5] uppercase tracking-wider mb-3">
              <span>How It Works</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#17143F] tracking-tight">
              Get started in three simple steps
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#51607A] max-w-xl mx-auto">
              Getting started is quick, easy, and completely hassle-free. Just follow three simple steps:
            </p>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {[
                {
                  step: "01",
                  title: "Create Profile",
                  desc: "Sign up in just a few simple steps and start building your professional profile in minutes. Create a powerful impression by showcasing your skills.",
                  action: "Get Started →",
                  href: "/signup",
                  icon: UserCheck,
                },
                {
                  step: "02",
                  title: "Upload Resume",
                  desc: "Upload your resume in seconds and let our intelligent AI instantly analyze your skills, experience, qualifications, and career goals.",
                  action: "Upload Now →",
                  href: "/resume/analyzer",
                  icon: Briefcase,
                },
                {
                  step: "03",
                  title: "Apply & Get Hired",
                  desc: "Apply to your dream jobs with just one click and instantly put yourself in front of top companies actively looking for talent like you.",
                  action: "Find Jobs →",
                  href: "/jobs",
                  icon: CheckCircle2,
                },
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div
                    key={idx}
                    className="p-8 rounded-[24px] bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center font-bold text-sm">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#51607A]">
                          Step {card.step}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-[#17143F] mb-2">{card.title}</h3>
                      <p className="text-xs sm:text-sm text-[#51607A] leading-relaxed">{card.desc}</p>
                    </div>

                    <Link
                      href={card.href}
                      className="mt-6 text-xs font-bold text-[#6941F5] hover:text-[#5427D9] flex items-center gap-1.5 no-underline"
                    >
                      <span>{card.action}</span>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 4. WHAT MAKES US DIFFERENT / WHY CHOOSE US ── */}
        <section className="py-20 bg-white border-b border-[#E9E2FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: 3 Differentiators */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[11px] font-semibold text-[#6941F5] uppercase tracking-wider mb-3">
                    <span>Why Choose Us</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#17143F] tracking-tight">
                    What Makes Us Different
                  </h2>
                  <p className="mt-2 text-sm text-[#51607A]">
                    Designed ground-up to simplify job discovery, eliminate repetitive applications, and accelerate offers.
                  </p>
                </div>

                <div className="space-y-6 pt-4">
                  {[
                    {
                      title: "AI-Powered Recommendations",
                      desc: "Discover curated opportunities tailored specifically to your professional profile, carefully matched to your skills, experience, and career goals.",
                    },
                    {
                      title: "Seamless One-Click Apply",
                      desc: "Submit applications instantly without dealing with repetitive forms or lengthy processes. With a streamlined, one-click application system, you can apply effortlessly.",
                    },
                    {
                      title: "Real-Time Application Tracking",
                      desc: "Stay updated on your hiring progress at every stage of the recruitment journey, from application submission to interview schedule.",
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-[#17143F] m-0">{item.title}</h4>
                        <p className="text-xs sm:text-sm text-[#51607A] leading-relaxed mt-1 m-0">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Floating Cards Cluster matching Image 2 */}
              <div className="lg:col-span-6 space-y-4">
                <div className="p-6 rounded-[24px] bg-[#FAF8FF] border border-[#E9E2FF] shadow-sm space-y-4">
                  {/* Card 1: Smart Matches 94% */}
                  <div className="p-4 rounded-[18px] bg-white border border-[#E9E2FF] shadow-xs flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono uppercase text-[#51607A] font-semibold">Smart Matches</div>
                      <div className="text-sm font-bold text-[#17143F] mt-0.5">UI/UX Designer</div>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-[#F0ECFF] text-[#6941F5] font-bold text-xs">
                      94% Match Score
                    </div>
                  </div>

                  {/* Card 2: Application Sent */}
                  <div className="p-4 rounded-[18px] bg-white border border-[#E9E2FF] shadow-xs flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono uppercase text-[#51607A] font-semibold">Application Sent</div>
                      <div className="text-sm font-bold text-[#17143F] mt-0.5">RoyalGulf Soft</div>
                    </div>
                    <span className="text-xs text-[#10B981] font-semibold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Sent Successfully
                    </span>
                  </div>

                  {/* Card 3: Hiring Progress Stepper */}
                  <div className="p-4 rounded-[18px] bg-white border border-[#E9E2FF] shadow-xs space-y-2">
                    <div className="text-[10px] font-mono uppercase text-[#51607A] font-semibold">Hiring Progress</div>
                    <div className="flex items-center justify-between text-xs font-semibold pt-1">
                      <span className="text-[#6941F5] flex items-center gap-1">
                        <Check className="w-3 h-3" /> Applied
                      </span>
                      <span className="text-[#6941F5] flex items-center gap-1">
                        <Check className="w-3 h-3" /> Shortlisted
                      </span>
                      <span className="text-[#6941F5] font-bold">Interview</span>
                      <span className="text-[#51607A]">Offer</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#E9E2FF] overflow-hidden">
                      <div className="w-3/4 h-full bg-[#6941F5] rounded-full" />
                    </div>
                  </div>

                  {/* Card 4: Interview Scheduled */}
                  <div className="p-4 rounded-[18px] bg-white border border-[#E9E2FF] shadow-xs flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono uppercase text-[#51607A] font-semibold">Interview Scheduled</div>
                      <div className="text-sm font-bold text-[#17143F] mt-0.5">Tomorrow at 10:30 AM</div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#6941F5] text-white flex items-center justify-center font-bold text-xs">
                      <Calendar className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 5. TOP FEATURED JOBS (6 CARDS GRID - IMAGE 2) ── */}
        <section className="py-20 bg-[#FAF8FF] border-b border-[#E9E2FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[11px] font-semibold text-[#6941F5] uppercase tracking-wider mb-3">
              <span>Featured Jobs</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#17143F] tracking-tight">
              Top Featured Jobs
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#51607A] max-w-xl mx-auto">
              Explore the best opportunities available today means discovering the most promising paths, industries, and careers that are growing right now.
            </p>

            {/* 6 Featured Job Cards in 2x3 Grid */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {FEATURED_JOBS.map((job) => (
                <div
                  key={job.id}
                  className="p-6 rounded-[22px] bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Company & Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl text-white font-bold flex items-center justify-center text-sm shadow-xs"
                          style={{ backgroundColor: job.companyLogoBg }}
                        >
                          {job.company.charAt(0)}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-[#51607A]">{job.company}</div>
                          <h4 className="text-base font-bold text-[#17143F] m-0">{job.role}</h4>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E8F8F0] text-[#10B981]">
                        {job.matchedScore}% Match
                      </span>
                    </div>

                    {/* Meta tags */}
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#51607A] my-4">
                      <span className="px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] font-medium">
                        {job.type}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] font-medium">
                        {job.mode}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] font-medium">
                        {job.category}
                      </span>
                    </div>

                    <div className="text-sm font-bold text-[#17143F] pt-2">
                      {job.salary}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E9E2FF] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        const newApp: TrackedJob = {
                          id: `app_${Date.now()}`,
                          company: job.company,
                          role: job.role,
                          salary: job.salary,
                          status: "Applied",
                          appliedDate: new Date().toISOString().split("T")[0],
                          notes: `Applied from Featured Jobs (${job.matchedScore}% match)`,
                        };
                        saveTrackedJobs([newApp, ...trackedJobs]);
                        setActiveTab("tracker");
                      }}
                      className="px-5 py-2 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold transition-all shadow-xs cursor-pointer border-none"
                    >
                      Apply Now →
                    </button>

                    <Link
                      href="/jobs"
                      className="text-xs text-[#51607A] hover:text-[#6941F5] font-semibold no-underline"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* View More Button */}
            <div className="mt-10">
              <button
                type="button"
                onClick={() => setActiveTab("browse")}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shadow-md transition-all cursor-pointer border-none"
              >
                <span>View More Jobs (10,480+ Available)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* ── 6. FULL LIVE JOB EXPLORER OR SPREADSHEET TRACKER ── */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#E9E2FF] mb-8 gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#17143F] m-0">Live Opportunities &amp; Tracker</h3>
                <p className="text-xs text-[#51607A] m-0 mt-1">Switch between real-time database discovery and your personal application log</p>
              </div>

              <div className="flex items-center gap-2 p-1 bg-[#FAF8FF] rounded-full border border-[#E9E2FF] overflow-x-auto max-w-full no-scrollbar shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab("browse")}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border-none whitespace-nowrap shrink-0 ${
                    activeTab === "browse"
                      ? "bg-[#6941F5] text-white shadow-xs"
                      : "bg-transparent text-[#51607A] hover:text-[#17143F]"
                  }`}
                >
                  Live Database
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("tracker")}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border-none whitespace-nowrap shrink-0 ${
                    activeTab === "tracker"
                      ? "bg-[#6941F5] text-white shadow-xs"
                      : "bg-transparent text-[#51607A] hover:text-[#17143F]"
                  }`}
                >
                  My Applications ({trackedJobs.length})
                </button>
              </div>
            </div>

            {/* Live Database View */}
            {activeTab === "browse" && (
              <div className="space-y-6">
                <JobDiscovery />
              </div>
            )}

            {/* Application Tracker View */}
            {activeTab === "tracker" && (
              <div className="space-y-6">
                <div className="p-6 rounded-[22px] bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h4 className="text-base font-bold text-[#17143F] m-0">Spreadsheet Application Memory Space</h4>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">Track your saved job listings, interview pipeline, salary targets, and custom notes.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="px-5 py-2.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer border-none flex items-center gap-2"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Custom Application</span>
                  </button>
                </div>

                {/* Add Form */}
                {showAddForm && (
                  <div className="p-6 rounded-[22px] bg-white border border-[#E9E2FF] shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#17143F]">Log New Job Application</span>
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="text-[#51607A] hover:text-[#17143F] bg-transparent border-none cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Company Name (e.g. Stripe)"
                        value={newJobCompany}
                        onChange={(e) => setNewJobCompany(e.target.value)}
                        className="p-3 rounded-xl border border-[#E9E2FF] bg-white text-xs outline-none focus:border-[#6941F5]"
                      />
                      <input
                        type="text"
                        placeholder="Role Title (e.g. Senior AI Engineer)"
                        value={newJobRole}
                        onChange={(e) => setNewJobRole(e.target.value)}
                        className="p-3 rounded-xl border border-[#E9E2FF] bg-white text-xs outline-none focus:border-[#6941F5]"
                      />
                      <input
                        type="text"
                        placeholder="Salary Package (e.g. $180,000)"
                        value={newJobSalary}
                        onChange={(e) => setNewJobSalary(e.target.value)}
                        className="p-3 rounded-xl border border-[#E9E2FF] bg-white text-xs outline-none focus:border-[#6941F5]"
                      />
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (!newJobCompany || !newJobRole) return;
                          const newApp: TrackedJob = {
                            id: `t_${Date.now()}`,
                            company: newJobCompany,
                            role: newJobRole,
                            salary: newJobSalary || "$160,000",
                            status: "Applied",
                            appliedDate: new Date().toISOString().split("T")[0],
                            notes: "Manually logged application",
                          };
                          saveTrackedJobs([newApp, ...trackedJobs]);
                          setNewJobCompany("");
                          setNewJobRole("");
                          setNewJobSalary("");
                          setShowAddForm(false);
                        }}
                        className="px-6 py-2.5 rounded-full bg-[#6941F5] text-white text-xs font-semibold cursor-pointer border-none shadow-xs"
                      >
                        Save Application Record
                      </button>
                    </div>
                  </div>
                )}

                {/* Table of tracked jobs */}
                <div className="rounded-[20px] bg-white border border-[#E9E2FF] overflow-hidden shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#FAF8FF] border-b border-[#E9E2FF] text-[#51607A]">
                        <tr>
                          <th className="p-4 font-semibold">Company</th>
                          <th className="p-4 font-semibold">Role</th>
                          <th className="p-4 font-semibold">Compensation</th>
                          <th className="p-4 font-semibold">Status</th>
                          <th className="p-4 font-semibold">Applied Date</th>
                          <th className="p-4 font-semibold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E9E2FF]">
                        {trackedJobs.map((app) => (
                          <tr key={app.id} className="hover:bg-[#FAF8FF]/60 transition-colors">
                            <td className="p-4 font-bold text-[#17143F]">{app.company}</td>
                            <td className="p-4 text-[#17143F]">{app.role}</td>
                            <td className="p-4 font-mono font-medium text-[#17143F]">{app.salary}</td>
                            <td className="p-4">
                              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F0ECFF] text-[#6941F5]">
                                {app.status}
                              </span>
                            </td>
                            <td className="p-4 text-[#51607A]">{app.appliedDate}</td>
                            <td className="p-4 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = trackedJobs.filter((t) => t.id !== app.id);
                                  saveTrackedJobs(updated);
                                }}
                                className="text-rose-500 hover:text-rose-700 bg-transparent border-none cursor-pointer text-xs"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── 7. BUILT FOR JOB SEEKERS & EMPLOYERS BILLBOARD ── */}
        <section className="py-16 bg-[#FAF8FF] border-t border-[#E9E2FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-[28px] bg-[#17143F] text-white p-8 sm:p-12 relative overflow-hidden shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#6941F5]/25 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-2 text-left">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6B6585]">
                  Built for Job Seekers &amp; Employers
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight m-0">
                  Ready to accelerate your career?
                </h3>
                <p className="text-sm text-slate-300 max-w-xl leading-relaxed m-0">
                  Join millions of verified professionals using Hyrevix to find authentic opportunities, pass ATS screenings, and land higher-paying roles.
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  href="/resume/builder"
                  className="px-7 py-3 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shadow-md transition-all flex items-center gap-2 no-underline"
                >
                  <span>Build Free Resume</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/jobs"
                  className="px-6 py-3 rounded-full bg-white text-[#17143F] hover:bg-[#FAF8FF] text-xs font-semibold shadow-xs transition-all no-underline"
                >
                  <span>Explore Jobs</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <HirevixFooter />
    </div>
  );
}

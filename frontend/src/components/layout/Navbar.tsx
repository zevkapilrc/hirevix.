"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, Search, Bell, ChevronDown, Sparkles,
  FileText, Brain, Mic, Briefcase, BookOpen, BarChart3,
  TrendingUp, Dna, LayoutDashboard, GraduationCap,
  Building2, Users, Code2, BookMarked, FileBarChart,
  HelpCircle, Globe, ArrowRight, Zap, Star, Trophy
} from "lucide-react";
import { useScrollProgress } from "@/src/hooks/useScrollProgress";
import { Dropdown } from "@/src/components/ui/Dropdown";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { REDIRECT_KEY } from "@/src/context/FirebaseAuthContext";

function getInitials(name?: string | null, email?: string | null): string {
  if (name) {
    const parts = name.trim().split(" ");
    return parts.length >= 2 ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase() : parts[0].slice(0, 2).toUpperCase();
  }
  if (email) return email.slice(0, 2).toUpperCase();
  return "HV";
}

/* ── Mega Menu Data ───────────────────────────────────────── */
const PLATFORM_ITEMS = [
  {
    id: "workspace",
    icon: LayoutDashboard,
    label: "AI Workspace",
    desc: "Your unified career command center",
    href: "/features",
    color: "#C4486E",
    badge: "New",
  },
  {
    id: "resume",
    icon: FileText,
    label: "Resume Intelligence",
    desc: "ATS scoring & deep optimization",
    href: "/features/resume-intelligence",
    color: "#8B5CF6",
    badge: null,
  },
  {
    id: "career",
    icon: Brain,
    label: "Career Intelligence",
    desc: "AI-projected career roadmap",
    href: "/features/career-path",
    color: "#0EA5E9",
    badge: null,
  },
  {
    id: "interview",
    icon: Mic,
    label: "Interview Arena",
    desc: "Voice mock with AI feedback",
    href: "/features/interview-arena",
    color: "#10B981",
    badge: null,
  },
  {
    id: "jobs",
    icon: Briefcase,
    label: "Job Center",
    desc: "AI-curated job matching engine",
    href: "/features/job-center",
    color: "#F59E0B",
    badge: null,
  },
  {
    id: "learning",
    icon: BookOpen,
    label: "Learning Hub",
    desc: "Personalized skill-gap courses",
    href: "/features/learning-hub",
    color: "#F97316",
    badge: null,
  },
  {
    id: "analytics",
    icon: BarChart3,
    label: "Analytics",
    desc: "Career growth timeline & charts",
    href: "/features/analytics",
    color: "#14B8A6",
    badge: null,
  },
  {
    id: "skilldna",
    icon: Dna,
    label: "Skill DNA",
    desc: "Competency radar mapping",
    href: "/features/skill-dna",
    color: "#EC4899",
    badge: null,
  },
  {
    id: "salary",
    icon: TrendingUp,
    label: "Salary Predictor",
    desc: "3 & 5-year salary projections",
    href: "/features/salary-predictor",
    color: "#A78BFA",
    badge: null,
  },
];

const SOLUTIONS_ITEMS = [
  { icon: GraduationCap, label: "Students",                href: "/solutions/students",               desc: "Land your first role" },
  { icon: Star,          label: "Fresh Graduates",         href: "/solutions/graduates",              desc: "Accelerate your start" },
  { icon: Briefcase,     label: "Working Professionals",   href: "/solutions/professionals",          desc: "Advance your career" },
  { icon: ArrowRight,    label: "Career Switchers",        href: "/solutions/career-switchers",       desc: "Transition with confidence" },
  { icon: Building2,     label: "Universities",            href: "/solutions/universities",           desc: "Empower your students" },
  { icon: Users,         label: "Companies",               href: "/solutions/companies",              desc: "Find top talent faster" },
  { icon: Trophy,        label: "Training Institutes",     href: "/solutions/training-institutes",    desc: "Boost placement rates" },
];

const RESOURCES_ITEMS = [
  { icon: FileText,    label: "Resume Templates",    href: "/templates",            desc: "ATS-optimized designs" },
  { icon: BookMarked,  label: "Career Guides",       href: "/resources/guides",     desc: "Expert-written playbooks" },
  { icon: Globe,       label: "Blog",                href: "/resources/blog",        desc: "Insights & strategies" },
  { icon: FileBarChart,label: "Salary Reports",      href: "/resources/salary",      desc: "Live market data" },
  { icon: Mic,         label: "Interview Questions", href: "/resources/interview",   desc: "10,000+ question bank" },
  { icon: Code2,       label: "API Docs",            href: "/resources/api",         desc: "Build on Hirevix" },
  { icon: HelpCircle,  label: "Community",           href: "/resources/community",   desc: "Join 50K+ members" },
];

/* ── Mega Menu Panel ──────────────────────────────────────── */
function PlatformMegaMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[820px] max-w-[calc(100vw-3rem)]"
      style={{
        background: "rgba(10,10,15,0.96)",
        backdropFilter: "blur(28px) saturate(1.3)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "1.5rem",
        boxShadow: "0 24px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)",
      }}
    >
      {/* Header */}
      <div className="px-6 pt-5 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2">
          <Sparkles size={12} className="text-burgundy-light" />
          <span className="text-[10px] font-black uppercase tracking-[0.14em] text-burgundy-light">Platform</span>
          <span className="text-[9px] text-text-faint ml-2">9 AI-powered modules — all from one resume upload</span>
        </div>
      </div>

      {/* Grid */}
      <div className="p-5 grid grid-cols-3 gap-2">
        {PLATFORM_ITEMS.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={item.href}
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-3 rounded-xl group no-underline transition-all duration-200 hover:bg-white/[0.04]"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: item.color + "15",
                    border: `1px solid ${item.color}28`,
                    transition: "background 0.2s, border 0.2s",
                  }}
                >
                  <Icon size={16} style={{ color: item.color }} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[12px] font-semibold text-text-primary group-hover:text-white transition-colors">{item.label}</span>
                    {item.badge && (
                      <span className="text-[8px] font-black px-1.5 py-0.5 rounded-full bg-burgundy-muted text-burgundy-light border border-burgundy/20">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-text-faint">{item.desc}</div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Footer CTA */}
      <div className="px-6 py-4" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <Link
          href="/features"
          onClick={onClose}
          className="flex items-center gap-2 text-[11px] font-semibold text-burgundy-light hover:text-white transition-colors no-underline"
        >
          <Zap size={11} />
          Explore full platform
          <ArrowRight size={11} className="ml-auto" />
        </Link>
      </div>
    </motion.div>
  );
}

function SmallDropdown({
  items,
  onClose,
  width = 280
}: {
  items: { icon: React.ElementType; label: string; href: string; desc: string }[];
  onClose: () => void;
  width?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.97 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-full mt-3"
      style={{
        width,
        background: "rgba(10,10,15,0.96)",
        backdropFilter: "blur(28px) saturate(1.3)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "1.25rem",
        boxShadow: "0 16px 64px rgba(0,0,0,0.5)",
        padding: "0.5rem",
      }}
    >
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.025 }}
          >
            <Link
              href={item.href}
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl group no-underline hover:bg-white/[0.04] transition-colors duration-150"
            >
              <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/[0.04] shrink-0">
                <Icon size={13} className="text-text-muted group-hover:text-text-secondary transition-colors" />
              </div>
              <div>
                <div className="text-[12px] font-semibold text-text-primary group-hover:text-white transition-colors">{item.label}</div>
                <div className="text-[9px] text-text-faint">{item.desc}</div>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

/* ── Nav Link with dropdown trigger ───────────────────────── */
type DropdownType = "platform" | "solutions" | "resources" | null;

function NavLink({
  label,
  href,
  hasDropdown = false,
  dropdownType,
  activeDropdown,
  setActiveDropdown,
  isActive,
}: {
  label: string;
  href?: string;
  hasDropdown?: boolean;
  dropdownType?: DropdownType;
  activeDropdown: DropdownType;
  setActiveDropdown: (d: DropdownType) => void;
  isActive?: boolean;
}) {
  const isOpen = activeDropdown === dropdownType;

  if (!hasDropdown && href) {
    return (
      <Link
        href={href}
        className={`relative flex items-center gap-1 px-3.5 py-2 text-[13px] font-medium rounded-full no-underline transition-all duration-200 ${
          isActive ? "text-text-primary bg-burgundy-muted border border-burgundy/20" : "text-text-muted hover:text-text-primary hover:bg-white/[0.04]"
        }`}
      >
        {label}
        {isActive && <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-burgundy-light" />}
      </Link>
    );
  }

  return (
    <button
      className={`relative flex items-center gap-1 px-3.5 py-2 text-[13px] font-medium rounded-full transition-all duration-200 cursor-pointer ${
        isOpen
          ? "text-text-primary bg-burgundy-muted border border-burgundy/20"
          : "text-text-muted hover:text-text-primary hover:bg-white/[0.04] border border-transparent"
      }`}
      onMouseEnter={() => setActiveDropdown(dropdownType ?? null)}
      onClick={() => setActiveDropdown(isOpen ? null : (dropdownType ?? null))}
    >
      {label}
      <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
        <ChevronDown size={12} className="opacity-60" />
      </motion.div>
    </button>
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN NAVBAR
   ══════════════════════════════════════════════════════════ */
export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isScrolled } = useScrollProgress();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownType>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const { user, loading: authLoading, signOut } = useFirebaseAuth();

  useEffect(() => { setMounted(true); }, []);

  // Close on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close on route change
  useEffect(() => { setActiveDropdown(null); setMobileOpen(false); }, [pathname]);

  const handleLogout = async () => { await signOut(); };

  const handleProtectedNav = (href: string) => {
    if (!user) {
      sessionStorage.setItem(REDIRECT_KEY, href);
      router.push("/login");
    } else {
      router.push(href);
    }
  };

  const authed = mounted && !authLoading && !!user;
  const initials = authed ? getInitials(user?.displayName, user?.email) : "HV";
  const avatarUrl = user?.photoURL;

  const simpleLinks = [
    { name: "Pricing",    href: "/pricing" },
    { name: "Enterprise", href: "/enterprise" },
  ];

  return (
    <>
      <motion.nav
        ref={navRef}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center"
        style={{ padding: isScrolled ? "8px 20px" : "16px 20px" }}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <div
          className="w-full mx-auto flex items-center justify-between transition-all duration-500 ease-spring"
          style={{
            maxWidth: isScrolled ? "1360px" : "1520px",
            background: isScrolled ? "rgba(10,10,15,0.88)" : "transparent",
            backdropFilter: isScrolled ? "blur(24px) saturate(1.3)" : "none",
            WebkitBackdropFilter: isScrolled ? "blur(24px) saturate(1.3)" : "none",
            border: isScrolled ? "1px solid rgba(255,255,255,0.065)" : "1px solid transparent",
            borderRadius: "9999px",
            height: isScrolled ? "52px" : "60px",
            padding: "0 24px",
            boxShadow: isScrolled ? "0 2px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.035)" : "none",
          }}
        >
          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 select-none no-underline shrink-0 group">
            <motion.div
              className="w-8 h-8 rounded-xl flex items-center justify-center relative"
              style={{ background: "linear-gradient(135deg, #7A1B3E, #C4486E)", boxShadow: "0 0 20px rgba(122,27,62,0.40)" }}
              whileHover={{ scale: 1.08 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <Sparkles size={14} className="text-white" />
              <motion.div
                className="absolute inset-0 rounded-xl"
                style={{ background: "rgba(196,72,110,0.4)", filter: "blur(8px)" }}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
            <div className="font-heading font-black tracking-tight text-[18px]">
              <span className="text-gradient">HIRE</span>
              <span className="text-text-primary">VIX</span>
            </div>
            <div className="hidden xl:block text-[8px] font-bold uppercase tracking-[0.14em] text-text-faint ml-0.5">
              AI Career OS
            </div>
          </Link>

          {/* ── Desktop Nav ── */}
          <div className="hidden lg:flex items-center gap-0.5 relative">
            {/* Platform */}
            <div className="relative">
              <NavLink
                label="Platform"
                hasDropdown
                dropdownType="platform"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
              />
              <AnimatePresence>
                {activeDropdown === "platform" && (
                  <PlatformMegaMenu onClose={() => setActiveDropdown(null)} />
                )}
              </AnimatePresence>
            </div>

            {/* Solutions */}
            <div className="relative">
              <NavLink
                label="Solutions"
                hasDropdown
                dropdownType="solutions"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
              />
              <AnimatePresence>
                {activeDropdown === "solutions" && (
                  <SmallDropdown
                    items={SOLUTIONS_ITEMS}
                    onClose={() => setActiveDropdown(null)}
                    width={260}
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Resources */}
            <div className="relative">
              <NavLink
                label="Resources"
                hasDropdown
                dropdownType="resources"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
              />
              <AnimatePresence>
                {activeDropdown === "resources" && (
                  <SmallDropdown
                    items={RESOURCES_ITEMS}
                    onClose={() => setActiveDropdown(null)}
                    width={260}
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Simple links */}
            {simpleLinks.map((link) => (
              <NavLink
                key={link.name}
                label={link.name}
                href={link.href}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                isActive={pathname === link.href}
              />
            ))}
          </div>

          {/* ── Right Actions ── */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Command Search */}
            <motion.button
              className="hidden sm:flex w-9 h-9 items-center justify-center rounded-xl text-text-muted hover:text-text-primary transition-colors"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Search (⌘K)"
            >
              <Search size={14} />
            </motion.button>

            {/* Auth */}
            {mounted && authed ? (
              <>
                <motion.button
                  className="hidden sm:flex w-9 h-9 items-center justify-center rounded-xl text-text-muted hover:text-text-primary relative transition-colors"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <Bell size={14} />
                  <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-burgundy-light rounded-full" />
                </motion.button>

                <Dropdown
                  align="right"
                  trigger={
                    <motion.div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs cursor-pointer select-none overflow-hidden shrink-0"
                      style={{ border: "2px solid rgba(122,27,62,0.40)" }}
                      whileHover={{ scale: 1.08, boxShadow: "0 0 16px rgba(122,27,62,0.30)" }}
                      title={user?.displayName || user?.email || "Profile"}
                    >
                      {avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                      ) : (
                        <span className="bg-gradient-to-br from-burgundy to-burgundy-hover w-full h-full flex items-center justify-center">
                          {initials}
                        </span>
                      )}
                    </motion.div>
                  }
                  items={[
                    { label: "Career Workspace",      onClick: () => router.push("/features"),                          icon: "⌘" },
                    { label: "My Profile",             onClick: () => router.push("/profile"),                          icon: "◎" },
                    { label: "Resume Intelligence",    onClick: () => router.push("/features/resume-intelligence"),      icon: "◈" },
                    { label: "Interview Arena",        onClick: () => router.push("/features/interview-arena"),          icon: "◑" },
                    { label: "Job Center",             onClick: () => router.push("/features/job-center"),              icon: "◆" },
                    { label: "Settings",               onClick: () => router.push("/settings"),                          icon: "◉" },
                    { label: "Sign Out",               onClick: handleLogout, danger: true, icon: "←" },
                  ]}
                />
              </>
            ) : mounted && !authLoading ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  href="/login"
                  className="text-[12px] font-medium text-text-muted hover:text-text-primary no-underline transition-colors duration-200 px-3 py-2"
                >
                  Sign In
                </Link>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/login"
                    className="btn-primary !text-[12px] !px-5 !py-2.5 no-underline"
                  >
                    Start Free
                  </Link>
                </motion.div>
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full animate-pulse bg-surface-3" />
            )}

            {/* Mobile menu toggle */}
            <motion.button
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-xl text-text-primary"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
                    <X size={16} />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
                    <Menu size={16} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 lg:hidden bg-black/50 backdrop-blur-[4px]"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-20 left-4 right-4 z-50 lg:hidden rounded-2xl overflow-hidden"
              style={{
                background: "rgba(10,10,15,0.97)",
                border: "1px solid rgba(255,255,255,0.07)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.6)",
                backdropFilter: "blur(28px)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 flex flex-col gap-1 max-h-[80vh] overflow-y-auto">
                <div className="text-[9px] font-black uppercase tracking-[0.14em] text-text-faint px-3 pt-2 pb-1">Platform</div>
                {PLATFORM_ITEMS.slice(0, 5).map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div key={item.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl no-underline hover:bg-white/[0.04] transition-colors"
                      >
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: item.color + "18" }}>
                          <Icon size={13} style={{ color: item.color }} />
                        </div>
                        <div>
                          <div className="text-[12px] font-semibold text-text-primary">{item.label}</div>
                          <div className="text-[9px] text-text-faint">{item.desc}</div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="my-2" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }} />
                {[
                  { name: "Pricing",    href: "/pricing" },
                  { name: "Templates",  href: "/templates" },
                  { name: "Resources",  href: "/resources" },
                ].map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 rounded-xl text-[13px] font-medium text-text-muted hover:text-text-primary hover:bg-white/[0.04] no-underline transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}

                {!authed && (
                  <>
                    <div className="my-2" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }} />
                    <Link href="/login" onClick={() => setMobileOpen(false)} className="btn-primary text-center no-underline text-[13px] py-3">
                      Start Free — It&apos;s Free
                    </Link>
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="text-center py-2.5 text-[12px] font-medium text-text-muted no-underline hover:text-text-primary transition-colors"
                    >
                      Already have an account? Sign In
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
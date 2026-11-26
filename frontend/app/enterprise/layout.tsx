"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Users,
  Layers,
  TrendingUp,
  GitFork,
  Briefcase,
  FileBarChart,
  CreditCard,
  Webhook,
  Settings,
  ChevronDown,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  Award,
} from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import Footer from "@/src/components/layout/Footer";
import enterpriseService, {
  EnterpriseOrganization,
} from "@/src/lib/services/enterpriseService";

interface EnterpriseNavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const ENTERPRISE_NAV: EnterpriseNavItem[] = [
  { label: "Overview", href: "/enterprise", icon: Layers },
  { label: "People", href: "/enterprise/people", icon: Users },
  { label: "Teams", href: "/enterprise/teams", icon: Building2 },
  { label: "Talent intelligence", href: "/enterprise/talent", icon: TrendingUp },
  { label: "Career development", href: "/enterprise/careers", icon: GitFork },
  { label: "Internal mobility", href: "/enterprise/opportunities", icon: Briefcase },
  { label: "Reports", href: "/enterprise/reports", icon: FileBarChart },
  { label: "Billing", href: "/enterprise/billing", icon: CreditCard },
  { label: "Integrations", href: "/enterprise/integrations", icon: Webhook },
  { label: "Organization settings", href: "/enterprise/settings", icon: Settings },
];

export default function EnterpriseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [activeOrg, setActiveOrg] = useState<EnterpriseOrganization | null>(
    null
  );
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userSummary, setUserSummary] = useState<{
    name: string;
    email: string;
    role: string;
  }>({
    name: "Workspace Admin",
    email: "enterprise@hyrevix.com",
    role: "ORG_ADMIN",
  });

  useEffect(() => {
    if (pathname === "/enterprise/login") return;

    const storedOrg = enterpriseService.getActiveOrg();
    if (storedOrg) {
      setActiveOrg(storedOrg);
    }

    try {
      const rawUser =
        localStorage.getItem("user") || localStorage.getItem("hirevix_user");
      if (rawUser) {
        const parsed = JSON.parse(rawUser);
        setUserSummary({
          name: parsed.full_name || parsed.name || "Workspace Admin",
          email: parsed.email || "enterprise@hyrevix.com",
          role: parsed.role || "ORG_ADMIN",
        });
      }
    } catch {
      // Ignore malformed storage entry
    }

    let mounted = true;
    enterpriseService
      .getOverview()
      .then((res) => {
        if (mounted && res?.organization) {
          setActiveOrg(res.organization);
          enterpriseService.setActiveOrg(res.organization);
        }
      })
      .catch(() => {
        // Individual pages handle API errors cleanly
      });

    return () => {
      mounted = false;
    };
  }, [pathname]);

  if (pathname === "/enterprise/login") {
    return <>{children}</>;
  }

  const orgName = activeOrg?.name || "Enterprise Workspace";
  const orgDomain = activeOrg?.domain || "Organization Tenant";
  const orgTier = activeOrg?.subscription_tier || "ENTERPRISE";

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8FF] font-sans text-[#17143F]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-[#E9E2FF] bg-white/95 backdrop-blur-md">
        <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6">
          {/* Brand + Authenticated Org Identity (strictly single-tenant, no switcher) */}
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle enterprise navigation"
              className="rounded-xl p-2 text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F] lg:hidden"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <HirevixLogo
              size="sm"
              showText={true}
              showBadge={false}
              href="/enterprise"
            />

            <span className="hidden text-[#E9E2FF] sm:inline">|</span>

            <div className="hidden items-center gap-2.5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] px-3 py-1.5 sm:flex">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#6941F5] text-[11px] font-bold text-white">
                {orgName.charAt(0).toUpperCase()}
              </div>
              <div className="leading-tight">
                <span className="block text-xs font-bold text-[#17143F]">
                  {orgName}
                </span>
                <span className="block font-mono text-[10px] text-[#51607A]">
                  {orgDomain}
                </span>
              </div>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {activeOrg?.sso_enabled && (
              <span className="hidden items-center gap-1.5 rounded-full border border-[#E9E2FF] bg-[#F0ECFF] px-3 py-1 font-mono text-[11px] font-semibold text-[#5427D9] md:inline-flex">
                <ShieldCheck className="h-3.5 w-3.5 text-[#6941F5]" />
                <span>{activeOrg.sso_provider || "SSO Active"}</span>
              </span>
            )}

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-transparent p-1.5 transition hover:border-[#E9E2FF] hover:bg-[#FAF8FF]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#6941F5] text-xs font-bold text-white">
                  {userSummary.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden text-left leading-tight sm:block">
                  <span className="block text-xs font-bold text-[#17143F]">
                    {userSummary.name}
                  </span>
                  <span className="text-[10px] text-[#51607A]">
                    {orgName}
                  </span>
                </div>
                <ChevronDown size={14} className="text-[#51607A]" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 z-50 mt-2 w-56 rounded-2xl border border-[#E9E2FF] bg-white p-2 shadow-xl">
                  <div className="border-b border-[#E9E2FF] px-3 py-2">
                    <p className="m-0 text-xs font-bold text-[#17143F]">
                      {userSummary.name}
                    </p>
                    <p className="m-0 truncate font-mono text-[10px] text-[#51607A]">
                      {userSummary.email}
                    </p>
                  </div>
                  <div className="py-1 text-xs">
                    <Link
                      href="/enterprise/settings"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-[#17143F] no-underline transition hover:bg-[#FAF8FF]"
                    >
                      <Building2 size={14} className="text-[#6941F5]" />
                      Organization Settings
                    </Link>
                    <Link
                      href="/enterprise/billing"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-[#17143F] no-underline transition hover:bg-[#FAF8FF]"
                    >
                      <CreditCard size={14} className="text-[#6941F5]" />
                      Billing &amp; Seats
                    </Link>
                  </div>
                  <div className="border-t border-[#E9E2FF] pt-1">
                    <Link
                      href="/login?portal=enterprise"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-700 no-underline transition hover:bg-rose-50"
                    >
                      <LogOut size={14} /> Switch / Sign Out
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="flex w-full min-w-0 flex-1 overflow-x-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-[#E9E2FF] bg-white p-4 lg:flex">
          <div className="space-y-1">
            <div className="px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#51607A]">
              Organization Console
            </div>

            {ENTERPRISE_NAV.map((item) => {
              const isActive =
                item.href === "/enterprise"
                  ? pathname === "/enterprise"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold no-underline transition-all ${
                    isActive
                      ? "bg-[#6941F5] text-white shadow-sm"
                      : "text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="space-y-2 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#17143F]">
              <Award className="h-4 w-4 text-[#6941F5]" />
              <span>{orgTier} Workspace</span>
            </div>
            <p className="m-0 text-[11px] leading-relaxed text-[#51607A]">
              Scoped tenant isolation active for {orgName}.
            </p>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex bg-[#17143F]/45 backdrop-blur-xs lg:hidden">
            <div className="h-full w-72 space-y-2 overflow-y-auto bg-white p-4">
              <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
                <span className="text-sm font-bold text-[#17143F]">
                  {orgName}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-1 text-[#51607A]"
                >
                  <X size={18} />
                </button>
              </div>

              {ENTERPRISE_NAV.map((item) => {
                const isActive =
                  item.href === "/enterprise"
                    ? pathname === "/enterprise"
                    : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold no-underline ${
                      isActive
                        ? "bg-[#6941F5] text-white"
                        : "text-[#51607A] hover:bg-[#FAF8FF]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Viewport */}
        <main className="mx-auto w-full max-w-[1720px] flex-1 min-w-0 overflow-x-hidden p-4 pb-24 sm:p-6 md:p-8 lg:p-10 md:pb-10">
          {children}
        </main>
      </div>

      <Footer />

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-[#E9E2FF] bg-white/95 px-3 py-2 backdrop-blur-lg lg:hidden">
        <Link
          href="/enterprise"
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold no-underline ${
            pathname === "/enterprise" ? "text-[#6941F5]" : "text-[#51607A]"
          }`}
        >
          <Layers className="h-4 w-4" />
          <span>Overview</span>
        </Link>
        <Link
          href="/enterprise/people"
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold no-underline ${
            pathname.startsWith("/enterprise/people")
              ? "text-[#6941F5]"
              : "text-[#51607A]"
          }`}
        >
          <Users className="h-4 w-4" />
          <span>People</span>
        </Link>
        <Link
          href="/enterprise/talent"
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold no-underline ${
            pathname.startsWith("/enterprise/talent")
              ? "text-[#6941F5]"
              : "text-[#51607A]"
          }`}
        >
          <TrendingUp className="h-4 w-4" />
          <span>Talent</span>
        </Link>
        <Link
          href="/enterprise/reports"
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold no-underline ${
            pathname.startsWith("/enterprise/reports")
              ? "text-[#6941F5]"
              : "text-[#51607A]"
          }`}
        >
          <FileBarChart className="h-4 w-4" />
          <span>Reports</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col items-center gap-1 border-none bg-transparent text-[10px] font-semibold text-[#51607A]"
        >
          <Menu className="h-4 w-4" />
          <span>More</span>
        </button>
      </div>
    </div>
  );
}

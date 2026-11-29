"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  FileText,
  Briefcase,
  Compass,
  Cpu,
  HelpCircle,
  Bell,
  BarChart3,
  Settings,
  ShieldCheck,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Search,
  CheckCircle2,
  Building2,
  Activity,
  ChevronRight,
  ShieldAlert,
  Cookie,
} from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { adminService } from "@/src/lib/services/adminService";
import AccessRestricted from "@/src/components/auth/AccessRestricted";

interface NavGroup {
  title: string;
  items: {
    label: string;
    href: string;
    icon: React.ElementType;
    badge?: string;
    badgeColor?: string;
  }[];
}

const SUPER_ADMIN_NAVIGATION: NavGroup[] = [
  {
    title: "OVERVIEW",
    items: [
      { label: "Console Overview", href: "/admin/overview", icon: LayoutDashboard },
    ],
  },
  {
    title: "PLATFORM GOVERNANCE",
    items: [
      { label: "Users & Accounts", href: "/admin/users", icon: Users },
      { label: "Organizations", href: "/admin/organizations", icon: Building2 },
      { label: "Careers & Taxonomy", href: "/admin/careers", icon: Compass },
      { label: "Resume Audits", href: "/admin/resumes", icon: FileText },
      { label: "Job Ingestion", href: "/admin/jobs", icon: Briefcase },
    ],
  },
  {
    title: "OPERATIONS & REVENUE",
    items: [
      {
        label: "Payment Transactions",
        href: "/admin/payments",
        icon: CreditCard,
        badge: "Ledger",
        badgeColor: "bg-purple-100 text-[#5427D9] border-purple-200",
      },
      { label: "Subscriptions", href: "/admin/subscriptions", icon: CheckCircle2 },
      { label: "Refunds & Disputes", href: "/admin/finance/refunds", icon: ShieldAlert },
      { label: "Revenue Analytics", href: "/admin/finance/reports", icon: BarChart3 },
      { label: "Support Desk", href: "/admin/support", icon: HelpCircle },
      { label: "Broadcast Notices", href: "/admin/notifications", icon: Bell },
    ],
  },
  {
    title: "INFRASTRUCTURE & SECURITY",
    items: [
      { label: "System Telemetry", href: "/admin/system-health", icon: Activity },
      { label: "AI Engine Telemetry", href: "/admin/ai", icon: Cpu },
      { label: "Cookie Governance", href: "/admin/privacy", icon: Cookie },
      { label: "Admins & Roles", href: "/admin/admins", icon: ShieldCheck },
    ],
  },
];

const FINANCE_ADMIN_NAVIGATION: NavGroup[] = [
  {
    title: "FINANCE OPERATIONS",
    items: [
      { label: "Finance Overview", href: "/admin/finance/overview", icon: LayoutDashboard },
      {
        label: "Payment Ledger",
        href: "/admin/finance/payments",
        icon: CreditCard,
        badge: "Live",
        badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      },
      { label: "Subscriptions", href: "/admin/finance/subscriptions", icon: CheckCircle2 },
      { label: "Refunds & Disputes", href: "/admin/finance/refunds", icon: ShieldAlert },
      { label: "Reconciliation Desk", href: "/admin/finance/reconciliation", icon: Activity },
      { label: "Revenue Reports", href: "/admin/finance/reports", icon: BarChart3 },
      { label: "Financial Audit Logs", href: "/admin/finance/audit-logs", icon: ShieldCheck },
    ],
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [adminUser, setAdminUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (pathname === "/admin/login") {
      setLoading(false);
      return;
    }

    let isMounted = true;
    const checkAccess = async () => {
      try {
        const res = await adminService.verifyAdmin();
        if (isMounted) {
          setAdminUser(res.admin);
          setAuthorized(true);
        }
      } catch (err) {
        console.warn("Admin session authorization check failed:", err);
        if (isMounted) {
          setAuthorized(false);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    checkAccess();
    return () => {
      isMounted = false;
    };
  }, [pathname]);

  // If on admin login screen, render directly without admin shell
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8FF] flex flex-col items-center justify-center space-y-4 font-sans">
        <div className="w-12 h-12 rounded-2xl bg-white border border-[#E9E2FF] shadow-sm flex items-center justify-center text-[#6941F5]">
          <ShieldCheck className="w-6 h-6 text-[#6941F5]" />
        </div>
        <div className="text-xs font-semibold text-[#51607A] tracking-wide uppercase">
          Verifying Administrative Access...
        </div>
      </div>
    );
  }

  // ── SERVER-REJECTED 403 / UNAUTHORIZED SCREEN ──
  if (!authorized) {
    return (
      <AccessRestricted
        currentRole="USER"
        requiredRole="ADMIN"
        workspaceName="Hyrevix Administrative Console"
        onLogout={() => {
          adminService.logout();
          router.push("/admin/login");
        }}
      />
    );
  }

  const role: "SUPER_ADMIN" | "FINANCE_ADMIN" = adminUser?.role === "FINANCE_ADMIN" ? "FINANCE_ADMIN" : "SUPER_ADMIN";
  const navigation = role === "FINANCE_ADMIN" ? FINANCE_ADMIN_NAVIGATION : SUPER_ADMIN_NAVIGATION;

  // Allowed paths for Finance Admin
  const isFinanceAllowed = (path: string) => {
    return (
      path.startsWith("/admin/finance") ||
      path === "/admin/payments" ||
      path === "/admin/subscriptions" ||
      path.startsWith("/admin/payments/")
    );
  };

  const isRestrictedForFinance = role === "FINANCE_ADMIN" && !isFinanceAllowed(pathname) && pathname !== "/admin";

  if (isRestrictedForFinance) {
    return (
      <div className="min-h-screen bg-[#FAF8FF] flex items-center justify-center p-6">
        <AccessRestricted
          currentRole="FINANCE_ADMIN"
          requiredRole="SUPER_ADMIN"
          workspaceName="Hyrevix Super Admin Governance"
          onLogout={() => {
            adminService.logout();
            router.push("/admin/login");
          }}
        />
      </div>
    );
  }

  // Compute active page title from navigation
  let activePageTitle = role === "FINANCE_ADMIN" ? "Finance Overview" : "Console Overview";
  for (const group of navigation) {
    for (const item of group.items) {
      if (item.href === pathname || (item.href !== "/admin" && pathname.startsWith(item.href))) {
        activePageTitle = item.label;
        break;
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#17143F] flex font-sans selection:bg-[#6941F5]/15 selection:text-[#5427D9]">
      {/* ── MOBILE BACKDROP ── */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-[#17143F]/40 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* ── 1. DEDICATED ADMIN SIDEBAR ── */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E9E2FF] flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0 shadow-xl" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header Branding */}
          <div className="h-16 px-6 border-b border-[#E9E2FF] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <HirevixLogo size="sm" showText={true} showBadge={false} href={role === "FINANCE_ADMIN" ? "/admin/finance/overview" : "/admin/overview"} isDark={false} />
              <span className={`px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase tracking-wider ${
                role === "FINANCE_ADMIN"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-[#F0ECFF] text-[#5427D9] border-[#E9E2FF]"
              }`}>
                {role === "FINANCE_ADMIN" ? "Finance" : "Super Admin"}
              </span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] border-none bg-transparent cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Grouped Navigation Links */}
          <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-6">
            {navigation.map((group) => (
              <div key={group.title} className="space-y-1">
                <div className="px-3 text-[10px] font-bold text-[#51607A]/80 uppercase tracking-[0.12em] mb-2">
                  {group.title}
                </div>
                {group.items.map((item) => {
                  const isActive =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname.startsWith(item.href);
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold no-underline transition-all ${
                        isActive
                          ? "bg-[#6941F5] text-white shadow-sm"
                          : "text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-white" : "text-[#51607A]"
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge && !isActive && (
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[9px] font-bold border ${item.badgeColor}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>

          {/* Footer Controls */}
          <div className="p-3.5 border-t border-[#E9E2FF] space-y-2 bg-[#FAF8FF] shrink-0">
            <Link
              href="/resume/analyze"
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-[#51607A] hover:text-[#17143F] hover:bg-white border border-transparent hover:border-[#E9E2FF] transition-all no-underline"
            >
              <span className="flex items-center gap-2">
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Exit to Workspace</span>
              </span>
              <span className="text-[10px] text-[#51607A]">Candidate</span>
            </Link>

            <div className="px-3 py-1 flex items-center justify-between text-[11px] text-[#51607A]">
              <span className="font-mono text-[10px] font-semibold text-[#5427D9]">
                {adminUser?.role || "SUPER_ADMIN"}
              </span>
              <span className="flex items-center gap-1.5 text-emerald-600 text-[11px] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Online
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* ── 2. ADMIN MAIN VIEWPORT ── */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Admin Top Sticky Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E9E2FF] px-4 sm:px-8 flex items-center justify-between gap-4">
          {/* Left: Mobile Toggle & Breadcrumb */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#51607A] hover:bg-[#FAF8FF] border-none bg-transparent cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-[#51607A]">Operations Console</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#E9E2FF]" />
              <span className="font-semibold text-[#17143F]">{activePageTitle}</span>
            </div>
          </div>

          {/* Right: Operator Badge & Logout */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[11px] font-semibold text-[#5427D9]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Platform Core v3.0</span>
            </div>

            <div className="text-right hidden sm:block">
              <div className="text-xs font-semibold text-[#17143F] leading-tight">
                {adminUser?.name || "Platform Admin"}
              </div>
              <div className="text-[11px] text-[#51607A] font-mono leading-tight">
                {adminUser?.email || "admin@hyrevix.com"}
              </div>
            </div>

            <div className="w-8 h-8 rounded-xl bg-[#6941F5] text-white flex items-center justify-center text-xs font-bold shadow-xs">
              {(adminUser?.name || "A").charAt(0).toUpperCase()}
            </div>

            <button
              type="button"
              onClick={() => {
                adminService.logout();
                router.push("/admin/login");
              }}
              title="Sign Out of Admin Console"
              className="p-2 rounded-xl text-[#51607A] hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer bg-transparent"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Dynamic Admin Page Content */}
        <main className="flex-1 p-4 sm:p-8 max-w-[1720px] w-full mx-auto space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}

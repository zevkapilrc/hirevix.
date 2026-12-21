"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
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
  Activity,
  ChevronRight,
  ShieldAlert,
  Cookie,
  Receipt,
  QrCode,
  Sparkles,
  FileSpreadsheet,
  KeyRound,
  ScrollText,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import { adminService } from "@/src/lib/services/adminService";
import AccessRestricted from "@/src/components/auth/AccessRestricted";
import { auth } from "@/src/lib/firebase";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const SUPER_ADMIN_NAVIGATION: NavGroup[] = [
  {
    title: "CONTROL CENTER",
    items: [
      { label: "Overview", href: "/admin/overview", icon: LayoutDashboard },
      { label: "Users", href: "/admin/users", icon: Users },
      { label: "Subscriptions", href: "/admin/subscriptions", icon: CheckCircle2 },
      { label: "Payments", href: "/admin/upi-verification", icon: CreditCard },
      { label: "AI Control Center", href: "/admin/ai", icon: Cpu },
      { label: "Platform Analytics", href: "/admin/analytics", icon: BarChart3 },
    ],
  },
  {
    title: "SYSTEM & SECURITY",
    items: [
      { label: "System Health", href: "/admin/system-health", icon: Activity },
      { label: "Admin Management", href: "/admin/admins", icon: KeyRound },
      { label: "Audit Logs", href: "/admin/security", icon: ScrollText },
      { label: "Platform Settings", href: "/admin/settings", icon: Settings },
    ],
  },
  {
    title: "FINANCE WORKSPACE",
    items: [
      {
        label: "Finance Overview",
        href: "/admin/finance/overview",
        icon: Sparkles,
        badge: "Desk",
        badgeColor: "bg-[#E8DFF0] text-[#5F4A8B] border-[#5F4A8B]/20",
      },
      { label: "Payment Ledger", href: "/admin/finance/payments", icon: CreditCard },
      { label: "Revenue Reports", href: "/admin/finance/reports", icon: FileSpreadsheet },
    ],
  },
  {
    title: "OPERATIONS",
    items: [
      { label: "Careers & Taxonomy", href: "/admin/careers", icon: Compass },
      { label: "Resume Audits", href: "/admin/resumes", icon: FileText },
      { label: "Job Ingestion", href: "/admin/jobs", icon: Briefcase },
      { label: "Support Desk", href: "/admin/support", icon: HelpCircle },
      { label: "Broadcast Notices", href: "/admin/notifications", icon: Bell },
      { label: "Cookie Governance", href: "/admin/privacy", icon: Cookie },
    ],
  },
];

const FINANCE_ADMIN_NAVIGATION: NavGroup[] = [
  {
    title: "FINANCE WORKSPACE",
    items: [
      { label: "Finance Overview", href: "/admin/finance/overview", icon: LayoutDashboard },
      {
        label: "Pending Verifications",
        href: "/admin/upi-verification",
        icon: Clock,
        badge: "Queue",
        badgeColor: "bg-[#FEF8D4] text-[#5F4A8B] border-[#E6E1EC]/35",
      },
      { label: "Payment Transactions", href: "/admin/finance/payments", icon: CreditCard },
      { label: "UTR Verification", href: "/admin/upi-verification?tab=utr", icon: QrCode },
      { label: "Receipt Review", href: "/admin/upi-verification?tab=receipts", icon: Receipt },
      { label: "Subscription Activations", href: "/admin/finance/subscriptions", icon: CheckCircle2 },
    ],
  },
  {
    title: "ANALYTICS & AUDIT",
    items: [
      { label: "Revenue Analytics", href: "/admin/finance/reports", icon: BarChart3 },
      { label: "Financial Reports", href: "/admin/finance/reports?tab=export", icon: FileSpreadsheet },
      { label: "Finance Activity Logs", href: "/admin/finance/audit-logs", icon: ScrollText },
      { label: "Refunds & Disputes", href: "/admin/finance/refunds", icon: ShieldAlert },
      { label: "Reconciliation Desk", href: "/admin/finance/reconciliation", icon: Activity },
    ],
  },
];

interface AdminNotificationItem {
  id: string;
  title: string;
  detail: string;
  href: string;
  tone: "warning" | "info" | "success";
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [adminUser, setAdminUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Active URL search string for distinguishing ?tab= links in sidebar
  const [currentSearch, setCurrentSearch] = useState("");

  // Notification Center
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<AdminNotificationItem[]>([]);
  const [pendingBadgeCount, setPendingBadgeCount] = useState<number>(0);

  // Global Command Search Modal
  const [searchOpen, setSearchOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [matchedPayments, setMatchedPayments] = useState<any[]>([]);
  const [matchedUsers, setMatchedUsers] = useState<any[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentSearch(window.location.search || "");
    }
  }, [pathname]);

  // Verify admin session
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
        // If Firebase user is already signed in (e.g. Google Sign-In or new tab where sessionStorage is empty),
        // exchange their verified Firebase ID token for an admin JWT via backend RBAC before denying access.
        let recovered = false;
        try {
          if (auth.currentUser) {
            const idToken = await auth.currentUser.getIdToken();
            if (idToken) {
              await adminService.loginWithGoogle(idToken);
              const res = await adminService.verifyAdmin();
              if (isMounted) {
                setAdminUser(res.admin);
                setAuthorized(true);
              }
              recovered = true;
            }
          }
        } catch {
          // 401/403 from backend confirms user is not an active administrator
        }
        if (!recovered) {
          console.warn("Admin session authorization check failed:", err);
          if (isMounted) {
            setAuthorized(false);
          }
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

  const role: "SUPER_ADMIN" | "FINANCE_ADMIN" =
    adminUser?.role === "FINANCE_ADMIN" ? "FINANCE_ADMIN" : "SUPER_ADMIN";

  // Redirect Finance Admin from root /admin -> /admin/finance/overview smoothly
  useEffect(() => {
    if (authorized && role === "FINANCE_ADMIN" && pathname === "/admin") {
      router.replace("/admin/finance/overview");
    }
  }, [authorized, role, pathname, router]);

  // Fetch real live header alerts / pending verification counts strictly within role scope
  const refreshNotifications = useCallback(async () => {
    if (!authorized || pathname === "/admin/login") return;
    try {
      const items: AdminNotificationItem[] = [];
      if (role === "FINANCE_ADMIN") {
        const fin = await adminService.getFinanceOverview(7);
        const pendingCount = fin?.metrics?.pending_count || 0;
        setPendingBadgeCount(pendingCount);
        if (pendingCount > 0) {
          items.push({
            id: "fin-pending",
            title: `${pendingCount} Pending Payment Verification${pendingCount > 1 ? "s" : ""}`,
            detail: "Manual UPI / UTR submissions waiting for receipt approval.",
            href: "/admin/upi-verification",
            tone: "warning",
          });
        }
        if ((fin?.metrics?.refunded_count || 0) > 0) {
          items.push({
            id: "fin-refunds",
            title: `${fin.metrics.refunded_count} Refunded Transaction${fin.metrics.refunded_count > 1 ? "s" : ""}`,
            detail: "Review refund settlements in Disputes & Refunds.",
            href: "/admin/finance/refunds",
            tone: "info",
          });
        }
        if (items.length === 0) {
          items.push({
            id: "fin-clear",
            title: "Verification Queue Clear",
            detail: "All submitted UPI/UTR payments have been reviewed.",
            href: "/admin/finance/payments",
            tone: "success",
          });
        }
      } else {
        const dash = await adminService.getDashboard(7);
        const pendingPayments = dash?.metrics?.pending_payments || 0;
        const openTickets = dash?.metrics?.open_support_tickets || 0;
        setPendingBadgeCount(pendingPayments + openTickets);

        if (pendingPayments > 0) {
          items.push({
            id: "sa-pending",
            title: `${pendingPayments} Pending Payment${pendingPayments > 1 ? "s" : ""}`,
            detail: "Requires UTR/receipt verification before Pro activation.",
            href: "/admin/upi-verification",
            tone: "warning",
          });
        }
        if (openTickets > 0) {
          items.push({
            id: "sa-tickets",
            title: `${openTickets} Open Support Ticket${openTickets > 1 ? "s" : ""}`,
            detail: "Candidate escalations awaiting response in Support Desk.",
            href: "/admin/support",
            tone: "info",
          });
        }
        if (dash?.maintenance_mode) {
          items.push({
            id: "sa-maint",
            title: "Maintenance Mode Active",
            detail: "Platform maintenance flag is currently enabled.",
            href: "/admin/settings",
            tone: "warning",
          });
        }
        // Do NOT invent a synthetic "All Platform Systems Nominal" alert when zero alerts exist.
      }
      setNotifications(items);
    } catch {
      // Fail silently without polluting UI if background poll hits transient error
    }
  }, [authorized, pathname, role]);

  useEffect(() => {
    refreshNotifications();
  }, [refreshNotifications]);

  // Keyboard shortcut Cmd+K / Ctrl+K for global admin search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setNotifOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Live backend search inside Cmd+K modal
  useEffect(() => {
    if (!searchOpen) return;
    const trimmed = globalQuery.trim();
    if (trimmed.length < 2) {
      setMatchedPayments([]);
      setMatchedUsers([]);
      return;
    }

    const handle = setTimeout(async () => {
      setSearchLoading(true);
      try {
        const payPromise = adminService.getFinancePayments(trimmed).catch(() => []);
        const userPromise =
          role === "SUPER_ADMIN"
            ? adminService.getUsers(trimmed).catch(() => [])
            : Promise.resolve([]);
        const [paymentsRes, usersRes] = await Promise.all([payPromise, userPromise]);
        setMatchedPayments(Array.isArray(paymentsRes) ? paymentsRes.slice(0, 5) : []);
        setMatchedUsers(Array.isArray(usersRes) ? usersRes.slice(0, 5) : []);
      } finally {
        setSearchLoading(false);
      }
    }, 220);

    return () => clearTimeout(handle);
  }, [globalQuery, searchOpen, role]);

  const navigation = role === "FINANCE_ADMIN" ? FINANCE_ADMIN_NAVIGATION : SUPER_ADMIN_NAVIGATION;

  const flatNavItems = useMemo(() => {
    return navigation.flatMap((g) => g.items.map((item) => ({ ...item, group: g.title })));
  }, [navigation]);

  const filteredNavItems = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return flatNavItems.slice(0, 8);
    return flatNavItems.filter(
      (i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [flatNavItems, globalQuery]);

  // If on admin login screen, render directly without admin shell
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (loading || (authorized && role === "FINANCE_ADMIN" && pathname === "/admin")) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex flex-col items-center justify-center space-y-4 font-sans">
        <div className="w-12 h-12 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-sm flex items-center justify-center text-[#5F4A8B]">
          <ShieldCheck className="w-6 h-6 text-[#5F4A8B] animate-pulse" />
        </div>
        <div className="text-xs font-semibold text-[#575163] tracking-wide uppercase">
          Verifying Administrative Session...
        </div>
      </div>
    );
  }

  // Server-rejected 403 / unauthorized screen
  if (!authorized) {
    return (
      <AccessRestricted
        currentRole="USER"
        requiredRole="ADMIN"
        workspaceName="Hirevix Administrative Console"
        onLogout={() => {
          adminService.logout();
          router.push("/login");
        }}
      />
    );
  }

  // Finance Admin route containment (backend also enforces strictly)
  const isFinanceAllowed = (path: string) => {
    return (
      path.startsWith("/admin/finance") ||
      path.startsWith("/admin/upi-verification") ||
      path === "/admin/payments" ||
      path === "/admin/subscriptions" ||
      path.startsWith("/admin/payments/")
    );
  };

  if (role === "FINANCE_ADMIN" && !isFinanceAllowed(pathname)) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center p-6">
        <AccessRestricted
          currentRole="FINANCE_ADMIN"
          requiredRole="SUPER_ADMIN"
          workspaceName="Hirevix Super Admin Control Center"
          onLogout={() => {
            adminService.logout();
            router.push("/login");
          }}
        />
      </div>
    );
  }

  // Compute active page title from navigation
  let activePageTitle = role === "FINANCE_ADMIN" ? "Finance Overview" : "Overview";
  for (const group of navigation) {
    for (const item of group.items) {
      const [baseHref, queryPart] = item.href.split("?");
      const fullCurrent = currentSearch ? `${pathname}${currentSearch}` : pathname;
      if (queryPart && fullCurrent === item.href) {
        activePageTitle = item.label;
        break;
      }
      if (!queryPart && (baseHref === pathname || (baseHref !== "/admin" && pathname.startsWith(baseHref)))) {
        activePageTitle = item.label;
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F5F2] text-[#28252D] flex font-sans selection:bg-[#E6E1EC] selection:text-[#5F4A8B]">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-[#28252D]/45 backdrop-blur-[1px] z-40 lg:hidden"
        />
      )}

      {/* ── DEDICATED ADMIN SIDEBAR (Warm Soft Rose Panel) ── */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#E8DFF0] border-r border-[#E6E1EC] flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header Branding */}
          <div className="h-16 px-5 border-b border-[#E6E1EC] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <HirevixLogo
                size="sm"
                showText={true}
                showBadge={false}
                href={role === "FINANCE_ADMIN" ? "/admin/finance/overview" : "/admin/overview"}
                isDark={false}
              />
              <span
                className={`px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase tracking-wider ${
                  role === "FINANCE_ADMIN"
                    ? "bg-[#ECF4EF] text-[#287A55] border-[#C9DFD2]"
                    : "bg-[#F3EEF8] text-[#5F4A8B] border-[#CFC7DC]"
                }`}
              >
                {role === "FINANCE_ADMIN" ? "Finance" : "Super Admin"}
              </span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] border-none bg-transparent cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Grouped Navigation Links */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
            {navigation.map((group) => (
              <div key={group.title} className="space-y-1">
                <div className="type-tech-label font-mono px-3 text-[10px] font-normal text-[#7E778B] uppercase tracking-[0.14em] mb-1.5">
                  {group.title}
                </div>
                {group.items.map((item) => {
                  const [baseHref, queryPart] = item.href.split("?");
                  const isActive = queryPart
                    ? pathname === baseHref && currentSearch === `?${queryPart}`
                    : pathname === baseHref ||
                      (baseHref !== "/admin" &&
                        pathname.startsWith(baseHref) &&
                        !currentSearch.includes("tab="));
                  const Icon = item.icon;
                  const dynamicBadge =
                    (item.href === "/admin/upi-verification" && pendingBadgeCount > 0 && role === "FINANCE_ADMIN")
                      ? String(pendingBadgeCount)
                      : item.badge;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setCurrentSearch(queryPart ? `?${queryPart}` : "");
                        setSidebarOpen(false);
                      }}
                      className={`type-nav flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium no-underline transition-all ${
                        isActive
                          ? "bg-[#5F4A8B] text-white shadow-xs"
                          : "text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-[#7966A0]" : "text-[#575163]"
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {dynamicBadge && !isActive && (
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[9px] font-bold border ${
                            item.badgeColor || "bg-[#FFFFFF] text-[#575163] border-[#E6E1EC]"
                          }`}
                        >
                          {dynamicBadge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>

          {/* Footer Controls */}
          <div className="p-3 border-t border-[#E6E1EC] space-y-2 bg-[#E8DFF0] shrink-0">
            <Link
              href="/resume/analyze"
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] border border-transparent hover:border-[#E6E1EC] transition-all no-underline"
            >
              <span className="flex items-center gap-2">
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Candidate App</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#7E778B]" />
            </Link>

            <div className="px-3 py-1 flex items-center justify-between text-[11px] text-[#575163]">
              <span className="type-tech-label font-mono text-[10px] font-normal text-[#28252D]">
                {role}
              </span>
              <span className="flex items-center gap-1.5 text-[#287A55] text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#287A55]" />
                RBAC Active
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* ── ADMIN MAIN VIEWPORT ── */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Sticky Enterprise Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-[#F7F5F2]/95 backdrop-blur-sm border-b border-[#E6E1EC] px-4 sm:px-8 flex items-center justify-between gap-4">
          {/* Left: Mobile Toggle & Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#575163] hover:bg-[#E8DFF0] border-none bg-transparent cursor-pointer"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs truncate">
              <span className="font-semibold text-[#7E778B] hidden sm:inline">
                {role === "FINANCE_ADMIN" ? "Finance Workspace" : "Control Center"}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#CFC7DC] hidden sm:inline" />
              <span className="font-bold text-[#28252D] truncate">{activePageTitle}</span>
            </div>
          </div>

          {/* Right: Command Search, Notification Center, Operator Profile & Sign Out */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Global Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="h-9 px-3 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] hover:border-[#7966A0] text-xs text-[#575163] flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#7E778B]" />
              <span className="hidden md:inline font-medium">Quick search...</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#F7F5F2] border border-[#E6E1EC] rounded text-[#7E778B]">
                ⌘K
              </kbd>
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                className="relative w-9 h-9 rounded-xl bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] flex items-center justify-center text-[#575163] transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {pendingBadgeCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#5F4A8B] text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                    {pendingBadgeCount > 99 ? "99+" : pendingBadgeCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#E6E1EC] flex items-center justify-between bg-[#F7F5F2]">
                    <span className="text-xs font-bold text-[#28252D] uppercase tracking-wider">
                      Operations Alerts
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-[#7E778B] hover:text-[#28252D] bg-transparent border-none cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <div className="divide-y divide-[#E6E1EC] max-h-72 overflow-y-auto">
                    {notifications.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={() => setNotifOpen(false)}
                        className="block px-4 py-3 hover:bg-[#F7F5F2] transition-colors no-underline"
                      >
                        <div className="flex items-start gap-2.5">
                          <span
                            className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                              item.tone === "warning"
                                ? "bg-[#7966A0]"
                                : item.tone === "success"
                                ? "bg-[#287A55]"
                                : "bg-[#5F4A8B]"
                            }`}
                          />
                          <div>
                            <div className="text-xs font-semibold text-[#28252D]">{item.title}</div>
                            <p className="text-[11px] text-[#575163] m-0 mt-0.5 leading-snug">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="h-5 w-px bg-[#E6E1EC] hidden sm:block" />

            {/* Operator Identity */}
            <div className="text-right hidden sm:block">
              <div className="text-xs font-semibold text-[#28252D] leading-tight">
                {adminUser?.name || "Platform Admin"}
              </div>
              <div className="text-[11px] text-[#7E778B] font-mono leading-tight">
                {adminUser?.email || "admin@hirevix.ai"}
              </div>
            </div>

            <div className="w-8 h-8 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center text-xs font-bold shadow-xs">
              {(adminUser?.name || "A").charAt(0).toUpperCase()}
            </div>

            <button
              type="button"
              onClick={() => {
                adminService.logout();
                router.push("/login");
              }}
              title="Sign Out of Admin Console"
              className="w-9 h-9 rounded-xl text-[#575163] hover:text-[#5F4A8B] hover:bg-[#E8DFF0] border border-transparent hover:border-[#E6E1EC] flex items-center justify-center transition-colors cursor-pointer bg-transparent"
              aria-label="Sign out"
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

      {/* ── GLOBAL COMMAND SEARCH MODAL (⌘K) ── */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 bg-[#28252D]/45 backdrop-blur-xs z-50 flex items-start justify-center pt-20 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#FFFFFF] border border-[#E6E1EC] rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#E6E1EC]">
              <Search className="w-4 h-4 text-[#7E778B]" />
              <input
                type="text"
                autoFocus
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder={
                  role === "FINANCE_ADMIN"
                    ? "Jump to finance screen or search UTR, email, order ID..."
                    : "Jump to control center section or search user, email, UTR..."
                }
                className="flex-1 text-sm text-[#28252D] placeholder:text-[#7E778B] bg-transparent border-none outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="px-2 py-0.5 rounded-md bg-[#F7F5F2] border border-[#E6E1EC] text-[10px] font-mono text-[#575163] cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-3 space-y-4">
              {/* Authorized Navigation Routes */}
              <div>
                <div className="px-2 pb-1.5 text-[10px] font-bold text-[#7E778B] uppercase tracking-wider">
                  Workspace Sections
                </div>
                <div className="space-y-1">
                  {filteredNavItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setGlobalQuery("");
                          router.push(item.href);
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#F7F5F2] text-left bg-transparent border-none cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 text-[#5F4A8B]" />
                          <span className="text-xs font-semibold text-[#28252D]">{item.label}</span>
                        </div>
                        <span className="text-[10px] text-[#7E778B] uppercase tracking-wide">
                          {item.group}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Users (Super Admin only) */}
              {role === "SUPER_ADMIN" && matchedUsers.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 text-[10px] font-bold text-[#7E778B] uppercase tracking-wider">
                    Matching Accounts
                  </div>
                  <div className="space-y-1">
                    {matchedUsers.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          router.push(`/admin/users?search=${encodeURIComponent(u.email || u.id)}`);
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#F7F5F2] text-left bg-transparent border-none cursor-pointer"
                      >
                        <div>
                          <div className="text-xs font-semibold text-[#28252D]">{u.name || u.email}</div>
                          <div className="text-[11px] text-[#7E778B] font-mono">{u.email}</div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F3EEF8] border border-[#CFC7DC] text-[#5F4A8B]">
                          {u.plan}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Live Payments (Both Roles) */}
              {matchedPayments.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 text-[10px] font-bold text-[#7E778B] uppercase tracking-wider">
                    Matching Transactions / UTRs
                  </div>
                  <div className="space-y-1">
                    {matchedPayments.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          router.push(
                            `/admin/finance/payments?search=${encodeURIComponent(p.utr || p.user_email || p.id)}`
                          );
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#F7F5F2] text-left bg-transparent border-none cursor-pointer"
                      >
                        <div>
                          <div className="text-xs font-semibold text-[#28252D]">
                            {p.user_email} · ₹{p.amount}
                          </div>
                          <div className="text-[11px] text-[#7E778B] font-mono">
                            UTR: {p.utr || "Pending"} · {p.id}
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F7F5F2] border border-[#E6E1EC] text-[#575163]">
                          {p.status}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchLoading && (
                <div className="py-3 text-center text-xs text-[#7E778B]">
                  Searching live records...
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  User,
  Sliders,
  Bell,
  Settings,
  CreditCard,
  Activity,
  ChevronRight,
  ShieldCheck,
  TrendingUp,
  Bookmark,
  Sparkles,
} from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { paymentService } from "@/src/lib/services/paymentService";

export type AccountHubTab =
  | "dashboard"
  | "recommendations"
  | "profile"
  | "saved"
  | "progress"
  | "preferences"
  | "notifications"
  | "settings"
  | "billing"
  | "usage";

interface AccountHubNavProps {
  activeTab: AccountHubTab;
  subscriptionState?: string | null;
}

export function AccountHubNav({ activeTab, subscriptionState }: AccountHubNavProps) {
  const { user } = useFirebaseAuth();
  const unreadCount = useNotificationStore((s) => s.unreadCount || 0);
  const fetchNotifications = useNotificationStore((s) => s.fetchNotifications);

  const [resolvedState, setResolvedState] = useState<string | null>(subscriptionState ?? null);

  useEffect(() => {
    if (subscriptionState !== undefined) {
      setResolvedState(subscriptionState);
      return;
    }

    let mounted = true;
    if (user?.uid) {
      fetchNotifications(user.uid);
      paymentService
        .getSubscriptionStatus()
        .then((res) => {
          if (mounted) setResolvedState(res.state);
        })
        .catch(() => {
          // Non-blocking: leave chip hidden or neutral when backend unavailable
        });
    }
    return () => {
      mounted = false;
    };
  }, [subscriptionState, user?.uid, fetchNotifications]);

  const tabs: Array<{
    id: AccountHubTab;
    label: string;
    href: string;
    icon: React.ElementType;
    badge?: number;
  }> = [
    { id: "dashboard", label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { id: "recommendations", label: "Recommendations", href: "/recommendations", icon: Sparkles },
    { id: "progress", label: "My Progress", href: "/dashboard/progress", icon: TrendingUp },
    { id: "saved", label: "Saved Items", href: "/dashboard/saved", icon: Bookmark },
    { id: "profile", label: "Profile", href: "/profile", icon: User },
    { id: "preferences", label: "Preferences", href: "/preferences", icon: Sliders },
    {
      id: "notifications",
      label: "Notifications",
      href: "/notifications",
      icon: Bell,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    { id: "settings", label: "Settings", href: "/settings", icon: Settings },
    { id: "billing", label: "Billing & Plans", href: "/billing", icon: CreditCard },
    { id: "usage", label: "Usage & Quotas", href: "/usage", icon: Activity },
  ];

  const getPlanChip = (state: string | null) => {
    if (!state) return null;
    if (state === "PRO_ACTIVE") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-[#10B981]/25 text-[#10B981] text-[11px] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
          <span>Pro Active</span>
        </span>
      );
    }
    if (state === "PAYMENT_PENDING") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-[#F59E0B]/30 text-[#B45309] text-[11px] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
          <span>Payment Pending Verification</span>
        </span>
      );
    }
    if (state === "PAYMENT_FAILED") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FEF2F2] border border-[#DC2626]/25 text-[#DC2626] text-[11px] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
          <span>Payment Attention Needed</span>
        </span>
      );
    }
    if (state === "PRO_EXPIRED") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#51607A] text-[11px] font-semibold">
          <span>Pro Expired</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5] text-[11px] font-semibold">
        <span>Free Plan</span>
      </span>
    );
  };

  const activeLabel = tabs.find((t) => t.id === activeTab)?.label ?? "Account";

  return (
    <div className="w-full bg-white border border-[#E9E2FF] rounded-[20px] px-4 sm:px-6 pt-3 pb-2 shadow-2xs mb-6 text-left">
      {/* Top Breadcrumb + Account Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#F0ECFF] text-xs">
        <nav aria-label="Account Breadcrumb" className="flex items-center gap-1.5 text-[#51607A]">
          <Link href="/dashboard" className="hover:text-[#6941F5] transition-colors font-medium no-underline text-[#51607A]">
            Workspace
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#6B6585]" />
          <span className="text-[#17143F] font-semibold">{activeLabel}</span>
        </nav>

        <div className="flex items-center gap-2 flex-wrap">
          {user?.email && (
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-[#51607A] text-[11px] font-medium">
              {user.emailVerified && <ShieldCheck className="w-3 h-3 text-[#10B981]" />}
              <span className="truncate max-w-[200px]">{user.email}</span>
            </span>
          )}
          {getPlanChip(resolvedState)}
        </div>
      </div>

      {/* Horizontal Scrollable Account Tabs */}
      <nav
        aria-label="Account Ecosystem Navigation"
        className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto pt-2.5 pb-1 scrollbar-none"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all no-underline ${
                isActive
                  ? "bg-[#6941F5] text-white shadow-xs"
                  : "text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF]"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-[#6941F5]"}`} />
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold leading-tight ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#F0ECFF] text-[#6941F5]"
                  }`}
                >
                  {tab.badge > 99 ? "99+" : tab.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
export default AccountHubNav;


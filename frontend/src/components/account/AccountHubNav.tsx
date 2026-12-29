"use client";

import React, { useEffect, useState } from "react";
import {
  LayoutDashboard,
  User,
  Sliders,
  Bell,
  Settings,
  CreditCard,
  Activity,
  TrendingUp,
  Bookmark,
  Sparkles,
} from "lucide-react";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useNotificationStore } from "@/src/store/useNotificationStore";
import { paymentService } from "@/src/lib/services/paymentService";
import {
  FixedPlatformLabelBar,
  type PlatformLabelItem,
} from "@/src/components/navigation/FixedPlatformLabelBar";
import { BackNavButton } from "@/src/components/ui/BackNavButton";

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

  const [resolvedState, setResolvedState] = useState<string | null>(
    subscriptionState ?? null
  );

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

  const items: PlatformLabelItem[] = [
    { id: "dashboard", label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { id: "recommendations", label: "For You", href: "/recommendations", icon: Sparkles },
    { id: "progress", label: "Progress", href: "/dashboard/progress", icon: TrendingUp },
    { id: "saved", label: "Saved", href: "/dashboard/saved", icon: Bookmark },
    { id: "profile", label: "Profile", href: "/profile", icon: User },
    { id: "preferences", label: "Preferences", href: "/preferences", icon: Sliders },
    {
      id: "notifications",
      label: "Alerts",
      href: "/notifications",
      icon: Bell,
      count:
        unreadCount > 0 ? (unreadCount > 99 ? "99+" : unreadCount) : undefined,
    },
    { id: "settings", label: "Settings", href: "/settings", icon: Settings },
    { id: "billing", label: "Billing", href: "/billing", icon: CreditCard },
    { id: "usage", label: "Usage", href: "/usage", icon: Activity },
  ];

  const getPlanChip = (state: string | null) => {
    if (!state) return null;
    if (state === "PRO_ACTIVE") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#10B981]/30 text-[#10B981] text-[11px] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
          <span>Pro Active</span>
        </span>
      );
    }
    if (state === "PAYMENT_PENDING") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#F59E0B]/35 text-[#5F4A8B] text-[11px] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
          <span>Pending</span>
        </span>
      );
    }
    if (state === "PAYMENT_FAILED") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEF2F2] border border-[#DC2626]/25 text-[#DC2626] text-[11px] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
          <span>Attention</span>
        </span>
      );
    }
    if (state === "PRO_EXPIRED") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E6E1EC] text-[#575163] text-[11px] font-semibold">
          <span>Pro Expired</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E6E1EC] text-[#5F4A8B] text-[11px] font-semibold">
        <span>Free Plan</span>
      </span>
    );
  };

  return (
    <div className="space-y-2">
      {activeTab !== "dashboard" && (
        <div className="flex items-center">
          <BackNavButton fallbackHref="/dashboard" label="Back" />
        </div>
      )}
      <FixedPlatformLabelBar
        inAppShell
        testIdPrefix="account"
        ariaLabel="Account Ecosystem Navigation"
        activeId={activeTab}
        items={items}
        rightSlot={getPlanChip(resolvedState)}
      />
    </div>
  );
}

export default AccountHubNav;

"use client";

import React, { useState, useEffect, useCallback } from "react";
import { FixedPlatformLabelBar } from "@/src/components/navigation/FixedPlatformLabelBar";

export interface SectionJumpItem {
  id: string;
  label: string;
  shortLabel?: string;
  targetId: string;
  icon?: React.ElementType;
  badge?: string;
}

export interface FixedSectionJumpBarProps {
  items: SectionJumpItem[];
  ariaLabel: string;
  testIdPrefix?: string;
  inAppShell?: boolean;
  rightSlot?: React.ReactNode;
}

export function FixedSectionJumpBar({
  items,
  ariaLabel,
  testIdPrefix = "section",
  inAppShell = false,
  rightSlot,
}: FixedSectionJumpBarProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (typeof window === "undefined" || items.length === 0) return;

    let rafId = 0;
    const updateActiveFromScroll = () => {
      rafId = 0;
      const offsetThreshold = 156;
      let matchedId = items[0].id;

      for (const item of items) {
        const el = document.getElementById(item.targetId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offsetThreshold) {
          matchedId = item.id;
        }
      }

      setActiveId((prev) => (prev === matchedId ? prev : matchedId));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveFromScroll);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [items]);

  const handleSelect = useCallback(
    (id: string) => {
      setActiveId(id);
      const targetItem = items.find((item) => item.id === id);
      if (!targetItem || typeof window === "undefined") return;

      if (id === items[0]?.id) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const el = document.getElementById(targetItem.targetId);
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - 132;
      window.scrollTo({
        top: Math.max(0, y),
        behavior: "smooth",
      });
    },
    [items]
  );

  return (
    <FixedPlatformLabelBar
      inAppShell={inAppShell}
      testIdPrefix={testIdPrefix}
      ariaLabel={ariaLabel}
      activeId={activeId}
      onSelect={handleSelect}
      items={items.map((item) => ({
        id: item.id,
        label: item.label,
        shortLabel: item.shortLabel,
        icon: item.icon,
        badge: item.badge,
      }))}
      rightSlot={rightSlot}
    />
  );
}

export default FixedSectionJumpBar;

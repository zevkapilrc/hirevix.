"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Crown,
  Check,
  RotateCcw,
  Eye,
  Sparkles,
  X,
} from "lucide-react";
import {
  BACKGROUND_LIBRARY,
  BACKGROUND_CATEGORIES,
  BackgroundCategoryId,
  BackgroundMetadata,
  getBackgroundMeta,
} from "@/src/modules/templates/registry/background-library";
import { BackgroundThumbnail } from "@/src/modules/templates/components/BackgroundSvgLayer";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { useStudioEntitlement } from "../hooks/useStudioEntitlement";
import QRPaymentModal from "@/src/components/payment/QRPaymentModal";

interface BackgroundLibraryPickerProps {
  /** Compact 2-column grid for right panel vs 2/4-col for drawers */
  gridClassName?: string;
}

export function BackgroundLibraryPicker({
  gridClassName = "grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-2.5",
}: BackgroundLibraryPickerProps) {
  const {
    backgroundPattern,
    setBackgroundPattern,
    previewBackgroundPattern,
    setPreviewBackgroundPattern,
  } = useTemplateEngineStore();

  const { isPro, refreshEntitlement } = useStudioEntitlement();

  const [activeCategory, setActiveCategory] = useState<BackgroundCategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [upgradeTargetBg, setUpgradeTargetBg] = useState<BackgroundMetadata | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const filteredBackgrounds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BACKGROUND_LIBRARY.filter((bg) => {
      if (activeCategory !== "all" && bg.category !== activeCategory) return false;
      if (q && !bg.name.toLowerCase().includes(q) && !bg.categoryLabel.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [activeCategory, searchQuery]);

  const activePreviewMeta = previewBackgroundPattern
    ? getBackgroundMeta(previewBackgroundPattern)
    : null;

  const handleSelectBackground = (bg: BackgroundMetadata) => {
    if (!bg.isPro || isPro) {
      // Authorized apply (Free item OR Pro/Higher-tier user)
      setPreviewBackgroundPattern(undefined);
      setBackgroundPattern(bg.id);
      setUpgradeTargetBg(null);
      return;
    }

    // Free user clicked a PRO background: preview live WITHOUT persisting/applying + prompt upgrade
    setPreviewBackgroundPattern(bg.id);
    setUpgradeTargetBg(bg);
  };

  const handleResetToPureWhite = () => {
    setPreviewBackgroundPattern(undefined);
    setBackgroundPattern("plain");
    setUpgradeTargetBg(null);
  };

  return (
    <div className="space-y-2.5" data-testid="background-library-picker">
      {/* Simple Header Row */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#17143F]">
          BACKGROUNDS
        </span>

        {(backgroundPattern !== "plain" || previewBackgroundPattern) && (
          <button
            type="button"
            data-testid="bg-reset-default-btn"
            onClick={handleResetToPureWhite}
            className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#6941F5] hover:text-[#5427D9] bg-transparent border-none cursor-pointer p-0 shrink-0"
          >
            <RotateCcw className="w-2.5 h-2.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Simple Compact Search */}
      <div className="relative">
        <Search className="w-3 h-3 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search backgrounds..."
          data-testid="bg-search-input"
          className="w-full h-7 pl-7 pr-7 text-[11px] font-medium text-[#17143F] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:bg-white focus:border-[#6941F5] placeholder:text-[#94A3B8]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#17143F] bg-transparent border-none cursor-pointer p-0.5"
            aria-label="Clear search"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Clean Simple Category Filter Pills */}
      <div
        data-lenis-prevent="true"
        className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5"
      >
        {BACKGROUND_CATEGORIES.map((cat) => {
          const isAct = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              data-testid={`bg-cat-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-2 py-0.5 rounded-md text-[10px] font-semibold whitespace-nowrap transition-all cursor-pointer border shrink-0 ${
                isAct
                  ? "bg-[#6941F5] text-white border-[#6941F5]"
                  : "bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0] hover:text-[#17143F]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Pro Preview / Upgrade Prompt Banner for Free Users */}
      {!isPro && (previewBackgroundPattern || upgradeTargetBg) && (
        <div
          data-testid="bg-pro-upgrade-prompt"
          className="p-2.5 rounded-xl bg-[#F0ECFF] border border-[#6941F5]/30 space-y-2 text-left"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-[#6941F5] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Crown className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold text-[#17143F] leading-tight">
                  Previewing &ldquo;{activePreviewMeta?.name || upgradeTargetBg?.name}&rdquo;
                </div>
                <p className="text-[10px] text-[#475569] leading-snug mt-0.5 m-0">
                  PRO backgrounds can be previewed live. Upgrade to Hyrevix Pro to apply &amp; export.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setPreviewBackgroundPattern(undefined);
                setUpgradeTargetBg(null);
              }}
              className="text-[#64748B] hover:text-[#17143F] bg-transparent border-none cursor-pointer p-0.5 shrink-0"
              title="Revert preview"
              aria-label="Revert preview"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              data-testid="bg-upgrade-pro-cta"
              onClick={() => setShowUpgradeModal(true)}
              className="flex-1 h-7 px-2.5 rounded-lg bg-[#6941F5] hover:bg-[#5427D9] text-white text-[10.5px] font-bold border-none cursor-pointer inline-flex items-center justify-center gap-1 shadow-2xs transition-colors"
            >
              <Sparkles className="w-3 h-3" />
              <span>Unlock All Pro</span>
            </button>
            <Link
              href="/pricing"
              className="h-7 px-2.5 rounded-lg bg-white border border-[#E9E2FF] text-[#17143F] hover:border-[#6941F5] text-[10.5px] font-semibold inline-flex items-center justify-center no-underline"
            >
              Plans
            </Link>
          </div>
        </div>
      )}

      {/* Thumbnail Grid */}
      {filteredBackgrounds.length === 0 ? (
        <div className="py-6 text-center rounded-xl border border-dashed border-[#E9E2FF] bg-[#FAF8FF] text-[11px] text-[#64748B]">
          No backgrounds matching &ldquo;{searchQuery}&rdquo;
        </div>
      ) : (
        <div className={`grid ${gridClassName}`}>
          {filteredBackgrounds.map((bg) => {
            const isApplied = backgroundPattern === bg.id && !previewBackgroundPattern;
            const isPreviewing = previewBackgroundPattern === bg.id;
            const isLocked = bg.isPro && !isPro;

            return (
              <button
                key={bg.id}
                type="button"
                data-testid={`bg-tile-${bg.id}`}
                onClick={() => handleSelectBackground(bg)}
                title={
                  isLocked
                    ? `${bg.name} (PRO) — Click to live-preview`
                    : `${bg.name} — ${bg.description}`
                }
                aria-label={bg.name}
                className="group text-left transition-all cursor-pointer flex flex-col bg-transparent border-none p-0 focus:outline-none"
              >
                {/* Clean Edge-to-Edge Miniature Swatch */}
                <div
                  className={`relative w-full aspect-[794/580] rounded-lg overflow-hidden border bg-white transition-all ${
                    isApplied
                      ? "border-[#6941F5] ring-2 ring-[#6941F5]/20 shadow-xs"
                      : isPreviewing
                      ? "border-amber-500 ring-2 ring-amber-400/25 shadow-xs"
                      : "border-[#E2E8F0] group-hover:border-[#6941F5]/55"
                  }`}
                >
                  <BackgroundThumbnail pattern={bg.id} />

                  {/* Selected / Previewing / Lock Overlay Badge */}
                  {isApplied && (
                    <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#6941F5] text-white flex items-center justify-center shadow-xs">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  )}

                  {isPreviewing && (
                    <span className="absolute top-1.5 right-1.5 px-1.5 py-0.2 rounded-full bg-amber-500 text-white text-[8px] font-extrabold uppercase tracking-wider inline-flex items-center gap-0.5 shadow-xs">
                      <Eye className="w-2 h-2" />
                      Preview
                    </span>
                  )}

                  {!isApplied && !isPreviewing && isLocked && (
                    <span
                      data-testid={`bg-pro-badge-${bg.id}`}
                      title="Pro Background"
                      aria-label="Pro"
                      className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-white/95 border border-[#FDE68A] shadow-2xs flex items-center justify-center"
                    >
                      <Crown className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]/30" />
                    </span>
                  )}

                  {!isApplied && !bg.isPro && (
                    <span
                      data-testid={`bg-free-badge-${bg.id}`}
                      className="absolute top-1.5 right-1.5 px-1.5 py-0.2 rounded-full bg-[#F0ECFF]/90 text-[#6941F5] text-[8px] font-bold uppercase tracking-wider"
                    >
                      FREE
                    </span>
                  )}
                </div>

                {/* Simple 1-Line Title */}
                <span
                  className={`mt-1 text-[10.5px] truncate px-0.5 leading-tight ${
                    isApplied
                      ? "font-bold text-[#6941F5]"
                      : isPreviewing
                      ? "font-bold text-amber-700"
                      : "font-medium text-[#334155]"
                  }`}
                >
                  {bg.name}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Existing Hyrevix Subscription & Payment Flow */}
      <QRPaymentModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        defaultPlanId="PRO_99"
        onSuccess={() => {
          refreshEntitlement();
          if (upgradeTargetBg) {
            setPreviewBackgroundPattern(undefined);
            setBackgroundPattern(upgradeTargetBg.id);
          }
          setShowUpgradeModal(false);
        }}
      />
    </div>
  );
}

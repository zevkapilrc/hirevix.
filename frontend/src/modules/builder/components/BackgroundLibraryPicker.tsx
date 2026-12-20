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
  Star,
  ShieldCheck,
  Sliders,
  AlertTriangle,
  Lock,
} from "lucide-react";
import {
  BACKGROUND_LIBRARY,
  BACKGROUND_CATEGORIES,
  FREE_BACKGROUND_IDS,
  PRO_BACKGROUND_IDS,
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

const PAPER_BG_SWATCHES = ["#FFFFFF", "#FAF7EE", "#FAF9F6", "#F4F5F7", "#F1F5F9", "#F7F3EE"];
const ACCENT_BG_SWATCHES = ["#174C3C", "#1E3A5F", "#1F2937", "#0F766E", "#6D001A", "#334155"];

export function BackgroundLibraryPicker({
  gridClassName = "grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-2.5",
}: BackgroundLibraryPickerProps) {
  const {
    backgroundPattern,
    setBackgroundPattern,
    previewBackgroundPattern,
    setPreviewBackgroundPattern,
    atsSafeMode,
    setAtsSafeMode,
    favoriteBackgroundIds,
    recentBackgroundIds,
    toggleFavoriteBackground,
    customBackgroundConfig,
    setCustomBackgroundConfig,
    resetCustomBackground,
  } = useTemplateEngineStore();

  const { isPro, refreshEntitlement } = useStudioEntitlement();

  const [activeCategory, setActiveCategory] = useState<
    BackgroundCategoryId | "favorites" | "recent"
  >("all");
  const [tierFilter, setTierFilter] = useState<"all" | "free" | "pro">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [upgradeTargetBg, setUpgradeTargetBg] = useState<BackgroundMetadata | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showCustomColors, setShowCustomColors] = useState(false);

  const activeMeta = useMemo(() => getBackgroundMeta(backgroundPattern), [backgroundPattern]);

  const filteredBackgrounds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BACKGROUND_LIBRARY.filter((bg) => {
      if (tierFilter === "free" && bg.isPro) return false;
      if (tierFilter === "pro" && !bg.isPro) return false;
      if (activeCategory === "favorites" && !favoriteBackgroundIds.includes(bg.id)) return false;
      if (activeCategory === "recent" && !recentBackgroundIds.includes(bg.id)) return false;
      if (
        activeCategory !== "all" &&
        activeCategory !== "favorites" &&
        activeCategory !== "recent" &&
        bg.category !== activeCategory
      ) {
        return false;
      }
      if (
        q &&
        !bg.name.toLowerCase().includes(q) &&
        !bg.categoryLabel.toLowerCase().includes(q) &&
        !bg.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, tierFilter, searchQuery, favoriteBackgroundIds, recentBackgroundIds]);

  const activePreviewMeta = previewBackgroundPattern
    ? getBackgroundMeta(previewBackgroundPattern)
    : null;

  const handleSelectBackground = (bg: BackgroundMetadata) => {
    if (!bg.isPro || isPro) {
      setPreviewBackgroundPattern(undefined);
      setBackgroundPattern(bg.id);
      if (atsSafeMode && !bg.isAtsSafe) {
        setAtsSafeMode(false);
      }
      setUpgradeTargetBg(null);
      return;
    }

    setPreviewBackgroundPattern(bg.id);
    setUpgradeTargetBg(bg);
  };

  const handleResetToPureWhite = () => {
    setPreviewBackgroundPattern(undefined);
    setBackgroundPattern("plain");
    resetCustomBackground();
    setUpgradeTargetBg(null);
  };

  return (
    <div className="space-y-2.5" data-testid="background-library-picker">
      {/* Header Row with Count + Tier Breakdown + Reset */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#28252D]">
            BACKGROUNDS ({BACKGROUND_LIBRARY.length})
          </span>
          <span className="text-[9px] font-mono text-[#716A6D] bg-[#F5F4F2] px-1.5 py-0.5 rounded">
            {FREE_BACKGROUND_IDS.length} Free · {PRO_BACKGROUND_IDS.length} Pro
          </span>
        </div>

        {(backgroundPattern !== "plain" ||
          previewBackgroundPattern ||
          Object.keys(customBackgroundConfig || {}).length > 0) && (
          <button
            type="button"
            data-testid="bg-reset-default-btn"
            onClick={handleResetToPureWhite}
            className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#174C3C] hover:text-[#28252D] bg-transparent border-none cursor-pointer p-0 shrink-0"
          >
            <RotateCcw className="w-2.5 h-2.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* ATS-Safe Mode Toggle */}
      <div className="p-2 rounded-xl bg-[#F8FAF9] border border-[#DCE6E2] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <ShieldCheck
            className={`w-3.5 h-3.5 shrink-0 ${
              atsSafeMode ? "text-[#174C3C]" : "text-[#716A6D]"
            }`}
          />
          <div className="min-w-0">
            <div className="text-[10.5px] font-bold text-[#28252D] leading-tight">
              ATS-Safe Paper Mode
            </div>
            <div className="text-[9.5px] text-[#716A6D] truncate">
              {atsSafeMode ? "Clean white paper enforced" : "Curated paper & accents active"}
            </div>
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={atsSafeMode}
          data-testid="ats-safe-bg-toggle"
          onClick={() => setAtsSafeMode(!atsSafeMode)}
          className={`w-8 h-4.5 rounded-full transition-colors p-0.5 cursor-pointer border-none shrink-0 ${
            atsSafeMode ? "bg-[#174C3C]" : "bg-[#D1D5DB]"
          }`}
        >
          <span
            className={`block w-3.5 h-3.5 rounded-full bg-white shadow-2xs transition-transform ${
              atsSafeMode ? "translate-x-3.5" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {!atsSafeMode && !activeMeta.isAtsSafe && backgroundPattern !== "plain" && (
        <div className="px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200/80 flex items-center gap-1.5 text-[10px] text-amber-900">
          <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
          <span>Visual grid/sidebar active — use Clean White for strict ATS uploads.</span>
        </div>
      )}

      {/* Search + Free/Pro Quick Filter */}
      <div className="flex items-center gap-1.5">
        <div className="relative flex-1 min-w-0">
          <Search className="w-3 h-3 text-[#716A6D] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${BACKGROUND_LIBRARY.length} curated backgrounds...`}
            data-testid="bg-search-input"
            className="w-full h-7 pl-7 pr-6 text-[11px] font-medium text-[#28252D] bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#174C3C] placeholder:text-[#9CA3AF]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#716A6D] hover:text-[#28252D] bg-transparent border-none cursor-pointer p-0.5"
              aria-label="Clear search"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="inline-flex rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] p-0.5 shrink-0">
          {(["all", "free", "pro"] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              data-testid={`bg-tier-${tier}`}
              onClick={() => setTierFilter(tier)}
              className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold uppercase cursor-pointer border-none transition-colors ${
                tierFilter === tier
                  ? "bg-[#174C3C] text-white"
                  : "bg-transparent text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills */}
      <div
        data-lenis-prevent="true"
        className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5"
      >
        <button
          type="button"
          onClick={() => setActiveCategory("favorites")}
          className={`px-2 py-0.5 rounded-md text-[10px] font-semibold whitespace-nowrap transition-all cursor-pointer border shrink-0 inline-flex items-center gap-1 ${
            activeCategory === "favorites"
              ? "bg-[#174C3C] text-white border-[#174C3C]"
              : "bg-[#FFFFFF] text-[#716A6D] border-[#E5E7EB] hover:text-[#28252D]"
          }`}
        >
          <Star className="w-2.5 h-2.5" />
          <span>Saved</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveCategory("recent")}
          className={`px-2 py-0.5 rounded-md text-[10px] font-semibold whitespace-nowrap transition-all cursor-pointer border shrink-0 ${
            activeCategory === "recent"
              ? "bg-[#174C3C] text-white border-[#174C3C]"
              : "bg-[#FFFFFF] text-[#716A6D] border-[#E5E7EB] hover:text-[#28252D]"
          }`}
        >
          Recent
        </button>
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
                  ? "bg-[#174C3C] text-white border-[#174C3C]"
                  : "bg-[#FFFFFF] text-[#716A6D] border-[#E5E7EB] hover:text-[#28252D]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Pro Preview / Upgrade Banner for Free Users */}
      {!isPro && (previewBackgroundPattern || upgradeTargetBg) && (
        <div
          data-testid="bg-pro-upgrade-prompt"
          className="p-2.5 rounded-xl bg-[#F2F7F5] border border-[#174C3C]/25 space-y-2 text-left"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-[#174C3C] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Crown className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold text-[#111827] leading-tight">
                  Previewing &ldquo;{activePreviewMeta?.name || upgradeTargetBg?.name}&rdquo;
                </div>
                <p className="text-[10px] text-[#4B5563] leading-snug mt-0.5 m-0">
                  Locked Pro background preview. Upgrade to Hirevix Pro to apply &amp; export.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setPreviewBackgroundPattern(undefined);
                setUpgradeTargetBg(null);
              }}
              className="text-[#6B7280] hover:text-[#111827] bg-transparent border-none cursor-pointer p-0.5 shrink-0"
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
              className="flex-1 h-7 px-2.5 rounded-lg bg-[#174C3C] hover:bg-[#113A2D] text-white text-[10.5px] font-bold border-none cursor-pointer inline-flex items-center justify-center gap-1 shadow-2xs transition-colors"
            >
              <Sparkles className="w-3 h-3" />
              <span>Unlock Pro Backgrounds</span>
            </button>
            <Link
              href="/pricing"
              className="h-7 px-2.5 rounded-lg bg-[#FFFFFF] border border-[#D1D5DB] text-[#111827] hover:border-[#174C3C] text-[10.5px] font-semibold inline-flex items-center justify-center no-underline"
            >
              Plans
            </Link>
          </div>
        </div>
      )}

      {/* Curated Thumbnail Grid */}
      {filteredBackgrounds.length === 0 ? (
        <div className="py-6 text-center rounded-xl border border-dashed border-[#E5E7EB] bg-[#FFFFFF] text-[11px] text-[#716A6D]">
          No backgrounds matching current filters
        </div>
      ) : (
        <div className={`grid ${gridClassName}`}>
          {filteredBackgrounds.map((bg) => {
            const isApplied = backgroundPattern === bg.id && !previewBackgroundPattern;
            const isPreviewing = previewBackgroundPattern === bg.id;
            const isLocked = bg.isPro && !isPro;
            const isFav = favoriteBackgroundIds.includes(bg.id);

            return (
              <div key={bg.id} className="group flex flex-col relative">
                <button
                  type="button"
                  data-testid={`bg-tile-${bg.id}`}
                  onClick={() => handleSelectBackground(bg)}
                  onMouseEnter={() => {
                    if (!bg.isPro || isPro) setPreviewBackgroundPattern(bg.id);
                  }}
                  onMouseLeave={() => {
                    if (!bg.isPro || isPro) setPreviewBackgroundPattern(undefined);
                  }}
                  title={
                    isLocked
                      ? `${bg.name} (${bg.categoryLabel} · Pro) — Click to preview`
                      : `${bg.name} (${bg.categoryLabel}) — ${bg.description}`
                  }
                  aria-label={bg.name}
                  className="text-left transition-all cursor-pointer flex flex-col bg-transparent border-none p-0 focus:outline-none w-full"
                >
                  {/* Crisp Miniature A4 Paper Preview */}
                  <div
                    className={`relative w-full aspect-[794/580] rounded-lg overflow-hidden border bg-[#FFFFFF] transition-all ${
                      isApplied
                        ? "border-[#174C3C] ring-2 ring-[#174C3C]/20 shadow-xs"
                        : isPreviewing
                        ? "border-amber-500 ring-2 ring-amber-400/25 shadow-xs"
                        : "border-[#E5E7EB] group-hover:border-[#174C3C]/55"
                    }`}
                  >
                    <BackgroundThumbnail pattern={bg.id} />

                    {isApplied && (
                      <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#174C3C] text-white flex items-center justify-center shadow-xs">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}

                    {isPreviewing && (
                      <span className="absolute top-1.5 right-1.5 px-1.5 py-0.2 rounded-full bg-amber-500 text-white text-[8px] font-extrabold uppercase tracking-wider inline-flex items-center gap-0.5 shadow-xs">
                        <Eye className="w-2 h-2" />
                        Preview
                      </span>
                    )}

                    {!isApplied && !isPreviewing && bg.isPro && (
                      <span
                        data-testid={`bg-pro-badge-${bg.id}`}
                        title={isLocked ? "Pro Background (Locked)" : "Pro Background"}
                        aria-label="Pro"
                        className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-[#111827]/90 text-amber-300 text-[8px] font-bold uppercase tracking-wider shadow-2xs inline-flex items-center gap-0.5"
                      >
                        {isLocked ? <Lock className="w-2 h-2" /> : <Crown className="w-2 h-2" />}
                        <span>PRO</span>
                      </span>
                    )}

                    {!isApplied && !isPreviewing && !bg.isPro && (
                      <span
                        data-testid={`bg-free-badge-${bg.id}`}
                        className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-[#EAF2EF] text-[#174C3C] text-[8px] font-bold uppercase tracking-wider"
                      >
                        FREE
                      </span>
                    )}
                  </div>

                  {/* Name & Category Subtitle */}
                  <span
                    className={`mt-1 text-[10.5px] truncate px-0.5 pr-4 leading-tight ${
                      isApplied || isPreviewing
                        ? "font-bold text-[#174C3C]"
                        : "font-semibold text-[#1F2937]"
                    }`}
                  >
                    {bg.name}
                  </span>
                  <span className="text-[9px] text-[#6B7280] truncate px-0.5 leading-tight">
                    {bg.categoryLabel}
                  </span>
                </button>

                {/* Favorite Star Toggle */}
                <button
                  type="button"
                  onClick={() => toggleFavoriteBackground(bg.id)}
                  aria-label={isFav ? `Remove ${bg.name} from favorites` : `Favorite ${bg.name}`}
                  className="absolute bottom-2.5 right-0 p-0.5 rounded bg-transparent border-none cursor-pointer text-[#9CA3AF] hover:text-amber-500"
                >
                  <Star className={`w-2.5 h-2.5 ${isFav ? "fill-amber-400 text-amber-500" : ""}`} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Custom Paper Surface & Trim Tints */}
      <div className="pt-1.5 border-t border-[#E5E7EB]">
        <button
          type="button"
          data-testid="toggle-custom-bg-colors"
          onClick={() => setShowCustomColors((p) => !p)}
          className="w-full py-1 flex items-center justify-between text-left bg-transparent border-none cursor-pointer text-[10.5px] font-bold text-[#28252D]"
        >
          <span className="inline-flex items-center gap-1.5">
            <Sliders className="w-3 h-3 text-[#174C3C]" />
            <span>Custom Paper &amp; Surface Tints</span>
          </span>
          <span className="text-[9.5px] text-[#174C3C] font-semibold">
            {showCustomColors ? "Hide" : "Tune"}
          </span>
        </button>

        {showCustomColors && (
          <div className="mt-2 p-2.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-2.5">
            <div>
              <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#4B5563] mb-1">
                Paper Surface
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PAPER_BG_SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setCustomBackgroundConfig({ pageBg: hex })}
                    title={hex}
                    className={`w-5 h-5 rounded-md border cursor-pointer ${
                      customBackgroundConfig?.pageBg === hex
                        ? "border-[#174C3C] ring-2 ring-[#174C3C]/25"
                        : "border-[#D1D5DB]"
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#4B5563] mb-1">
                Accent Trim Surface
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ACCENT_BG_SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() =>
                      setCustomBackgroundConfig({ headerBg: hex, borderColor: hex })
                    }
                    title={hex}
                    className={`w-5 h-5 rounded-md border cursor-pointer ${
                      customBackgroundConfig?.headerBg === hex
                        ? "border-[#111827] ring-2 ring-[#174C3C]/25"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-[9.5px] font-bold text-[#4B5563]">
                <span>Accent Contrast</span>
                <span>{customBackgroundConfig?.intensity ?? 100}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={100}
                value={customBackgroundConfig?.intensity ?? 100}
                onChange={(e) =>
                  setCustomBackgroundConfig({ intensity: Number(e.target.value) })
                }
                className="w-full accent-[#174C3C] cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>

      {/* Existing Hirevix Subscription & Payment Flow */}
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

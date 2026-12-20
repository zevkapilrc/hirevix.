"use client";

import React from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { cn } from "@/src/lib/utils";

const Velaris = dynamic(() => import("@/components/ui/velaris"), { ssr: false });

interface RibbonStroke {
  d: string;
  width: number;
  role: "slate" | "sage" | "gold";
}

const RIBBON_PRESETS: RibbonStroke[][] = [
  // Preset 0: Reference-inspired open asymmetric loop (left crown curl + lower-left counter-loop + right edge arc)
  [
    {
      d: "M 510 -90 C 565 135, 395 290, 255 260 C 125 232, 115 90, 255 72 C 405 52, 425 260, 325 405 C 240 528, 535 545, 785 415 C 1020 292, 1265 215, 1540 270",
      width: 74,
      role: "slate",
    },
    {
      d: "M -90 435 C 125 405, 305 525, 250 630 C 200 725, 65 695, 85 575 C 110 425, 355 445, 585 575 C 765 678, 935 745, 1055 815",
      width: 66,
      role: "sage",
    },
    {
      d: "M 1530 415 C 1345 442, 1215 575, 1285 668 C 1345 748, 1485 725, 1545 632",
      width: 62,
      role: "gold",
    },
  ],
  // Preset 1: Mirrored diagonal curl (upper-right spiral sweep + bottom-right counter-loop + left frame arc)
  [
    {
      d: "M 940 -85 C 885 135, 1055 290, 1195 260 C 1325 232, 1335 90, 1195 72 C 1045 52, 1025 260, 1125 405 C 1210 528, 915 545, 665 415 C 430 292, 185 215, -90 270",
      width: 72,
      role: "slate",
    },
    {
      d: "M 1530 445 C 1315 415, 1135 535, 1190 640 C 1240 735, 1375 705, 1355 585 C 1330 435, 1085 455, 855 585 C 675 688, 505 755, 385 820",
      width: 64,
      role: "sage",
    },
    {
      d: "M -90 420 C 95 448, 225 578, 155 670 C 95 748, -45 725, -105 632",
      width: 60,
      role: "gold",
    },
  ],
  // Preset 2: Grand flowing horizon loop + ascending right ribbon
  [
    {
      d: "M -90 205 C 145 145, 330 190, 315 305 C 300 418, 155 410, 175 290 C 198 152, 465 130, 745 265 C 1025 400, 1275 430, 1535 320",
      width: 72,
      role: "slate",
    },
    {
      d: "M 1140 810 C 1095 595, 1215 470, 1315 510 C 1410 548, 1375 675, 1245 645 C 1095 610, 1065 375, 1185 165 C 1255 42, 1335 -35, 1410 -90",
      width: 66,
      role: "sage",
    },
    {
      d: "M 595 -85 C 660 65, 815 110, 915 45 C 995 -8, 990 -65, 955 -100",
      width: 58,
      role: "gold",
    },
  ],
  // Preset 3: Elevated arch + sweeping left S-loop
  [
    {
      d: "M 1530 165 C 1295 110, 1110 160, 1125 275 C 1140 388, 1285 380, 1265 260 C 1242 122, 975 105, 695 245 C 415 385, 165 425, -95 315",
      width: 70,
      role: "slate",
    },
    {
      d: "M 285 815 C 330 595, 210 470, 110 510 C 15 548, 50 675, 180 645 C 330 610, 360 375, 240 165 C 170 42, 90 -35, 15 -90",
      width: 64,
      role: "sage",
    },
    {
      d: "M 730 815 C 835 675, 1030 645, 1175 735 C 1265 790, 1365 815, 1495 795",
      width: 58,
      role: "gold",
    },
  ],
  // Preset 4: Twin interlaced lateral loops ideal for panoramic hero cards & inner page banners
  [
    {
      d: "M -90 135 C 130 95, 285 155, 255 255 C 228 345, 105 320, 135 220 C 170 105, 435 120, 690 250 C 965 390, 1240 375, 1535 210",
      width: 68,
      role: "slate",
    },
    {
      d: "M 1535 565 C 1315 615, 1145 555, 1175 455 C 1202 365, 1325 390, 1295 490 C 1260 605, 995 590, 740 460 C 465 320, 190 335, -95 500",
      width: 64,
      role: "sage",
    },
    {
      d: "M 710 -80 C 745 55, 865 110, 945 50 C 1015 -2, 995 -65, 955 -95",
      width: 56,
      role: "gold",
    },
  ],
  // Preset 5: Sweeping right-crown coil with low sweeping horizon wave
  [
    {
      d: "M 1535 120 C 1350 75, 1185 115, 1165 215 C 1145 315, 1280 345, 1320 245 C 1365 135, 1160 65, 910 190 C 660 315, 390 480, -95 450",
      width: 72,
      role: "slate",
    },
    {
      d: "M -90 190 C 110 230, 260 155, 220 55 C 185 -35, 55 -55, -75 20",
      width: 62,
      role: "sage",
    },
    {
      d: "M 920 805 C 985 650, 1155 595, 1285 675 C 1375 730, 1465 755, 1545 730",
      width: 60,
      role: "gold",
    },
  ],
  // Preset 6: Soft upper-center loop descending gracefully toward bottom-right
  [
    {
      d: "M 360 -95 C 420 75, 585 145, 680 80 C 765 22, 745 -75, 625 -85 C 485 -98, 435 115, 565 265 C 710 432, 1085 455, 1535 370",
      width: 70,
      role: "slate",
    },
    {
      d: "M -95 570 C 105 510, 285 575, 265 675 C 248 760, 120 765, 100 660 C 78 545, 285 495, 495 585 C 665 658, 825 740, 965 815",
      width: 64,
      role: "sage",
    },
    {
      d: "M 1495 520 C 1355 555, 1270 660, 1335 745 C 1385 810, 1495 810, 1550 740",
      width: 58,
      role: "gold",
    },
  ],
];

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

interface HeroRibbonLayerProps {
  variant?: "light" | "dark";
  subtle?: boolean;
  opacity?: number;
  seed?: string | number;
  className?: string;
}

function HeroRibbonLayer({
  variant = "light",
  subtle = false,
  opacity,
  seed,
  className,
}: HeroRibbonLayerProps) {
  const pathname = usePathname() || "/";
  const presetIndex =
    seed !== undefined
      ? typeof seed === "number"
        ? Math.abs(seed) % RIBBON_PRESETS.length
        : hashSeed(seed) % RIBBON_PRESETS.length
      : pathname === "/"
      ? 0
      : hashSeed(pathname) % RIBBON_PRESETS.length;

  const strokes = RIBBON_PRESETS[presetIndex] ?? RIBBON_PRESETS[0];
  const isDark = variant === "dark";

  // Calibrated above-Velaris / below-text palette:
  // Harmonizes Hirevix Royal Purple & Lavender with warm Gold silk highlights.
  const palette = isDark
    ? {
        slate: { color: "#A78BFA", opacity: subtle ? 0.14 : 0.22 },
        sage: { color: "#F5C542", opacity: subtle ? 0.1 : 0.16 },
        gold: { color: "#DDD6FE", opacity: subtle ? 0.12 : 0.18 },
      }
    : {
        slate: { color: "#6D44B8", opacity: subtle ? 0.13 : 0.19 },
        sage: { color: "#8B5CF6", opacity: subtle ? 0.11 : 0.17 },
        gold: { color: "#D4A017", opacity: subtle ? 0.1 : 0.16 },
      };

  const scaleFactor =
    typeof opacity === "number"
      ? Math.max(0.05, Math.min(0.4, opacity)) / 0.125
      : 1;

  return (
    <div
      aria-hidden="true"
      data-testid="hero-ribbon-overlay"
      data-ribbon-preset={presetIndex}
      className={cn(
        "pointer-events-none select-none absolute inset-0 z-[1] overflow-hidden",
        className
      )}
    >
      {/* Mobile-dedicated portrait curve ribbons (never cropped by xMidYMid slice) */}
      <svg
        viewBox="0 0 390 680"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block sm:hidden"
      >
        <path
          d="M -30 95 C 95 25, 225 65, 200 165 C 178 250, 72 245, 95 155 C 125 45, 315 80, 425 220"
          stroke={palette.slate.color}
          strokeWidth={34}
          strokeOpacity={Number(Math.min(0.32, palette.slate.opacity * 1.45).toFixed(3))}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 420 355 C 290 305, 165 375, 195 465 C 222 545, 325 520, 295 435 C 260 335, 85 370, -35 510"
          stroke={palette.sage.color}
          strokeWidth={30}
          strokeOpacity={Number(Math.min(0.28, palette.sage.opacity * 1.4).toFixed(3))}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M -25 585 C 85 525, 210 565, 285 660"
          stroke={palette.gold.color}
          strokeWidth={24}
          strokeOpacity={Number(Math.min(0.28, palette.gold.opacity * 1.45).toFixed(3))}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Desktop landscape silk ribbons */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full hidden sm:block"
      >
        {strokes.map((stroke, idx) => {
          const token = palette[stroke.role];
          return (
            <path
              key={idx}
              d={stroke.d}
              stroke={token.color}
              strokeWidth={stroke.width}
              strokeOpacity={Number((token.opacity * scaleFactor).toFixed(3))}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
      </svg>
    </div>
  );
}

export interface HeroPatternOverlayProps {
  className?: string;
  opacity?: number;
  mask?: boolean;
  variant?: "auto" | "light" | "dark";
  pattern?: "luxury" | "dots" | "blueprint" | "mesh";
  seed?: string | number;
}

export function HeroPatternOverlay({
  className,
  opacity,
  variant = "auto",
  seed,
}: HeroPatternOverlayProps) {
  const isDark = variant === "dark";

  return (
    <HeroRibbonLayer
      variant={isDark ? "dark" : "light"}
      opacity={opacity}
      seed={seed}
      className={className}
    />
  );
}

export interface HomeHeroBackdropProps {
  className?: string;
  opacity?: number;
  variant?: "auto" | "light" | "dark";
  mode?: "mesh" | "checker" | "blueprint" | "subtle";
  seed?: string | number;
}

/**
 * Calibrated Hirevix Velaris WebGL Gradient Backdrop (Royal Muted Purple + Butter Cream)
 * paired with a subtle organic architectural ribbon overlay above the gradient and below foreground text.
 */
export function HomeHeroBackdrop({
  className,
  opacity,
  variant = "auto",
  mode = "mesh",
  seed,
}: HomeHeroBackdropProps) {
  const isDark = variant === "dark";
  const isSubtle = mode === "subtle";
  const effectiveSeed = seed !== undefined ? `${mode}-${seed}` : mode !== "mesh" ? mode : undefined;

  if (isDark) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none select-none absolute inset-0 z-0 overflow-hidden bg-[#1E1136]",
          className
        )}
      >
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(circle at 18% 25%, rgba(109, 68, 184, 0.72), transparent 52%), radial-gradient(circle at 82% 20%, rgba(139, 92, 246, 0.58), transparent 48%), radial-gradient(circle at 52% 85%, rgba(76, 29, 149, 0.68), transparent 55%), radial-gradient(circle at 78% 78%, rgba(245, 197, 66, 0.28), transparent 42%)",
          }}
        />
        <Velaris
          bg="#1E1136"
          colors={["#6D44B8", "#8B5CF6", "#4C1D95", "#F5C542"]}
          speed={2.6}
          grain={0.2}
          vignette={0.85}
          glow={0.34}
          height="100%"
          className="w-full h-full"
        />
        <HeroRibbonLayer
          variant="dark"
          subtle={isSubtle}
          opacity={opacity}
          seed={effectiveSeed}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none absolute inset-0 z-0 overflow-hidden",
        isSubtle ? "bg-[#F6F1FC]" : "bg-[#EFE6FA]",
        className
      )}
    >
      {/* Instant Mobile + Desktop 75% Royal Purple + 25% Warm Gold/Cream Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 12% 18%, rgba(109, 68, 184, 0.36), transparent 52%), radial-gradient(circle at 88% 16%, rgba(139, 92, 246, 0.30), transparent 50%), radial-gradient(circle at 48% 82%, rgba(167, 139, 250, 0.28), transparent 54%), radial-gradient(circle at 86% 84%, rgba(245, 197, 66, 0.28), transparent 44%)",
        }}
      />
      {/* Crisp Architectural Dot-Grid Pattern (Always visible on mobile & desktop even without WebGL) */}
      <div
        className="absolute inset-0 opacity-75 sm:opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgba(109, 68, 184, 0.24) 1.2px, transparent 1.2px)",
          backgroundSize: "20px 20px",
        }}
      />
      <Velaris
        bg={isSubtle ? "#F6F1FC" : "#EFE6FA"}
        colors={
          isSubtle
            ? ["#D8C5F5", "#C4B5FD", "#E9D5FF", "#FEF3C7"]
            : ["#BFA2F2", "#A78BFA", "#C084FC", "#FDE68A"]
        }
        speed={2.4}
        grain={isSubtle ? 0.14 : 0.18}
        vignette={0.0}
        glow={0.18}
        height="100%"
        className="w-full h-full opacity-75"
      />
      {/* Light readability veil only on desktop so mobile pattern stays crisp & visible */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0",
          isSubtle ? "bg-white/20 sm:bg-white/38" : "bg-white/10 sm:bg-white/28"
        )}
      />
      <HeroRibbonLayer
        variant="light"
        subtle={isSubtle}
        opacity={opacity}
        seed={effectiveSeed}
      />
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-16 bg-gradient-to-t to-transparent",
          isSubtle ? "from-[#FAF8F5]/85" : "from-[#F7F5F2]/90"
        )}
      />
    </div>
  );
}

export default HeroPatternOverlay;

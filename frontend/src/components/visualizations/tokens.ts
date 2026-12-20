/**
 * HIREVIX — Visualization Design System Tokens & Pure Computation Helpers
 *
 * Brand identity: Deep Emerald (#5F4A8B) paired with semantic supporting
 * colors (Slate Cobalt, Verdigris Teal, Brushed Amber, Crimson Rose).
 * Permanent typography roles enforced across chart headers, KPI numerals,
 * axes, tooltips, and technical micro-labels.
 */

export const HIREVIX_VIZ_PALETTE = {
  primary: "#5F4A8B", // Deep Emerald (Primary series & emphasis)
  primaryHover: "#113A2E",
  primaryTint: "#ECF4F1",
  primaryBorder: "#C5DBD2",

  cobalt: "#2B5B84", // Slate Cobalt (Secondary / Benchmark / Comparison series)
  cobaltTint: "#EEF4F9",

  teal: "#0F766E", // Verdigris Teal (Positive / Developing-Strong)
  tealTint: "#ECFDFB",

  emeraldBright: "#15803D", // Forest Green (Verified Positive)
  emeraldMint: "#2A7B62",

  amber: "#B45309", // Brushed Amber (Warning / Moderate / Partial)
  amberSoft: "#D4A964",
  amberTint: "#FEF7EC",
  amberBorder: "#F3D9B1",

  crimson: "#B42318", // Crimson Rose (Critical / Missing / Negative)
  crimsonTint: "#FEF2F2",
  crimsonBorder: "#FECACA",

  ink: "#28252D", // Charcoal Primary
  inkSecondary: "#575163",
  inkMuted: "#7E778B",

  surface: "#FFFFFF",
  surfaceSubtle: "#F7FAF9",
  border: "#E6E1EC",
  borderSubtle: "#E5EEEC",
  grid: "#E5EEEC",
  track: "#E6E1EC",
} as const;

export const HIREVIX_SERIES_COLORS = [
  HIREVIX_VIZ_PALETTE.primary, // #5F4A8B Deep Emerald
  HIREVIX_VIZ_PALETTE.cobalt, // #2B5B84 Slate Cobalt
  HIREVIX_VIZ_PALETTE.teal, // #0F766E Verdigris Teal
  HIREVIX_VIZ_PALETTE.amberSoft, // #D4A964 Brushed Amber
  HIREVIX_VIZ_PALETTE.inkMuted, // #7E778B Muted Sage Slate
  HIREVIX_VIZ_PALETTE.crimson, // #B42318 Crimson Rose
] as const;

export type ScoreTier = "excellent" | "good" | "moderate" | "critical";

export interface ScoreTierMeta {
  tier: ScoreTier;
  label: string;
  shortLabel: string;
  color: string;
  bg: string;
  border: string;
  textColor: string;
}

export function clampScore(value: number, maxScore = 100): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  const safeMax = typeof maxScore === "number" && Number.isFinite(maxScore) && maxScore > 0 ? maxScore : 100;
  return Math.max(0, Math.min(value, safeMax));
}

export function toPercentage(value: number, maxScore = 100): number {
  const safeMax = typeof maxScore === "number" && Number.isFinite(maxScore) && maxScore > 0 ? maxScore : 100;
  const clamped = clampScore(value, safeMax);
  return Math.round((clamped / safeMax) * 100);
}

export function getScoreTier(score: number, maxScore = 100): ScoreTierMeta {
  const pct = toPercentage(score, maxScore);
  if (pct >= 80) {
    return {
      tier: "excellent",
      label: "Strong Match",
      shortLabel: "Strong",
      color: HIREVIX_VIZ_PALETTE.primary,
      bg: HIREVIX_VIZ_PALETTE.primaryTint,
      border: HIREVIX_VIZ_PALETTE.primaryBorder,
      textColor: HIREVIX_VIZ_PALETTE.primary,
    };
  }
  if (pct >= 60) {
    return {
      tier: "good",
      label: "Competitive",
      shortLabel: "Competitive",
      color: HIREVIX_VIZ_PALETTE.teal,
      bg: HIREVIX_VIZ_PALETTE.tealTint,
      border: "#BAE6E0",
      textColor: HIREVIX_VIZ_PALETTE.teal,
    };
  }
  if (pct >= 40) {
    return {
      tier: "moderate",
      label: "Developing",
      shortLabel: "Developing",
      color: HIREVIX_VIZ_PALETTE.amber,
      bg: HIREVIX_VIZ_PALETTE.amberTint,
      border: HIREVIX_VIZ_PALETTE.amberBorder,
      textColor: HIREVIX_VIZ_PALETTE.amber,
    };
  }
  return {
    tier: "critical",
    label: "Needs Work",
    shortLabel: "Needs Work",
    color: HIREVIX_VIZ_PALETTE.crimson,
    bg: HIREVIX_VIZ_PALETTE.crimsonTint,
    border: HIREVIX_VIZ_PALETTE.crimsonBorder,
    textColor: HIREVIX_VIZ_PALETTE.crimson,
  };
}

export interface ArcGeometry {
  radius: number;
  circumference: number;
  arcLength: number;
  gapLength: number;
  percentage: number;
  dashOffset: number;
}

export function computeArcGeometry(
  dimension: number,
  strokeWidth: number,
  score: number,
  maxScore = 100,
  arcFraction = 1
): ArcGeometry {
  const safeDim = Math.max(24, dimension);
  const safeStroke = Math.max(2, Math.min(strokeWidth, safeDim / 4));
  const safeFraction = Math.max(0.25, Math.min(1, arcFraction));
  const radius = (safeDim - safeStroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * safeFraction;
  const gapLength = circumference - arcLength;
  const percentage = toPercentage(score, maxScore);
  const ratio = percentage / 100;
  const dashOffset = arcLength * (1 - ratio);

  return {
    radius,
    circumference,
    arcLength,
    gapLength,
    percentage,
    dashOffset,
  };
}

export interface DonutSliceInput {
  label: string;
  value: number;
  color?: string;
}

export interface DonutSegmentComputed {
  label: string;
  value: number;
  percentage: number;
  color: string;
  dashLength: number;
  dashOffset: number;
}

export function computeDonutSegments(
  slices: DonutSliceInput[],
  circumference: number
): { total: number; segments: DonutSegmentComputed[] } {
  const safeSlices = (slices || []).map((s, idx) => ({
    label: s.label,
    value: typeof s.value === "number" && Number.isFinite(s.value) && s.value > 0 ? s.value : 0,
    color: s.color || HIREVIX_SERIES_COLORS[idx % HIREVIX_SERIES_COLORS.length],
  }));

  const total = safeSlices.reduce((acc, s) => acc + s.value, 0);
  if (total <= 0) {
    return {
      total: 0,
      segments: safeSlices.map((s) => ({
        label: s.label,
        value: 0,
        percentage: 0,
        color: s.color,
        dashLength: 0,
        dashOffset: 0,
      })),
    };
  }

  let accumulatedRatio = 0;
  const segments: DonutSegmentComputed[] = safeSlices.map((s) => {
    const ratio = s.value / total;
    const percentage = Math.round(ratio * 100);
    const dashLength = ratio * circumference;
    const dashOffset = -(accumulatedRatio * circumference);
    accumulatedRatio += ratio;

    return {
      label: s.label,
      value: s.value,
      percentage,
      color: s.color,
      dashLength,
      dashOffset,
    };
  });

  return { total, segments };
}

export function computeSeriesMax(values: number[], minimumFloor = 1): number {
  const valid = (values || []).filter((v) => typeof v === "number" && Number.isFinite(v) && v >= 0);
  if (valid.length === 0) return minimumFloor;
  const rawMax = Math.max(minimumFloor, ...valid);
  if (rawMax <= 10) return Math.ceil(rawMax);
  if (rawMax <= 100) return Math.min(100, Math.ceil(rawMax / 10) * 10);
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawMax)));
  return Math.ceil((rawMax * 1.12) / magnitude) * magnitude;
}

import {
  DesignFontSizeStep,
  DesignSettings,
  TemplateFont,
  ColumnLayoutVariant,
  BackgroundPatternId,
  SignaturePosition,
} from "@/src/modules/templates/types/template-types";

export const MARGIN_MIN_LEVEL = 1;
export const MARGIN_MAX_LEVEL = 9;
export const SPACING_MIN_LEVEL = 1;
export const SPACING_MAX_LEVEL = 7;
export const LINE_HEIGHT_MIN = 1.1;
export const LINE_HEIGHT_MAX = 1.7;

export const FONT_SIZE_STEPS: readonly {
  step: DesignFontSizeStep;
  pt: number;
  label: string;
}[] = [
  { step: "XS", pt: 9, label: "9pt" },
  { step: "S", pt: 9.75, label: "9.8pt" },
  { step: "M", pt: 10.5, label: "10.5pt" },
  { step: "L", pt: 11.25, label: "11.3pt" },
  { step: "XL", pt: 12, label: "12pt" },
] as const;

export const DESIGN_COLOR_SWATCHES: readonly {
  id: string;
  color: string;
  label: string;
}[] = [
  { id: "hyrevix-navy", color: "#102844", label: "Hyrevix Navy" },
  { id: "emerald", color: "#174C3C", label: "Deep Emerald" },
  { id: "royal-blue", color: "#1D4ED8", label: "Royal Blue" },
  { id: "slate", color: "#334155", label: "Executive Slate" },
  { id: "charcoal", color: "#18181B", label: "Classic Charcoal" },
  { id: "teal", color: "#0F766E", label: "Ocean Teal" },
  { id: "burgundy", color: "#881337", label: "Editorial Burgundy" },
  { id: "amber", color: "#B45309", label: "Warm Ochre" },
  { id: "indigo", color: "#3730A3", label: "Deep Indigo" },
  { id: "plum", color: "#6D28D9", label: "Studio Plum" },
] as const;

export function marginLevelToMm(level: number): number {
  const clamped = Math.max(MARGIN_MIN_LEVEL, Math.min(MARGIN_MAX_LEVEL, Math.round(level)));
  return 6 + clamped * 2; // 1 -> 8mm, 9 -> 24mm
}

export function fontSizeStepToPt(step: DesignFontSizeStep): number {
  const found = FONT_SIZE_STEPS.find((item) => item.step === step);
  return found ? found.pt : 10.5;
}

export function normalizeHexColor(raw: string): string | null {
  const trimmed = raw.trim();
  const withHash = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
  if (/^#[0-9A-Fa-f]{6}$/.test(withHash)) {
    return withHash.toUpperCase();
  }
  if (/^#[0-9A-Fa-f]{3}$/.test(withHash)) {
    const r = withHash[1];
    const g = withHash[2];
    const b = withHash[3];
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return null;
}

export function getRelativeLuminance(hex: string): number {
  const normalized = normalizeHexColor(hex);
  if (!normalized) return 1;
  const r = parseInt(normalized.slice(1, 3), 16) / 255;
  const g = parseInt(normalized.slice(3, 5), 16) / 255;
  const b = parseInt(normalized.slice(5, 7), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getContrastRatio(fgHex: string, bgHex = "#FFFFFF"): number {
  const l1 = getRelativeLuminance(fgHex);
  const l2 = getRelativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function isLowContrastAccent(hex: string, bgHex = "#FFFFFF"): boolean {
  return getContrastRatio(hex, bgHex) < 4.5;
}

export interface StoreDesignSlice {
  marginLevel: number;
  spacingLevel: number;
  customColor?: string;
  font: TemplateFont;
  fontSizeStep: DesignFontSizeStep;
  bodyFontSizePt: number;
  lineHeightValue: number;
  columnLayout: ColumnLayoutVariant;
  backgroundPattern: BackgroundPatternId;
  atsSafeMode: boolean;
  signatureType: "none" | "drawn" | "typed" | "uploaded";
  signatureUrl?: string;
  signatureWidthPx: number;
  signaturePosition: SignaturePosition;
  showWatermark: boolean;
}

export function buildDesignSettingsFromStore(slice: StoreDesignSlice): DesignSettings {
  return {
    marginLevel: slice.marginLevel,
    marginMm: marginLevelToMm(slice.marginLevel),
    sectionSpacing: slice.spacingLevel,
    accentColor: slice.customColor || "#102844",
    fontFamily: slice.font,
    fontSizeStep: slice.fontSizeStep,
    bodyFontSizePt: slice.bodyFontSizePt,
    lineHeight: slice.lineHeightValue,
    columnLayout: slice.columnLayout,
    backgroundPattern: slice.backgroundPattern,
    atsSafeMode: slice.atsSafeMode,
    signatureType: slice.signatureType,
    signatureUrl: slice.signatureUrl,
    signatureWidthPx: slice.signatureWidthPx,
    signaturePosition: slice.signaturePosition,
    showBranding: slice.showWatermark,
  };
}

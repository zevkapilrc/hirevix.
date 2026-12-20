import { BackgroundPatternId } from "../types/template-types";

export type BackgroundCategoryId =
  | "all"
  | "neutral"
  | "accent"
  | "editorial"
  | "corporate"
  | "technical"
  | "academic";

export interface BackgroundMetadata {
  id: BackgroundPatternId;
  name: string;
  category: Exclude<BackgroundCategoryId, "all">;
  categoryLabel: string;
  description: string;
  isPro: boolean;
  isAtsSafe: boolean;
  accentHex: string;
  surfaceHex: string;
}

export const BACKGROUND_CATEGORIES: { id: BackgroundCategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "neutral", label: "Neutral" },
  { id: "accent", label: "Accents" },
  { id: "corporate", label: "Corporate" },
  { id: "editorial", label: "Editorial" },
  { id: "technical", label: "Technical" },
  { id: "academic", label: "Academic" },
];

/**
 * Curated 28-item Professional Document Background Library (11 Free + 17 Pro).
 * Calibrated strictly for high-contrast printed and PDF legibility:
 * zero purple/lavender washes, zero distracting textures, zero text-obscuring gradients.
 */
export const BACKGROUND_LIBRARY: BackgroundMetadata[] = [
  // ── FREE CURATED BACKGROUNDS (11 — Clean White, Ivory, Neutral & Subtle Header Accents) ──
  {
    id: "plain",
    name: "Clean White",
    category: "neutral",
    categoryLabel: "Clean White",
    description: "Pure crisp #FFFFFF ATS-calibrated studio sheet",
    isPro: false,
    isAtsSafe: true,
    accentHex: "#D1D5DB",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "soft-ivory",
    name: "Warm Ivory",
    category: "neutral",
    categoryLabel: "Warm Ivory",
    description: "Classic warm ivory paper tint with clean margin rule",
    isPro: false,
    isAtsSafe: true,
    accentHex: "#D6CBB3",
    surfaceHex: "#FAF7EE",
  },
  {
    id: "off-white",
    name: "Soft Off-White",
    category: "neutral",
    categoryLabel: "Soft Off-White",
    description: "Refined archival off-white editorial surface",
    isPro: false,
    isAtsSafe: true,
    accentHex: "#E2DFD7",
    surfaceHex: "#FAF9F6",
  },
  {
    id: "light-grey",
    name: "Light Gray",
    category: "neutral",
    categoryLabel: "Light Gray",
    description: "Balanced neutral pale gray studio sheet",
    isPro: false,
    isAtsSafe: true,
    accentHex: "#CBD5E1",
    surfaceHex: "#F4F5F7",
  },
  {
    id: "cool-grey",
    name: "Cool Gray",
    category: "neutral",
    categoryLabel: "Cool Gray",
    description: "Subtle mineral cool-gray paper tone",
    isPro: false,
    isAtsSafe: true,
    accentHex: "#CBD5E1",
    surfaceHex: "#F1F5F9",
  },
  {
    id: "warm-beige",
    name: "Warm Beige Accent",
    category: "neutral",
    categoryLabel: "Warm Beige",
    description: "Soft warm beige sheet with slender left accent bar",
    isPro: false,
    isAtsSafe: true,
    accentHex: "#C7BBA8",
    surfaceHex: "#F7F3EE",
  },
  {
    id: "sandstone",
    name: "Sandstone Accent",
    category: "neutral",
    categoryLabel: "Sandstone",
    description: "Restrained sandstone paper with hairline header/footer frame",
    isPro: false,
    isAtsSafe: true,
    accentHex: "#BFA98A",
    surfaceHex: "#F6F2EA",
  },
  {
    id: "minimal-header",
    name: "Minimal Header",
    category: "accent",
    categoryLabel: "Minimal Header",
    description: "Clean white sheet with slender Deep Emerald top hairline",
    isPro: false,
    isAtsSafe: true,
    accentHex: "#174C3C",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "academic-classic",
    name: "Academic Classic",
    category: "academic",
    categoryLabel: "Academic Classic",
    description: "Traditional white scholarly paper with clean twin rule",
    isPro: false,
    isAtsSafe: true,
    accentHex: "#334155",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "executive-navy",
    name: "Navy Accent",
    category: "corporate",
    categoryLabel: "Navy Accent",
    description: "Clean white paper anchored by a disciplined navy header band",
    isPro: false,
    isAtsSafe: true,
    accentHex: "#1E3A5F",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "slate-blue",
    name: "Slate Blue Accent",
    category: "accent",
    categoryLabel: "Slate Blue Accent",
    description: "Crisp white surface with slate blue architectural left stripe",
    isPro: false,
    isAtsSafe: true,
    accentHex: "#3B5978",
    surfaceHex: "#FFFFFF",
  },

  // ── PRO CURATED BACKGROUNDS (17 — Executive, Corporate, Editorial & Precision Systems) ──
  {
    id: "deep-emerald",
    name: "Deep Emerald Accent",
    category: "accent",
    categoryLabel: "Deep Emerald Accent",
    description: "Hirevix signature #174C3C emerald editorial frame on porcelain paper",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#174C3C",
    surfaceHex: "#F9FBFA",
  },
  {
    id: "forest-green",
    name: "Forest Green Accent",
    category: "corporate",
    categoryLabel: "Forest Green Accent",
    description: "Restrained forest-green top band and inset corner border",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#1B4332",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "charcoal-accent",
    name: "Charcoal Accent",
    category: "corporate",
    categoryLabel: "Charcoal Accent",
    description: "Authoritative matte charcoal structural rail and folio line",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#1F2937",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "midnight-blue",
    name: "Midnight Blue Accent",
    category: "corporate",
    categoryLabel: "Midnight Blue Accent",
    description: "Boardroom midnight-blue top & bottom architectural rules",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#0F172A",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "burgundy-accent",
    name: "Burgundy Accent",
    category: "editorial",
    categoryLabel: "Burgundy Accent",
    description: "Classic executive burgundy edge rule with balanced page frame",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#6D001A",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "muted-teal",
    name: "Muted Teal Accent",
    category: "accent",
    categoryLabel: "Muted Teal Accent",
    description: "Subtle mineral teal trim with clean corner folio mark",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#0F766E",
    surfaceHex: "#F9FCFC",
  },
  {
    id: "minimal-grid",
    name: "Minimal Grid",
    category: "technical",
    categoryLabel: "Minimal Grid",
    description: "Ultra-light precision engineering grid calibrated for high contrast",
    isPro: true,
    isAtsSafe: false,
    accentHex: "#94A3B8",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "subtle-geometric",
    name: "Subtle Geometric",
    category: "technical",
    categoryLabel: "Subtle Geometric",
    description: "Architectural hairline corner bevels on crisp white sheet",
    isPro: true,
    isAtsSafe: false,
    accentHex: "#334155",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "elegant-editorial",
    name: "Elegant Editorial",
    category: "editorial",
    categoryLabel: "Elegant Editorial",
    description: "Double-hairline fine publishing frame on warm ivory paper",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#8B7355",
    surfaceHex: "#FAF8F4",
  },
  {
    id: "professional-sidebar",
    name: "Professional Sidebar",
    category: "corporate",
    categoryLabel: "Professional Sidebar",
    description: "Clean asymmetric slate rail tint designed for two-column resumes",
    isPro: true,
    isAtsSafe: false,
    accentHex: "#334155",
    surfaceHex: "#F5F6F8",
  },
  {
    id: "executive-contrast",
    name: "Executive Contrast",
    category: "corporate",
    categoryLabel: "Executive Contrast",
    description: "Crisp obsidian top masthead accent and clean lower folio bar",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#18181B",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "modern-corporate",
    name: "Modern Corporate",
    category: "corporate",
    categoryLabel: "Modern Corporate",
    description: "Asymmetric steel-and-emerald trim crafted for consulting & finance",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#174C3C",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "technical-minimal",
    name: "Technical Minimal",
    category: "technical",
    categoryLabel: "Technical Minimal",
    description: "Disciplined monospace tick rulers along outer print margins",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#475569",
    surfaceHex: "#FAFAFB",
  },
  {
    id: "premium-monochrome",
    name: "Premium Monochrome",
    category: "editorial",
    categoryLabel: "Premium Monochrome",
    description: "Swiss modernist crisp monochrome margin rules and anchor block",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#111827",
    surfaceHex: "#FFFFFF",
  },
  {
    id: "emerald-sidebar",
    name: "Emerald Sidebar",
    category: "corporate",
    categoryLabel: "Emerald Sidebar",
    description: "Soft mineral-mint sidebar panel with Deep Emerald edge stripe",
    isPro: true,
    isAtsSafe: false,
    accentHex: "#174C3C",
    surfaceHex: "#F2F7F5",
  },
  {
    id: "ivory-ledger",
    name: "Ivory Editorial Ledger",
    category: "editorial",
    categoryLabel: "Ivory Ledger",
    description: "Champagne hairline folio rules over subtle archival ivory",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#A18A5C",
    surfaceHex: "#FAF7F0",
  },
  {
    id: "slate-corner-frame",
    name: "Slate Corner Frame",
    category: "academic",
    categoryLabel: "Slate Corner Frame",
    description: "Precision L-bracket corner crop marks for formal research & CVs",
    isPro: true,
    isAtsSafe: true,
    accentHex: "#334155",
    surfaceHex: "#FFFFFF",
  },
];

export const PRO_BACKGROUND_IDS = BACKGROUND_LIBRARY.filter((b) => b.isPro).map((b) => b.id);
export const FREE_BACKGROUND_IDS = BACKGROUND_LIBRARY.filter((b) => !b.isPro).map((b) => b.id);

const VALID_BG_IDS = new Set<string>(BACKGROUND_LIBRARY.map((b) => b.id));

const LEGACY_BG_MAP: Record<string, BackgroundPatternId> = {
  "clean-white": "plain",
  ivory: "soft-ivory",
  "ivory-paper": "soft-ivory",
  "warm-ivory": "soft-ivory",
  "warm-cream": "soft-ivory",
  "soft-off-white": "off-white",
  "cool-white": "cool-grey",
  "cool-gray": "cool-grey",
  "light-gray": "light-grey",
  "pearl-white": "off-white",
  "subtle-beige": "warm-beige",
  "champagne-neutral": "ivory-ledger",
  "light-sand": "sandstone",
  "stone-wash": "light-grey",
  "monochrome-paper": "premium-monochrome",
  "minimal-slate": "slate-blue",
  "slate-tint": "cool-grey",
  "steel-blue": "slate-blue",
  "slate-structure": "charcoal-accent",
  "charcoal-frame": "charcoal-accent",
  "graphite-band": "charcoal-accent",
  "deep-teal-corp": "muted-teal",
  "corporate-blue": "executive-navy",
  "professional-burgundy": "burgundy-accent",
  "forest-green-corp": "forest-green",
  "professional-grey": "light-grey",
  "luxury-ivory": "ivory-ledger",
  champagne: "ivory-ledger",
  "emerald-luxe": "deep-emerald",
  "obsidian-navy-exec": "midnight-blue",
  "dark-charcoal-exec": "executive-contrast",
  "burgundy-accent-exec": "burgundy-accent",
  "warm-stone-exec": "warm-beige",
  "bronze-filigree": "ivory-ledger",
  "fine-grid": "minimal-grid",
  "minimal-lines": "minimal-header",
  "hexagon-grid": "minimal-grid",
  "architectural-lines": "subtle-geometric",
  "diagonal-geometry": "subtle-geometric",
  "abstract-shapes": "subtle-geometric",
  "geometric-corner": "slate-corner-frame",
  "minimal-border": "academic-classic",
  "editorial-divider": "elegant-editorial",
  "soft-geometric-blocks": "modern-corporate",
  "structured-sidebar": "professional-sidebar",
  // Legacy decorative backgrounds mapped gracefully to crisp neutral/accent equivalents
  "lavender-elegance": "elegant-editorial",
  "rose-mist": "soft-ivory",
  "ocean-flow": "slate-blue",
  aurora: "deep-emerald",
  "soft-waves": "off-white",
  "pastel-spectrum": "cool-grey",
  "modern-abstract": "modern-corporate",
  "soft-gradient-wash": "cool-grey",
  "minimal-color-block": "minimal-header",
  "contemporary-shapes": "subtle-geometric",
  "creative-editorial": "elegant-editorial",
  "portfolio-asymmetric": "professional-sidebar",
  "academic-white": "academic-classic",
  "research-minimal": "academic-classic",
  "monochrome-academic": "premium-monochrome",
  "scholarly-ledger": "ivory-ledger",
  "technical-grid": "minimal-grid",
  "engineering-minimal": "technical-minimal",
  "data-minimal": "technical-minimal",
  "structured-technical": "technical-minimal",
  "clean-scientific": "academic-classic",
};

export function normalizeBackgroundPatternId(id?: string): BackgroundPatternId {
  if (!id) return "plain";
  const cleaned = id.trim().toLowerCase();
  if (VALID_BG_IDS.has(cleaned)) return cleaned as BackgroundPatternId;
  return LEGACY_BG_MAP[cleaned] || "plain";
}

export function getBackgroundMeta(id?: string): BackgroundMetadata {
  const norm = normalizeBackgroundPatternId(id);
  return BACKGROUND_LIBRARY.find((b) => b.id === norm) || BACKGROUND_LIBRARY[0];
}

export function sanitizeBackgroundForEntitlement(
  id: string | undefined,
  isPro: boolean
): BackgroundPatternId {
  const meta = getBackgroundMeta(id);
  if (meta.isPro && !isPro) {
    return "plain";
  }
  return meta.id;
}

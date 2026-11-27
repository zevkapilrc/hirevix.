import { BackgroundPatternId } from "../types/template-types";

export type BackgroundCategoryId =
  | "all"
  | "minimal"
  | "geometric"
  | "corporate"
  | "elegant"
  | "creative";

export interface BackgroundMetadata {
  id: BackgroundPatternId;
  name: string;
  category: Exclude<BackgroundCategoryId, "all">;
  categoryLabel: string;
  description: string;
  isPro: boolean;
  accentHex: string;
}

export const BACKGROUND_CATEGORIES: { id: BackgroundCategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "minimal", label: "Minimal" },
  { id: "geometric", label: "Geometric" },
  { id: "corporate", label: "Corporate" },
  { id: "elegant", label: "Elegant" },
  { id: "creative", label: "Creative" },
];

export const BACKGROUND_LIBRARY: BackgroundMetadata[] = [
  // ── MINIMAL (4 FREE) ──
  {
    id: "plain",
    name: "Pure White",
    category: "minimal",
    categoryLabel: "Minimal",
    description: "Crisp blank studio sheet",
    isPro: false,
    accentHex: "#CBD5E1",
  },
  {
    id: "soft-ivory",
    name: "Soft Ivory",
    category: "minimal",
    categoryLabel: "Minimal",
    description: "Warm editorial paper tint",
    isPro: false,
    accentHex: "#D6CBB3",
  },
  {
    id: "fine-grid",
    name: "Fine Grid",
    category: "minimal",
    categoryLabel: "Minimal",
    description: "Balanced precision hairline grid",
    isPro: false,
    accentHex: "#94A3B8",
  },
  {
    id: "minimal-lines",
    name: "Minimal Lines",
    category: "minimal",
    categoryLabel: "Minimal",
    description: "Clean horizontal ledger rules",
    isPro: false,
    accentHex: "#94A3B8",
  },

  // ── GEOMETRIC (4 PRO) ──
  {
    id: "hexagon-grid",
    name: "Hexagon Grid",
    category: "geometric",
    categoryLabel: "Geometric",
    description: "Symmetrical honeycomb lattice",
    isPro: true,
    accentHex: "#64748B",
  },
  {
    id: "architectural-lines",
    name: "Architectural Lines",
    category: "geometric",
    categoryLabel: "Geometric",
    description: "Precision isometric drafting lines",
    isPro: true,
    accentHex: "#475569",
  },
  {
    id: "diagonal-geometry",
    name: "Diagonal Geometry",
    category: "geometric",
    categoryLabel: "Geometric",
    description: "Crisp 45° corner & stripe frame",
    isPro: true,
    accentHex: "#6941F5",
  },
  {
    id: "abstract-shapes",
    name: "Abstract Shapes",
    category: "geometric",
    categoryLabel: "Geometric",
    description: "Balanced modern corner geometry",
    isPro: true,
    accentHex: "#3B82F6",
  },

  // ── CORPORATE (4 PRO) ──
  {
    id: "executive-navy",
    name: "Executive Navy",
    category: "corporate",
    categoryLabel: "Corporate",
    description: "Authoritative navy header & frame",
    isPro: true,
    accentHex: "#17143F",
  },
  {
    id: "corporate-blue",
    name: "Corporate Blue",
    category: "corporate",
    categoryLabel: "Corporate",
    description: "Sapphire mitered corner frame",
    isPro: true,
    accentHex: "#1D4ED8",
  },
  {
    id: "slate-structure",
    name: "Slate Structure",
    category: "corporate",
    categoryLabel: "Corporate",
    description: "Double-rule slate side accent",
    isPro: true,
    accentHex: "#334155",
  },
  {
    id: "professional-grey",
    name: "Professional Grey",
    category: "corporate",
    categoryLabel: "Corporate",
    description: "Classic framed margin backdrop",
    isPro: true,
    accentHex: "#64748B",
  },

  // ── ELEGANT (4 PRO) ──
  {
    id: "lavender-elegance",
    name: "Lavender Elegance",
    category: "elegant",
    categoryLabel: "Elegant",
    description: "Hyrevix signature lavender arcs",
    isPro: true,
    accentHex: "#6941F5",
  },
  {
    id: "rose-mist",
    name: "Rose Mist",
    category: "elegant",
    categoryLabel: "Elegant",
    description: "Delicate corner blush filigree",
    isPro: true,
    accentHex: "#E11D48",
  },
  {
    id: "champagne",
    name: "Champagne",
    category: "elegant",
    categoryLabel: "Elegant",
    description: "Warm cream & gold double inset",
    isPro: true,
    accentHex: "#D97706",
  },
  {
    id: "emerald-luxe",
    name: "Emerald Luxe",
    category: "elegant",
    categoryLabel: "Elegant",
    description: "Botanical emerald corner facets",
    isPro: true,
    accentHex: "#059669",
  },

  // ── CREATIVE (4 PRO) ──
  {
    id: "ocean-flow",
    name: "Ocean Flow",
    category: "creative",
    categoryLabel: "Creative",
    description: "Smooth sapphire & cyan wave flow",
    isPro: true,
    accentHex: "#0284C7",
  },
  {
    id: "aurora",
    name: "Aurora",
    category: "creative",
    categoryLabel: "Creative",
    description: "Soft indigo & cyan corner aura",
    isPro: true,
    accentHex: "#6941F5",
  },
  {
    id: "soft-waves",
    name: "Soft Waves",
    category: "creative",
    categoryLabel: "Creative",
    description: "Symmetrical layered wave ribbons",
    isPro: true,
    accentHex: "#6366F1",
  },
  {
    id: "pastel-spectrum",
    name: "Pastel Spectrum",
    category: "creative",
    categoryLabel: "Creative",
    description: "Prismatic corner editorial accents",
    isPro: true,
    accentHex: "#EC4899",
  },
];

const LEGACY_BG_MAP: Record<string, BackgroundPatternId> = {
  plain: "plain",
  "cream-tint": "champagne",
  "soft-ivory": "soft-ivory",
  grid: "fine-grid",
  blueprint: "fine-grid",
  "subtle-dots": "minimal-lines",
  linen: "minimal-lines",
  diagonal: "diagonal-geometry",
  geometric: "hexagon-grid",
  architectural: "architectural-lines",
  "tech-matrix": "architectural-lines",
  "bauhaus-geo": "abstract-shapes",
  "glass-facets": "abstract-shapes",
  terrazzo: "abstract-shapes",
  "executive-band": "executive-navy",
  "blue-circuit": "corporate-blue",
  "blue-brackets": "corporate-blue",
  "blue-chevrons": "corporate-blue",
  "sidebar-tint": "slate-structure",
  "header-tint": "professional-grey",
  "clean-border": "professional-grey",
  "botanical-line": "rose-mist",
  "minimal-accent": "emerald-luxe",
  "corporate-waves": "ocean-flow",
  "aurora-ribbon": "aurora",
  "silk-mesh": "soft-waves",
  "prism-arcs": "soft-waves",
  "rainbow-stripes": "pastel-spectrum",
  "soft-gradient": "pastel-spectrum",
};

const VALID_IDS = new Set<string>(BACKGROUND_LIBRARY.map((b) => b.id));

export function normalizeBackgroundPatternId(raw?: string): BackgroundPatternId {
  if (!raw) return "plain";
  if (VALID_IDS.has(raw)) return raw as BackgroundPatternId;
  return LEGACY_BG_MAP[raw] || "plain";
}

export function getBackgroundMeta(id?: string): BackgroundMetadata {
  const norm = normalizeBackgroundPatternId(id);
  return BACKGROUND_LIBRARY.find((b) => b.id === norm) || BACKGROUND_LIBRARY[0];
}

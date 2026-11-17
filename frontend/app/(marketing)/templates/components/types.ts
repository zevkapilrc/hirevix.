export interface TemplateMarketplaceItem {
  id: string;
  name: string;
  familyId: string;
  category: "all" | "popular" | "ats-friendly" | "minimal" | "modern" | "professional" | "executive" | "creative" | "student" | "tech" | "academic" | "entry-level";
  categoryLabel: string;
  style: "minimal" | "modern" | "professional" | "creative" | "executive";
  careerLevels: ("student" | "entry" | "mid" | "senior" | "executive")[];
  industries: ("technology" | "finance" | "marketing" | "healthcare" | "engineering" | "education" | "design" | "sales" | "consulting")[];
  layout: "single-column" | "two-column" | "sidebar";
  atsFriendly: boolean;
  atsScore: number;
  rating: number;
  usesCount: string;
  isPopular?: boolean;
  tagline: string;
  description: string;
  recommendedFor: string;
  defaultTheme: string;
  supportedThemes: { id: string; name: string; hex: string }[];
  accentColor: string;
}

export interface CuratedCollection {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  description?: string;
  filterStyle?: string;
  filterLayout?: string;
  templateIds: string[];
}

export type TemplateCollection = CuratedCollection;

export interface FilterState {
  styles: string[];
  careerLevels: string[];
  industries: string[];
  layouts: string[];
  atsFriendlyOnly: boolean;
  searchQuery: string;
}

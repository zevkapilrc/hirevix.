import { MetadataRoute } from "next";

/**
 * Hyrevix Production Dynamic Sitemap Generator (BLK-06)
 *
 * Exposes canonical URLs for all public marketing, feature showcases,
 * career intelligence tools, role templates, and legal documentation.
 * Excludes private authenticated workspaces and administrative routes.
 */

const CANONICAL_PUBLIC_ROUTES: {
  path: string;
  priority: number;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
}[] = [
  // ── Home & Commercial ──
  { path: "", priority: 1.0, changeFrequency: "daily" },
  { path: "/pricing", priority: 0.95, changeFrequency: "weekly" },
  { path: "/free-ats-checker", priority: 0.95, changeFrequency: "weekly" },

  // ── Core Product Features ──
  { path: "/features", priority: 0.9, changeFrequency: "weekly" },
  { path: "/features/resume-intelligence", priority: 0.9, changeFrequency: "weekly" },
  { path: "/features/career-roadmap", priority: 0.9, changeFrequency: "weekly" },
  { path: "/features/interview-arena", priority: 0.85, changeFrequency: "weekly" },
  { path: "/features/job-center", priority: 0.85, changeFrequency: "weekly" },
  { path: "/features/career-analytics", priority: 0.85, changeFrequency: "weekly" },
  { path: "/features/learning-path", priority: 0.85, changeFrequency: "weekly" },
  { path: "/features/skill-dna", priority: 0.85, changeFrequency: "weekly" },
  { path: "/features/skill-gap", priority: 0.85, changeFrequency: "weekly" },
  { path: "/features/reports", priority: 0.8, changeFrequency: "weekly" },

  // ── Specialized Candidate Tools ──
  { path: "/tools", priority: 0.85, changeFrequency: "weekly" },
  { path: "/tools/resume", priority: 0.85, changeFrequency: "weekly" },
  { path: "/tools/jd-analyzer", priority: 0.85, changeFrequency: "weekly" },
  { path: "/tools/career", priority: 0.8, changeFrequency: "weekly" },
  { path: "/tools/career-path", priority: 0.8, changeFrequency: "weekly" },
  { path: "/tools/interview", priority: 0.8, changeFrequency: "weekly" },
  { path: "/tools/learning", priority: 0.8, changeFrequency: "weekly" },
  { path: "/tools/skill-gap", priority: 0.8, changeFrequency: "weekly" },
  { path: "/tools/linkedin-summary", priority: 0.8, changeFrequency: "weekly" },
  { path: "/tools/writing", priority: 0.75, changeFrequency: "weekly" },
  { path: "/tools/job", priority: 0.8, changeFrequency: "weekly" },
  { path: "/tools/jobs", priority: 0.8, changeFrequency: "weekly" },
  { path: "/tools/job-search", priority: 0.8, changeFrequency: "weekly" },
  { path: "/global-jobs", priority: 0.8, changeFrequency: "daily" },
  { path: "/interview-arena", priority: 0.85, changeFrequency: "weekly" },
  { path: "/professional-branding", priority: 0.8, changeFrequency: "weekly" },

  // ── Document Templates ──
  { path: "/templates", priority: 0.8, changeFrequency: "weekly" },
  { path: "/templates/resume", priority: 0.8, changeFrequency: "weekly" },
  { path: "/templates/cover-letter", priority: 0.8, changeFrequency: "weekly" },
  { path: "/templates/job-applications", priority: 0.75, changeFrequency: "weekly" },
  { path: "/templates/job-description", priority: 0.75, changeFrequency: "weekly" },
  { path: "/templates/professional-branding", priority: 0.75, changeFrequency: "weekly" },
  { path: "/templates/professional-summary", priority: 0.75, changeFrequency: "weekly" },

  // ── Organizational & Institution Portals ──
  { path: "/resources", priority: 0.75, changeFrequency: "weekly" },
  { path: "/organizations", priority: 0.75, changeFrequency: "monthly" },
  { path: "/organizations/universities", priority: 0.75, changeFrequency: "monthly" },
  { path: "/organizations/enterprises", priority: 0.75, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },

  // ── Authentication Gateways ──
  { path: "/login", priority: 0.6, changeFrequency: "monthly" },
  { path: "/signup", priority: 0.6, changeFrequency: "monthly" },
  { path: "/forgot-password", priority: 0.4, changeFrequency: "monthly" },

  // ── Legal & Compliance ──
  { path: "/privacy", priority: 0.5, changeFrequency: "monthly" },
  { path: "/cookies", priority: 0.5, changeFrequency: "monthly" },
  { path: "/terms", priority: 0.5, changeFrequency: "monthly" },
  { path: "/refund", priority: 0.5, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://hyrevix.com").replace(/\/$/, "");
  const lastModified = new Date();

  return CANONICAL_PUBLIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}


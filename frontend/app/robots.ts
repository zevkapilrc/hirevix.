import { MetadataRoute } from "next";

/**
 * Hirevix. Production Search Engine Robots Directives (BLK-06)
 *
 * Directs legitimate web crawlers to public career tools, landing pages,
 * feature showcases, and templates, while strictly disallowing private candidate workspaces,
 * account settings, billing portals, and administrative surfaces.
 */

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://hirevix.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/admin/*",
          "/dashboard",
          "/dashboard/*",
          "/profile",
          "/profile/*",
          "/settings",
          "/settings/*",
          "/billing",
          "/billing/*",
          "/portfolio",
          "/portfolio/*",
          "/applications",
          "/applications/*",
          "/saved-jobs",
          "/saved-jobs/*",
          "/api/*",
          "/supabase-test",
          "/test-navigation-1",
          "/typography-specimen",
          "/design-system",
          "/design/*",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}


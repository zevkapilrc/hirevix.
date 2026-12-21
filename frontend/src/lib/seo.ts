import type { Metadata } from "next";

export const SITE_NAME = "Hirevix";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://hirevix.vercel.app"
).replace(/\/$/, "");

export const DEFAULT_OG_IMAGE = "/hero_dashboard.png";

export interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
  image?: string;
  type?: "website" | "article";
}

/**
 * Shared Next.js App Router metadata builder for Hirevix.
 * Produces consistent canonical URLs, OpenGraph, Twitter cards, and robots flags
 * without inventing unverified ratings, reviews, or claims.
 */
export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords,
  noIndex = false,
  image = DEFAULT_OG_IMAGE,
  type = "website",
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl =
    normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      title: `${title} — ${SITE_NAME}`,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type,
      images: [
        {
          url: image,
          alt: `${title} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${SITE_NAME}`,
      description,
      images: [image],
    },
  };
}

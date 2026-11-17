import React from "react";
import { NavigationCategoryKey } from "./theme";

export type NavigationMode = "marketing" | "product" | "organization" | "admin";

export type ProductArea =
  | "resume"
  | "templates"
  | "career"
  | "learning"
  | "jobs"
  | "interview"
  | "tools"
  | "organizations"
  | "dashboard"
  | "settings"
  | "profile"
  | "none";

export interface NavItem {
  id: string;
  label: string;
  subtitle?: string;
  href: string;
  description?: string;
  icon?: React.ElementType;
  badge?: string;
  isExternal?: boolean;
  categoryKey?: NavigationCategoryKey;
  thumbnail?: string; // Real SVG preview for templates
}

export interface NavDropdownCategory {
  title?: string;
  items: NavItem[];
}

export interface DynamicContextPanel {
  title: string;
  subtitle?: string;
  highlight?: string;
  metric?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface FeaturedTemplatePreview {
  id: string;
  name: string;
  image: string;
  badge?: string;
  href: string;
  tagline?: string;
}

export interface FeaturedAction {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  badge?: string;
  image?: string;
  templates?: FeaturedTemplatePreview[];
}

export interface NavDropdownSection {
  id: string;
  label: string;
  href?: string;
  badge?: string;
  categoryKey: NavigationCategoryKey;
  headerTitle?: string;
  headerDescription?: string;
  width?: "sm" | "md" | "lg" | "mega";
  preferredWidthPx?: number; // e.g. 680-760px
  columns?: 1 | 2 | 3;
  categories: NavDropdownCategory[];
  dynamicContext?: DynamicContextPanel;
  featuredAction?: FeaturedAction;
  cta?: {
    label: string;
    href: string;
    description?: string;
    icon?: React.ElementType;
  };
}

export interface SecondaryNavItem {
  id: string;
  label: string;
  href: string;
  icon?: React.ElementType;
  badge?: string;
}

export interface SecondaryContextNav {
  area: ProductArea;
  title?: string;
  items: SecondaryNavItem[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

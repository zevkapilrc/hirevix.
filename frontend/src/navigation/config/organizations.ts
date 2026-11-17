import {
  Building2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { NavDropdownSection } from "../types";

export const ORGANIZATIONS_DROPDOWN_CONFIG: NavDropdownSection = {
  id: "organizations-dropdown",
  label: "Organizations",
  href: "/organizations",
  categoryKey: "organizations",
  headerTitle: "INSTITUTIONAL SOLUTIONS",
  headerDescription: "Empower career centers and enterprise workforce mobility.",
  width: "md",
  preferredWidthPx: 480,
  columns: 1,
  categories: [
    {
      title: "PARTNERSHIPS",
      items: [
        {
          id: "org-universities",
          label: "For Universities",
          description: "Institutional career centers, student placement pipelines, and cohort analytics.",
          href: "/organizations#universities",
          icon: Building2,
          categoryKey: "organizations",
          badge: "Higher Ed",
        },
        {
          id: "org-enterprises",
          label: "For Enterprises",
          description: "Workforce talent development, outplacement intelligence, and employee upskilling.",
          href: "/organizations#enterprises",
          icon: ShieldCheck,
          categoryKey: "organizations",
          badge: "Corporate",
        },
      ],
    },
  ],
  featuredAction: {
    title: "Institutional Sandbox & Demo",
    subtitle: "Custom SSO, FERPA-compliant privacy, and cohort-level career diagnostics.",
    ctaLabel: "Request Demo →",
    ctaHref: "/organizations#contact",
    badge: "Enterprise",
  },
  cta: {
    label: "Explore institutional solutions →",
    href: "/organizations",
    description: "Request enterprise demo or institutional cohort sandbox access",
    icon: ArrowRight,
  },
};


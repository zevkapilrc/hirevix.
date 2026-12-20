import {
  Building2,
  Lightbulb,
  Cpu,
  Mail,
  ArrowRight,
} from "lucide-react";
import { NavDropdownSection } from "../types";

export const ABOUT_DROPDOWN_CONFIG: NavDropdownSection = {
  id: "about-dropdown",
  label: "About",
  href: "/about",
  categoryKey: "about",
  headerTitle: "ABOUT Hirevix.",
  headerDescription: "Engineered for high-agency candidates and modern careers.",
  width: "md",
  preferredWidthPx: 440,
  columns: 1,
  categories: [
    {
      title: "COMPANY & ARCHITECTURE",
      items: [
        {
          id: "abt-mission",
          label: "Our Mission",
          description: "Transforming job search into mathematical certainty.",
          href: "/about",
          icon: Building2,
          categoryKey: "about",
        },
        {
          id: "abt-how",
          label: "How Hirevix. Works",
          description: "From 28-point resume audit to offers.",
          href: "/about#how-it-works",
          icon: Lightbulb,
          categoryKey: "about",
        },
        {
          id: "abt-technology",
          label: "AI Technology",
          description: "Deterministic AST parsers vs probabilistic models.",
          href: "/about#technology",
          icon: Cpu,
          categoryKey: "about",
        },
        {
          id: "abt-contact",
          label: "Contact & Support",
          description: "Direct line to our executive engineering team.",
          href: "/contact",
          icon: Mail,
          categoryKey: "about",
        },
      ],
    },
  ],
  cta: {
    label: "Read our story →",
    href: "/about",
    description: "Built for candidates who refuse to compromise on quality",
    icon: ArrowRight,
  },
};

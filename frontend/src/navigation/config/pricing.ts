import {
  BadgeDollarSign,
  CreditCard,
  Sparkles,
  Crown,
  Zap,
  ArrowRight,
} from "lucide-react";
import { NavDropdownSection } from "../types";

export const PRICING_DROPDOWN_CONFIG: NavDropdownSection = {
  id: "pricing-dropdown",
  label: "Pricing",
  href: "/pricing",
  categoryKey: "pricing",
  headerTitle: "PRICING",
  headerDescription: "Transparent plans tailored for ambitious candidates.",
  width: "md",
  preferredWidthPx: 420,
  columns: 1,
  categories: [
    {
      title: "TIERS & ACCESS",
      items: [
        {
          id: "prc-free",
          label: "Free Starter Tier",
          description: "Essential resume analysis & standard templates.",
          href: "/pricing#free",
          icon: Zap,
          categoryKey: "pricing",
        },
        {
          id: "prc-pro",
          label: "Hyrevix Pro",
          description: "Unlimited AI rewrites, full ATS radar & mock interview loops.",
          href: "/pricing#pro",
          icon: Crown,
          categoryKey: "pricing",
          badge: "Popular",
        },
        {
          id: "prc-enterprise",
          label: "Institutional & Enterprise",
          description: "Cohort analytics, campus placement and custom ATS parsers.",
          href: "/organizations",
          icon: CreditCard,
          categoryKey: "pricing",
        },
      ],
    },
  ],
  cta: {
    label: "Compare all plans →",
    href: "/pricing",
    description: "Simple, transparent pricing with no hidden lock-in",
    icon: ArrowRight,
  },
};

import {
  Compass,
  Route,
  BrainCircuit,
  ShieldCheck,
  Target,
} from "lucide-react";
import { NavDropdownSection } from "../types";

export const CAREER_DROPDOWN_CONFIG: NavDropdownSection = {
  id: "career-dropdown",
  label: "Career",
  href: "/career",
  categoryKey: "career",
  headerTitle: "CAREER INTELLIGENCE",
  headerDescription: "Proactive career roadmap, role exploration, contextual AI co-pilot, and verifiable skill passport.",
  width: "mega",
  preferredWidthPx: 680,
  columns: 2,
  categories: [
    {
      title: "CAREER ECOSYSTEM",
      items: [
        {
          id: "cr-explorer",
          label: "Career Explorer",
          description: "Discover tech and business roles, required competencies, and salary benchmarks.",
          href: "/career/explorer",
          icon: Compass,
          badge: "Taxonomy",
          categoryKey: "career",
        },
        {
          id: "cr-roadmap",
          label: "Career Roadmap",
          description: "Milestone-driven roadmap from your current level to your target position.",
          href: "/career/roadmap",
          icon: Route,
          badge: "Milestones",
          categoryKey: "career",
        },
        {
          id: "cr-twin",
          label: "Career Twin",
          description: "Context-aware AI career advisory grounded in your real verified experience.",
          href: "/career/twin",
          icon: BrainCircuit,
          badge: "Grounded AI",
          categoryKey: "career",
        },
        {
          id: "cr-passport",
          label: "Proof of Skill Passport",
          description: "Verifiable credentials backed by project artifacts, code links, and STAR proofs.",
          href: "/career/skill-passport",
          icon: ShieldCheck,
          badge: "Verifiable",
          categoryKey: "career",
        },
        {
          id: "cr-missions",
          label: "Adaptive Career Missions",
          description: "Weekly actionable career challenges to build momentum and close skill gaps.",
          href: "/career/missions",
          icon: Target,
          badge: "Missions",
          categoryKey: "career",
        },
      ],
    },
  ],
  featuredAction: {
    title: "Plan your next career leap",
    subtitle: "Map your target role, audit skill deficiencies, and track verifiable progress.",
    ctaLabel: "Launch Career Explorer →",
    ctaHref: "/career/explorer",
    badge: "Next Best Action",
  },
  cta: {
    label: "Explore Career Operating System →",
    href: "/career",
  },
};

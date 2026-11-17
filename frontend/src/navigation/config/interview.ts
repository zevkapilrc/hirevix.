import {
  Video,
  CircleHelp,
  BookOpen,
  Mic,
} from "lucide-react";
import { NavDropdownSection } from "../types";

export const INTERVIEW_DROPDOWN_CONFIG: NavDropdownSection = {
  id: "interview-dropdown",
  label: "Interview",
  href: "/interview",
  categoryKey: "interview",
  headerTitle: "INTERVIEW PREPARATION",
  headerDescription: "Comprehensive interview suite: Question bank, STAR answer structuring, and mock practice.",
  width: "mega",
  preferredWidthPx: 680,
  columns: 2,
  categories: [
    {
      title: "PREPARATION MODULES",
      items: [
        {
          id: "int-dashboard",
          label: "Interview Overview",
          description: "Readiness scores, session timeline, and upcoming interview tracking.",
          href: "/interview",
          icon: Video,
          badge: "Dashboard",
          categoryKey: "interview",
        },
        {
          id: "int-questions",
          label: "Question Bank",
          description: "1,000+ categorized behavioral, technical, and situational interview questions.",
          href: "/interview/questions",
          icon: CircleHelp,
          badge: "Question Bank",
          categoryKey: "interview",
        },
        {
          id: "int-preparation",
          label: "Interview Preparation",
          description: "Craft verifiable answers using the structured STAR framework worksheet.",
          href: "/interview/prep",
          icon: BookOpen,
          badge: "STAR Studio",
          categoryKey: "interview",
        },
        {
          id: "int-mock",
          label: "Mock Interview",
          description: "Simulate real interview loops with focused prompt telemetry.",
          href: "/interview/mock",
          icon: Mic,
          badge: "Simulation",
          categoryKey: "interview",
        },
      ],
    },
  ],
  featuredAction: {
    title: "Master the STAR Method",
    subtitle: "Structure clear situations, tasks, technical actions, and quantifiable metrics.",
    ctaLabel: "Launch Answer Studio →",
    ctaHref: "/interview/prep",
    badge: "STAR Framework",
  },
  cta: {
    label: "Explore Interview Hub →",
    href: "/interview",
  },
};

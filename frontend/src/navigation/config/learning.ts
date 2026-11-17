import {
  Compass,
  BookOpen,
  Route,
  Grid,
  CheckCircle2,
} from "lucide-react";
import { NavDropdownSection } from "../types";

export const LEARNING_DROPDOWN_CONFIG: NavDropdownSection = {
  id: "learning-dropdown",
  label: "Learning",
  href: "/learning",
  categoryKey: "learning",
  headerTitle: "UPSKILLING & LEARNING PATHS",
  headerDescription: "Targeted skill modules and structured learning tracks to close career gaps.",
  width: "mega",
  preferredWidthPx: 680,
  columns: 2,
  categories: [
    {
      title: "LEARNING TRACKS",
      items: [
        {
          id: "learn-explore",
          label: "Explore Learning",
          description: "Skill-focused directory to close identified career competencies.",
          href: "/learning",
          icon: Compass,
          badge: "Overview",
          categoryKey: "learning",
        },
        {
          id: "learn-courses",
          label: "Courses",
          description: "Structured technical, architectural, and leadership courses.",
          href: "/learning/courses",
          icon: BookOpen,
          badge: "Curated",
          categoryKey: "learning",
        },
        {
          id: "learn-paths",
          label: "Learning Paths",
          description: "End-to-end role transition tracks designed for verified progress.",
          href: "/learning/paths",
          icon: Route,
          badge: "Role Tracks",
          categoryKey: "learning",
        },
        {
          id: "learn-categories",
          label: "Categories",
          description: "Browse resources by domain: Cloud, AI, System Design, Frontend, Backend.",
          href: "/learning/categories",
          icon: Grid,
          badge: "Domains",
          categoryKey: "learning",
        },
        {
          id: "learn-my-learning",
          label: "My Learning",
          description: "Track active courses, progress milestones, and completed tracks.",
          href: "/learning/my-learning",
          icon: CheckCircle2,
          badge: "Progress",
          categoryKey: "learning",
        },
      ],
    },
  ],
  featuredAction: {
    title: "Close Your Verified Skill Gaps",
    subtitle: "Directly connect missing requirements from your resume audit to targeted courses.",
    ctaLabel: "View Learning Paths →",
    ctaHref: "/learning/paths",
    badge: "Targeted",
  },
  cta: {
    label: "Explore Learning Hub →",
    href: "/learning",
  },
};

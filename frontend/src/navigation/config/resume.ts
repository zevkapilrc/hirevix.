import {
  FilePlus2,
  ScanText,
  SlidersHorizontal,
  FolderGit2,
} from "lucide-react";
import { NavDropdownSection } from "../types";

export const RESUME_DROPDOWN_CONFIG: NavDropdownSection = {
  id: "resume-dropdown",
  label: "Resume",
  href: "/resume",
  categoryKey: "resume",
  headerTitle: "RESUME SUITE",
  headerDescription: "Build, analyze, tailor, and manage ATS-compliant resumes with verified precision.",
  width: "mega",
  preferredWidthPx: 680,
  columns: 2,
  categories: [
    {
      title: "CORE CAPABILITIES",
      items: [
        {
          id: "res-build",
          label: "Build Resume",
          description: "Create an ATS-ready resume with structured STAR bullet assistance.",
          href: "/resume/builder",
          icon: FilePlus2,
          badge: "Builder",
          categoryKey: "resume",
        },
        {
          id: "res-analyze",
          label: "Analyze Resume",
          description: "28-point deterministic audit checking formatting, impact, and keywords.",
          href: "/resume/analyzer",
          icon: ScanText,
          badge: "ATS Scorer",
          categoryKey: "resume",
        },
        {
          id: "res-tailor",
          label: "Resume Tailoring",
          description: "Align your resume with target job descriptions without hallucinated claims.",
          href: "/resume/tailor",
          icon: SlidersHorizontal,
          badge: "Job Match",
          categoryKey: "resume",
        },
        {
          id: "res-my-resumes",
          label: "My Resumes",
          description: "Manage, version, organize, and export your saved documents.",
          href: "/resume/my-resumes",
          icon: FolderGit2,
          categoryKey: "resume",
        },
      ],
    },
  ],
  featuredAction: {
    title: "Start with an ATS-tested format",
    subtitle: "Built to render cleanly in standard ATS readers while maintaining an editorial executive layout.",
    ctaLabel: "Build Resume →",
    ctaHref: "/resume/builder",
    badge: "Deterministic",
  },
  cta: {
    label: "Explore Resume Platform →",
    href: "/resume",
  },
};

import {
  FileText,
  FileCode,
  Briefcase,
  Share2,
} from "lucide-react";
import { NavDropdownSection } from "../types";

export const TEMPLATES_DROPDOWN_CONFIG: NavDropdownSection = {
  id: "templates-dropdown",
  label: "Templates",
  href: "/templates",
  categoryKey: "templates",
  headerTitle: "DOCUMENT TEMPLATES",
  headerDescription: "Production-ready, ATS-compliant formats across four core document types.",
  width: "mega",
  preferredWidthPx: 680,
  columns: 2,
  categories: [
    {
      title: "DOCUMENT TYPES",
      items: [
        {
          id: "tpl-resume",
          label: "Resume Templates",
          description: "15 production ATS-compliant layouts across single, double-column, and serif styles.",
          href: "/templates/resume",
          icon: FileText,
          badge: "15 Designs",
          categoryKey: "templates",
        },
        {
          id: "tpl-cover-letter",
          label: "Cover Letter Templates",
          description: "Cohesive cover letter designs that match your resume aesthetic.",
          href: "/templates/cover-letter",
          icon: FileCode,
          badge: "Matching",
          categoryKey: "templates",
        },
        {
          id: "tpl-job-description",
          label: "Job Description Templates",
          description: "Industry-standard benchmark job criteria and role taxonomies.",
          href: "/templates/job-description",
          icon: Briefcase,
          badge: "Benchmarks",
          categoryKey: "templates",
        },
        {
          id: "tpl-branding",
          label: "Professional Branding",
          description: "LinkedIn headline, biographical, and executive summary frameworks.",
          href: "/templates/professional-branding",
          icon: Share2,
          badge: "Brand",
          categoryKey: "templates",
        },
      ],
    },
  ],
  featuredAction: {
    title: "15 Production ATS Templates",
    subtitle: "Rendered to exact 2x A4 dimensions with zero text clipping and clean printing stylesheets.",
    ctaLabel: "View All Templates →",
    ctaHref: "/templates/resume",
    badge: "A4 Verified",
  },
  cta: {
    label: "Explore Templates Hub →",
    href: "/templates",
  },
};

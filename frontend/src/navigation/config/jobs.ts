import {
  Search,
  Bookmark,
  Send,
  Kanban,
} from "lucide-react";
import { NavDropdownSection } from "../types";

export const JOBS_DROPDOWN_CONFIG: NavDropdownSection = {
  id: "jobs-dropdown",
  label: "Jobs",
  href: "/jobs",
  categoryKey: "jobs",
  headerTitle: "JOBS & APPLICATION PIPELINE",
  headerDescription: "Discover verified opportunities, save target listings, and manage your pipeline.",
  width: "mega",
  preferredWidthPx: 680,
  columns: 2,
  categories: [
    {
      title: "OPPORTUNITIES & PIPELINE",
      items: [
        {
          id: "job-find",
          label: "Find Jobs",
          description: "Search open roles matched against your primary active resume.",
          href: "/jobs",
          icon: Search,
          badge: "Live Search",
          categoryKey: "jobs",
        },
        {
          id: "job-saved",
          label: "Saved Jobs",
          description: "Access bookmarked opportunities and monitor listing status changes.",
          href: "/jobs/saved",
          icon: Bookmark,
          badge: "Saved",
          categoryKey: "jobs",
        },
        {
          id: "job-applications",
          label: "My Applications",
          description: "Chronological log of all submitted roles, tailored resumes, and dates.",
          href: "/jobs/applications",
          icon: Send,
          badge: "Applied",
          categoryKey: "jobs",
        },
        {
          id: "job-tracker",
          label: "Application Tracker",
          description: "Desktop-grade visual Kanban pipeline from Saved to Interview and Offer.",
          href: "/jobs/tracker",
          icon: Kanban,
          badge: "Kanban",
          categoryKey: "jobs",
        },
      ],
    },
  ],
  featuredAction: {
    title: "Application Pipeline Tracker",
    subtitle: "Move beyond messy spreadsheets. Track every submission, callback, and offer in one place.",
    ctaLabel: "Open Kanban Pipeline →",
    ctaHref: "/jobs/tracker",
    badge: "Productivity",
  },
  cta: {
    label: "Explore Jobs Hub →",
    href: "/jobs",
  },
};

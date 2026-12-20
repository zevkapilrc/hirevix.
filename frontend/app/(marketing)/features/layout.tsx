import type { Metadata } from "next";
import FeaturesLayoutClient from "./FeaturesLayoutClient";

export const metadata: Metadata = {
  description: "Explore Hirevix product features for resumes, career planning, job discovery, interviews, skills, and learning.",
  alternates: { canonical: "/features" },
  title: {
    default: "Platform Features",
    template: "%s — Hirevix",
  },
};

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <FeaturesLayoutClient>{children}</FeaturesLayoutClient>;
}

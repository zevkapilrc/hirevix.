import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/src/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: {
    default: "Resume Studio",
    template: "%s — Hirevix",
  },
  description:
    "Build A4 vector resumes, verify 28 deterministic ATS signals, and tailor bullets cleanly to any job description on Hirevix.",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Resume Studio — Hirevix",
    description:
      "Build A4 vector resumes, verify 28 deterministic ATS signals, and tailor bullets cleanly to any job description.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume Studio — Hirevix",
    description:
      "Build A4 vector resumes, verify 28 deterministic ATS signals, and tailor bullets cleanly to any job description.",
  },
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Resume Studio", path: "/resume" },
        ]}
      />
      {children}
    </>
  );
}

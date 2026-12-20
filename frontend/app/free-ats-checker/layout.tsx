import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/free-ats-checker" },
  title: "Free ATS Checker",
  description: "Check resume structure and job description alignment with the free Hirevix ATS checker.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/resources" },
  title: "Career Resources",
  description: "Explore Hirevix career resources for resumes, job applications, interviews, learning, and professional growth.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Job Description Templates",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skill Gap Analysis",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

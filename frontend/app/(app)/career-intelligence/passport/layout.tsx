import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skill Passport",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

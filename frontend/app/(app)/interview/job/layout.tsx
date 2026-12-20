import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Role Interview Preparation",
    template: "%s — Hirevix",
  },
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

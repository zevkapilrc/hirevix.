import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/templates" },
  title: {
    default: "Templates",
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

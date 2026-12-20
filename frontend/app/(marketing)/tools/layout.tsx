import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/tools" },
  title: {
    default: "Career Tools",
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

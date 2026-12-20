import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Radar",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

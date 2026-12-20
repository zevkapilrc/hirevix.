import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume Defense Prep",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Roadmap",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

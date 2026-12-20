import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Matched Jobs",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

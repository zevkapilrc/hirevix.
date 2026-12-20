import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Portfolio",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

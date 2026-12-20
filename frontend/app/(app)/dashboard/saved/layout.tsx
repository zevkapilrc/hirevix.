import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saved Items",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

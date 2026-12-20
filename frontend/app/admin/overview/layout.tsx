import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Panel",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

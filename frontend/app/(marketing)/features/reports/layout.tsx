import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Reports",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

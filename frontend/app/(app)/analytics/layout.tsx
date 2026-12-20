import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Analytics",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

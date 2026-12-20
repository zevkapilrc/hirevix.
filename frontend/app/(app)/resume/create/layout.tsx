import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Resume",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

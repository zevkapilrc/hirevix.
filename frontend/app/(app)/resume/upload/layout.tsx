import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upload Resume",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

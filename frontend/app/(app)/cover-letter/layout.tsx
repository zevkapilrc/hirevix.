import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cover Letter Builder",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

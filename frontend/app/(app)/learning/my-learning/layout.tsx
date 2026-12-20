import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Learning",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

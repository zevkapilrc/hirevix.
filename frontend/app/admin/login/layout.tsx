import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Sign In",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

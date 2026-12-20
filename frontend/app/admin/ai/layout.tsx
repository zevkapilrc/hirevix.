import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Providers · Admin",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

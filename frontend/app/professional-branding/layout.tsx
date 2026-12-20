import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional Branding",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

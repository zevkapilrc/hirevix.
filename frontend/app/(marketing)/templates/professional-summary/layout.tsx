import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional Summary Templates",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ATS Lab",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

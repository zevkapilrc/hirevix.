import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Behavioral Interviews",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

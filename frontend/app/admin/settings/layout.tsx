import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Platform Settings · Admin",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

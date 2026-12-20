import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Platform Analytics · Admin",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

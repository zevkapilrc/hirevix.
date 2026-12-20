import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Access · Admin",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

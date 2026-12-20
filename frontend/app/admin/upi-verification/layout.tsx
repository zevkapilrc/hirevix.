import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UPI Verification · Admin",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

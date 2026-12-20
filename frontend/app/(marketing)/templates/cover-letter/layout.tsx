import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cover Letter Templates",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

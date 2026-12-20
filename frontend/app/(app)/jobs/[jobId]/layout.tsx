import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Job Opportunity Details",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

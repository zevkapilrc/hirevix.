import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/global-jobs" },
  title: "Global Jobs",
  description: "Explore job discovery resources for roles across locations and plan your next career move with Hirevix.",
};

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

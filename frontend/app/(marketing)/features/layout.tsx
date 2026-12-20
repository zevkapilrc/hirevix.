import type { Metadata } from "next";
import FeaturesLayoutClient from "./FeaturesLayoutClient";

export const metadata: Metadata = {
  title: {
    default: "Platform Features",
    template: "%s — Hirevix",
  },
};

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <FeaturesLayoutClient>{children}</FeaturesLayoutClient>;
}

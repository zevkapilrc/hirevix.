"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PageLoader } from "@/src/components/ui/Loader";

export default function FeaturesIndexPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/features/resume-intelligence");
  }, [router]);
  return <PageLoader />;
}

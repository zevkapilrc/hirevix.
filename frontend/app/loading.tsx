"use client";

import React from "react";
import { FileFetchingLoader } from "@/src/components/ui/FileFetchingLoader";

export default function GlobalLoading() {
  return <FileFetchingLoader fullScreen />;
}

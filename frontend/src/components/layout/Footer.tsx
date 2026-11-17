"use client";

import React from "react";
import GlobalFooter from "./GlobalFooter";

export { GlobalFooter };

export default function Footer({ showPreFooter = true }: { showPreFooter?: boolean }) {
  return <GlobalFooter showPreFooter={showPreFooter} />;
}

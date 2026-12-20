"use client";

import React from "react";
import { MarketingNavbar } from "./MarketingNavbar";

export interface ProductNavbarProps {
  activeArea?: any;
  userRole?: string;
}

export function ProductNavbar({ userRole }: ProductNavbarProps = {}) {
  return <MarketingNavbar userRole={userRole} />;
}

export default ProductNavbar;

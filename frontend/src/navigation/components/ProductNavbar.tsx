"use client";

import React from "react";
import { MarketingNavbar } from "./MarketingNavbar";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";

export interface ProductNavbarProps {
  activeArea?: any;
  userRole?: string;
}

export function ProductNavbar({ userRole }: ProductNavbarProps = {}) {
  const { user } = useFirebaseAuth();
  return <MarketingNavbar isAuthenticated={Boolean(user)} userRole={userRole} />;
}

export default ProductNavbar;

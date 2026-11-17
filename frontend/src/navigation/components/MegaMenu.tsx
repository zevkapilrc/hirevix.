"use client";

import React from "react";
import { NavDropdownSection } from "../types";
import { PremiumNavDropdown } from "./PremiumNavDropdown";

interface MegaMenuProps {
  section: NavDropdownSection;
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

export function MegaMenu({
  section,
  isOpen,
  onClose,
  className = "",
}: MegaMenuProps) {
  return (
    <PremiumNavDropdown
      section={section}
      isOpen={isOpen}
      onClose={onClose}
      className={className}
    />
  );
}

export default MegaMenu;

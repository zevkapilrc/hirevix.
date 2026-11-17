"use client";

import React from "react";
import { NavDropdownSection } from "../types";
import { NavItem } from "./NavItem";

export interface NavigationDropdownProps {
  section: NavDropdownSection;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  isActive?: boolean;
}

export function NavigationDropdown({
  section,
  isOpen,
  onOpen,
  onClose,
  isActive = false,
}: NavigationDropdownProps) {
  return (
    <NavItem
      section={section}
      label={section.label}
      isOpen={isOpen}
      onOpen={onOpen}
      onClose={onClose}
      isActive={isActive}
    />
  );
}

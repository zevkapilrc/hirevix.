/*
From Uiverse.io by elijahgummer - https://uiverse.io/elijahgummer/friendly-wombat-2
MIT License, Copyright (c) Farrel Putra - https://x.com/farrelput/status/1788771619344920729
*/

"use client";

import React from "react";
import { Checkbox } from "./Checkbox";

interface UiverseCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: React.ReactNode;
  className?: string;
}

export function UiverseCheckbox({
  id,
  checked,
  onChange,
  label,
  className = "",
}: UiverseCheckboxProps) {
  return (
    <Checkbox
      id={id}
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      label={label}
      className={className}
    />
  );
}

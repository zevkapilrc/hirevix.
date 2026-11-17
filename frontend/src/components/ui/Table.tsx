"use client";

import React from "react";

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  zebra?: boolean;
  stickyHeader?: boolean;
}

/**
 * Hirevix Enterprise Data Table Primitive — Locked System v3.0
 * Pure white surface, 16px radius, 1px #E5EAF1 hairlines, wine-50 header tint & row hover.
 */
export const Table: React.FC<TableProps> = ({
  zebra = true,
  stickyHeader = true,
  className = "",
  children,
  ...props
}) => {
  return (
    <div className="w-full overflow-x-auto rounded-card border border-[#E5EAF1] bg-white shadow-xs">
      <table
        className={`w-full text-left text-xs sm:text-sm font-sans border-collapse ${className}`}
        {...props}
      >
        {children}
      </table>
    </div>
  );
};

export const TableHeader: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({
  className = "",
  children,
  ...props
}) => {
  return (
    <thead
      className={`sticky top-0 z-10 bg-[#F4F6F9] border-b border-[#E5EAF1] text-[11px] font-mono font-medium text-[#536174] uppercase tracking-wider ${className}`}
      {...props}
    >
      {children}
    </thead>
  );
};

export const TableBody: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({
  className = "",
  children,
  ...props
}) => {
  return (
    <tbody className={`divide-y divide-[#E5EAF1] text-[#172B45] ${className}`} {...props}>
      {children}
    </tbody>
  );
};

export const TableRow: React.FC<
  React.HTMLAttributes<HTMLTableRowElement> & { isZebra?: boolean }
> = ({ isZebra = false, className = "", children, ...props }) => {
  return (
    <tr
      className={`transition-colors duration-150 hover:bg-[#F4F6F9] ${
        isZebra ? "bg-[#F4F6F9]/30" : "bg-white"
      } ${className}`}
      {...props}
    >
      {children}
    </tr>
  );
};

export const TableHead: React.FC<React.ThHTMLAttributes<HTMLTableCellElement>> = ({
  className = "",
  children,
  ...props
}) => {
  return (
    <th className={`px-4 py-3.5 font-mono text-[11px] font-semibold text-[#536174] ${className}`} {...props}>
      {children}
    </th>
  );
};

export const TableCell: React.FC<React.TdHTMLAttributes<HTMLTableCellElement>> = ({
  className = "",
  children,
  ...props
}) => {
  return (
    <td className={`px-4 py-3.5 text-xs sm:text-sm font-sans text-[#2B3A4D] ${className}`} {...props}>
      {children}
    </td>
  );
};

export default Table;

"use client";

import React, { useState, useRef, useEffect } from "react";
import { X, Check, ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ComboboxProps {
  label?: string;
  placeholder?: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  helperText?: string;
  error?: string;
  allowCustom?: boolean;
}

export function Combobox({
  label,
  placeholder = "Search and select skills...",
  options,
  selected,
  onChange,
  helperText,
  error,
  allowCustom = true,
}: ComboboxProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOptions = query.trim()
    ? options.filter((opt) => opt.toLowerCase().includes(query.toLowerCase()))
    : options;

  const toggleOption = (opt: string) => {
    if (selected.includes(opt)) {
      onChange(selected.filter((item) => item !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };

  const removeOption = (opt: string) => {
    onChange(selected.filter((item) => item !== opt));
  };

  const addCustomOption = () => {
    const trimmed = query.trim();
    if (trimmed && !selected.includes(trimmed)) {
      onChange([...selected, trimmed]);
      setQuery("");
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="w-full flex flex-col gap-1.5 text-left relative">
      {label && (
        <label className="text-xs font-bold text-[#28252D] select-none">
          {label}
        </label>
      )}

      {/* Selected tags */}
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-1">
          {selected.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8DFF0] text-[#5F4A8B] text-xs font-semibold border border-[#E6E1EC]"
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => removeOption(item)}
                className="hover:text-[#392A59] p-0.5 rounded-full hover:bg-[#E8DFF0] transition-colors"
                aria-label={`Remove ${item}`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Input bar */}
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && query.trim() && allowCustom) {
              e.preventDefault();
              addCustomOption();
            }
          }}
          placeholder={placeholder}
          className={cn(
            "w-full h-10 px-3.5 pr-10 rounded-xl bg-[#FFFFFF] text-[#28252D] placeholder:text-[#575163]/70 text-xs sm:text-sm border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B] focus-visible:ring-offset-2",
            error ? "border-[#DC2626]" : "border-[#E6E1EC] hover:border-[#E8DFF0]"
          )}
        />
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7E778B]"
          tabIndex={-1}
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Dropdown list */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 max-h-56 overflow-y-auto bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl shadow-lg z-50 p-1.5 flex flex-col gap-0.5">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((opt) => {
              const isSelected = selected.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleOption(opt)}
                  className={cn(
                    "w-full px-3 py-2 text-left text-xs sm:text-sm rounded-lg flex items-center justify-between transition-colors",
                    isSelected
                      ? "bg-[#E8DFF0] text-[#5F4A8B] font-medium"
                      : "text-[#28252D] hover:bg-[#FFFFFF]"
                  )}
                >
                  <span>{opt}</span>
                  {isSelected && <Check className="w-4 h-4 text-[#5F4A8B]" />}
                </button>
              );
            })
          ) : (
            <div className="p-3 text-xs text-[#7E778B] text-center">
              No matching options.
              {allowCustom && query.trim() && (
                <button
                  type="button"
                  onClick={addCustomOption}
                  className="mt-1.5 w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-md bg-[#E8DFF0] text-[#5F4A8B] font-medium hover:bg-[#E8DFF0] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add &quot;{query.trim()}&quot;</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {error ? (
        <p className="text-xs text-[#DC2626] font-medium">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-[#7E778B]">{helperText}</p>
      ) : null}
    </div>
  );
}

export default Combobox;


"use client";

import React, { useState } from "react";
import { Languages, Plus, Trash2, Globe } from "lucide-react";

interface LanguagesEditorProps {
  languages: string[];
  onChange: (languages: string[]) => void;
}

const PROFICIENCY_LEVELS = [
  "Native / Bilingual",
  "Fluent / Full Professional",
  "Professional Working",
  "Conversational / Intermediate",
  "Elementary",
];

const COMMON_LANGUAGES = [
  "English",
  "Spanish",
  "French",
  "German",
  "Mandarin",
  "Japanese",
  "Hindi",
  "Arabic",
  "Portuguese",
  "Italian",
];

export function LanguagesEditor({
  languages = [],
  onChange,
}: LanguagesEditorProps) {
  const [langName, setLangName] = useState("");
  const [proficiency, setProficiency] = useState("Native / Bilingual");

  const handleAdd = () => {
    if (!langName.trim()) return;
    const formatted = `${langName.trim()} (${proficiency})`;
    if (!languages.includes(formatted)) {
      onChange([...languages, formatted]);
    }
    setLangName("");
  };

  const handleRemove = (index: number) => {
    onChange(languages.filter((_, i) => i !== index));
  };

  const handleQuickAdd = (lang: string) => {
    const formatted = `${lang} (Professional Working)`;
    if (!languages.some((l) => l.startsWith(lang))) {
      onChange([...languages, formatted]);
    }
  };

  return (
    <div className="space-y-3">
      {/* Input Form */}
      <div className="p-3.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] space-y-2.5 shadow-2xs">
        <label className="block text-xs font-semibold text-[#28252D]">
          Add Language & Proficiency Level
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#28252D]/70" />
            <input
              type="text"
              value={langName}
              onChange={(e) => setLangName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAdd();
                }
              }}
              placeholder="e.g. English, French, Japanese"
              className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 font-medium placeholder:text-[#28252D]/50 shadow-2xs"
            />
          </div>

          <select
            value={proficiency}
            onChange={(e) => setProficiency(e.target.value)}
            className="w-full h-11 px-3.5 text-sm rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/15 font-medium shadow-2xs"
          >
            {PROFICIENCY_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-between items-center pt-1">
          <div className="flex flex-wrap gap-1 text-[11px] text-[#575163]">
            <span>Suggestions:</span>
            {COMMON_LANGUAGES.slice(0, 4).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => handleQuickAdd(lang)}
                className="text-[#5F4A8B] hover:underline cursor-pointer bg-transparent border-none p-0 ml-1"
              >
                +{lang}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!langName.trim()}
            className="px-4 py-2 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] disabled:opacity-50 transition-colors shadow-2xs inline-flex items-center gap-1.5 cursor-pointer border-none"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* List */}
      {languages.length === 0 ? (
        <p className="text-xs text-[#575163] text-center py-2 italic">
          No languages added yet.
        </p>
      ) : (
        <div className="space-y-1.5">
          {languages.map((lang, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] transition-colors shadow-2xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Languages className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
                <span className="text-xs font-semibold text-[#28252D] truncate">
                  {lang}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="p-1 rounded-lg text-[#575163] hover:text-[#B74747] hover:bg-[#FDF0F0] transition-colors shrink-0 cursor-pointer border-none bg-transparent"
                title="Remove language"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

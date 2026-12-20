"use client";

import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Camera,
  Trash2,
  ChevronDown,
  ChevronUp,
  Link as LinkIcon,
  Briefcase,
} from "lucide-react";
import { PersonalInfo } from "@/src/modules/templates/types/template-types";

function LinkedinIcon({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

interface PersonalInfoEditorProps {
  personalInfo: PersonalInfo;
  onChange: (updated: Partial<PersonalInfo>) => void;
}

export function PersonalInfoEditor({ personalInfo, onChange }: PersonalInfoEditorProps) {
  const [showAdvancedLinks, setShowAdvancedLinks] = useState(
    Boolean(personalInfo.github || personalInfo.portfolio)
  );

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ profileImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-2.5">
      {/* â”€â”€ Card 1: Identity & Target Role â”€â”€ */}
      <div className="rounded-xl border border-[#E6E1EC] bg-white p-3 space-y-2.5">
        <div className="flex items-center gap-2 pb-1 border-b border-[#EFEBF5]">
          <span className="w-1.5 h-3 rounded-full bg-[#4F46E5]" />
          <span className="text-[10.5px] font-semibold text-[#28252D] uppercase tracking-wider">
            Identity &amp; Headline
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Avatar Upload */}
          <div className="relative group shrink-0">
            <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] flex items-center justify-center overflow-hidden transition-colors group-hover:border-[#5F4A8B]">
              {personalInfo.profileImage ? (
                <img
                  src={personalInfo.profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <Camera size={18} className="text-[#4F46E5] stroke-[2]" />
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="absolute inset-0 opacity-0 cursor-pointer"
              title="Upload profile photo (optional)"
            />
            {personalInfo.profileImage && (
              <button
                type="button"
                onClick={() => onChange({ profileImage: undefined })}
                className="w-full mt-1 text-[10px] font-semibold text-[#B74747] bg-transparent border-none cursor-pointer p-0 flex items-center justify-center gap-0.5"
                title="Remove photo"
              >
                <Trash2 size={10} />
                <span>Remove</span>
              </button>
            )}
          </div>

          {/* Full Name */}
          <div className="flex-1 min-w-0">
            <label className="block text-[10px] font-bold text-[#7E778B] uppercase tracking-wider mb-1">
              Full Name <span className="text-[#5F4A8B]">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={personalInfo.fullName || ""}
                onChange={(e) => onChange({ fullName: e.target.value })}
                placeholder="e.g. Elsa"
                className="w-full h-9 pl-8 pr-3 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-semibold"
              />
              <User size={13.5} className="absolute left-2.5 top-2.5 text-[#4F46E5]/80 stroke-[2.1] pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Professional Title */}
        <div>
          <label className="block text-[10px] font-bold text-[#7E778B] uppercase tracking-wider mb-1">
            Target Role / Headline <span className="text-[#5F4A8B]">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={personalInfo.professionalTitle || ""}
              onChange={(e) => onChange({ professionalTitle: e.target.value })}
              placeholder="e.g. Senior Product Engineer"
              className="w-full h-9 pl-8 pr-3 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
            />
            <Briefcase size={13.5} className="absolute left-2.5 top-2.5 text-[#4F46E5]/80 stroke-[2.1] pointer-events-none" />
          </div>
        </div>
      </div>

      {/* â”€â”€ Card 2: Direct Contact Details â”€â”€ */}
      <div className="rounded-xl border border-[#E6E1EC] bg-white p-3 space-y-2">
        <div className="flex items-center gap-2 pb-1 border-b border-[#ECFEFF]">
          <span className="w-1.5 h-3.5 rounded-full bg-[#0891B2]" />
          <span className="text-[10.5px] font-bold text-[#28252D] uppercase tracking-wider">
            Contact Details
          </span>
        </div>

        <div>
          <label className="block text-[10px] font-semibold text-[#7E778B] uppercase tracking-wider mb-1">
            Email Address
          </label>
          <div className="relative">
            <input
              type="email"
              value={personalInfo.email || ""}
              onChange={(e) => onChange({ email: e.target.value })}
              placeholder="name@domain.com"
              className="w-full h-9 pl-8 pr-3 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#0891B2] focus:ring-2 focus:ring-[#0891B2]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
            />
            <Mail size={13.5} className="absolute left-2.5 top-2.5 text-[#0891B2]/80 stroke-[2.1] pointer-events-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[10px] font-semibold text-[#7E778B] uppercase tracking-wider mb-1">
              Phone
            </label>
            <div className="relative">
              <input
                type="tel"
                value={personalInfo.phone || ""}
                onChange={(e) => onChange({ phone: e.target.value })}
                placeholder="+1 (555) 234-8901"
                className="w-full h-9 pl-8 pr-2.5 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#0891B2] focus:ring-2 focus:ring-[#0891B2]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
              />
              <Phone size={13.5} className="absolute left-2.5 top-2.5 text-[#0891B2]/80 stroke-[2.1] pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-semibold text-[#7E778B] uppercase tracking-wider mb-1">
              Location
            </label>
            <div className="relative">
              <input
                type="text"
                value={personalInfo.location || ""}
                onChange={(e) => onChange({ location: e.target.value })}
                placeholder="City, Country"
                className="w-full h-9 pl-8 pr-2.5 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#0891B2] focus:ring-2 focus:ring-[#0891B2]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
              />
              <MapPin size={13.5} className="absolute left-2.5 top-2.5 text-[#0891B2]/80 stroke-[2.1] pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* â”€â”€ Card 3: Social & Portfolio Links â”€â”€ */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-[0_1px_3px_rgba(20,31,25,0.04)] p-3.5 space-y-2.5">
        <div className="flex items-center justify-between pb-1 border-b border-[#F5F3FF]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-3.5 rounded-full bg-[#7C3AED]" />
            <span className="text-[10.5px] font-bold text-[#28252D] uppercase tracking-wider">
              Links &amp; Socials
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowAdvancedLinks(!showAdvancedLinks)}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F5F3FF] text-[10.5px] font-bold text-[#6D28D9] hover:bg-[#EDE9FE] transition-colors cursor-pointer border-none"
          >
            <LinkIcon size={11} className="stroke-[2.2]" />
            <span>{showAdvancedLinks ? "Less" : "More Links"}</span>
            {showAdvancedLinks ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        </div>

        <div>
          <label className="block text-[10px] font-semibold text-[#7E778B] uppercase tracking-wider mb-1">
            LinkedIn URL
          </label>
          <div className="relative">
            <input
              type="text"
              value={personalInfo.linkedin || ""}
              onChange={(e) => onChange({ linkedin: e.target.value })}
              placeholder="linkedin.com/in/username"
              className="w-full h-9 pl-8 pr-3 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
            />
            <LinkedinIcon size={13.5} className="absolute left-2.5 top-2.5 text-[#7C3AED]/80 pointer-events-none" />
          </div>
        </div>

        {showAdvancedLinks && (
          <div className="space-y-2.5 pt-1">
            <div>
              <label className="block text-[10px] font-semibold text-[#7E778B] uppercase tracking-wider mb-1">
                Portfolio / Website
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={personalInfo.portfolio || ""}
                  onChange={(e) => onChange({ portfolio: e.target.value })}
                  placeholder="https://yourdomain.com"
                  className="w-full h-9 pl-8 pr-3 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                />
                <Globe size={13.5} className="absolute left-2.5 top-2.5 text-[#7C3AED]/80 stroke-[2.1] pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-[#7E778B] uppercase tracking-wider mb-1">
                GitHub Profile
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={personalInfo.github || ""}
                  onChange={(e) => onChange({ github: e.target.value })}
                  placeholder="github.com/username"
                  className="w-full h-9 pl-8 pr-3 text-xs rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] font-medium"
                />
                <GithubIcon size={13.5} className="absolute left-2.5 top-2.5 text-[#7C3AED]/80 pointer-events-none" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

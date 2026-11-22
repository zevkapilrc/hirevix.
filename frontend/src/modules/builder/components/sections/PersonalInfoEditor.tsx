"use client";

import React, { useState } from "react";
import { User, Mail, Phone, MapPin, Globe, Camera, Trash2, ChevronDown, ChevronUp, Link as LinkIcon } from "lucide-react";
import { PersonalInfo } from "@/src/modules/templates/types/template-types";

function LinkedinIcon({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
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
    <div className="space-y-4">
      {/* ── Photo + Legal Full Name ── */}
      <div className="flex items-start gap-3.5 pb-3 border-b border-[#E9E2FF]">
        {/* Optional Profile Photo */}
        <div className="relative group shrink-0">
          <div className="w-14 h-14 rounded-2xl bg-[#F0ECFF] border-2 border-dashed border-[#6941F5]/30 flex items-center justify-center overflow-hidden transition-all group-hover:border-[#6941F5] shadow-xs">
            {personalInfo.profileImage ? (
              <img
                src={personalInfo.profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <Camera size={18} className="text-[#6941F5]/70 group-hover:text-[#6941F5] transition-colors" />
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="absolute inset-0 opacity-0 cursor-pointer"
            title="Upload professional photo (optional)"
          />
          {personalInfo.profileImage && (
            <button
              type="button"
              onClick={() => onChange({ profileImage: undefined })}
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center hover:bg-rose-700 shadow-xs cursor-pointer border-none"
              title="Remove photo"
            >
              <Trash2 size={10} />
            </button>
          )}
        </div>

        {/* Full Name */}
        <div className="flex-1 min-w-0">
          <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
            Full Name <span className="text-[#6941F5] font-bold">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={personalInfo.fullName || ""}
              onChange={(e) => onChange({ fullName: e.target.value })}
              placeholder="e.g. Alex Mercer"
              className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 font-medium shadow-2xs"
            />
            <User size={16} className="absolute left-3.5 top-3 text-[#51607A]/70 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Professional Title */}
      <div>
        <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
          Professional Title <span className="text-[#6941F5] font-bold">*</span>
        </label>
        <input
          type="text"
          value={personalInfo.professionalTitle || ""}
          onChange={(e) => onChange({ professionalTitle: e.target.value })}
          placeholder="e.g. Senior Software Engineer / Distributed Systems"
          className="w-full h-11 px-3.5 text-sm rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 font-medium shadow-2xs"
        />
      </div>

      {/* Email & Phone Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
            Email Address <span className="text-[#6941F5] font-bold">*</span>
          </label>
          <div className="relative">
            <input
              type="email"
              value={personalInfo.email || ""}
              onChange={(e) => onChange({ email: e.target.value })}
              placeholder="alex.mercer@example.com"
              className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 font-medium shadow-2xs"
            />
            <Mail size={16} className="absolute left-3.5 top-3 text-[#51607A]/70 pointer-events-none" />
          </div>
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
            Phone Number <span className="text-[#6941F5] font-bold">*</span>
          </label>
          <div className="relative">
            <input
              type="tel"
              value={personalInfo.phone || ""}
              onChange={(e) => onChange({ phone: e.target.value })}
              placeholder="+1 (555) 019-2834"
              className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 font-medium shadow-2xs"
            />
            <Phone size={16} className="absolute left-3.5 top-3 text-[#51607A]/70 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Location & LinkedIn */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
            Location (City, Country / Remote)
          </label>
          <div className="relative">
            <input
              type="text"
              value={personalInfo.location || ""}
              onChange={(e) => onChange({ location: e.target.value })}
              placeholder="San Francisco, CA (or Remote)"
              className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 font-medium shadow-2xs"
            />
            <MapPin size={16} className="absolute left-3.5 top-3 text-[#51607A]/70 pointer-events-none" />
          </div>
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
            LinkedIn Profile
          </label>
          <div className="relative">
            <input
              type="text"
              value={personalInfo.linkedin || ""}
              onChange={(e) => onChange({ linkedin: e.target.value })}
              placeholder="linkedin.com/in/username"
              className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 font-medium shadow-2xs"
            />
            <LinkedinIcon size={16} className="absolute left-3.5 top-3 text-[#51607A]/70 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* ── Progressive Disclosure for Portfolio & GitHub ── */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => setShowAdvancedLinks(!showAdvancedLinks)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6941F5] hover:text-[#5427D9] transition-colors cursor-pointer bg-transparent border-none p-0"
        >
          <LinkIcon size={12} />
          <span>{showAdvancedLinks ? "Hide additional links" : "Add GitHub or Portfolio website"}</span>
          {showAdvancedLinks ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </button>

        {showAdvancedLinks && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-3 pt-3 border-t border-[#E9E2FF] animate-in fade-in duration-150">
            <div>
              <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                Portfolio / Website
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={personalInfo.portfolio || ""}
                  onChange={(e) => onChange({ portfolio: e.target.value })}
                  placeholder="https://yourdomain.com"
                  className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 font-medium shadow-2xs"
                />
                <Globe size={16} className="absolute left-3.5 top-3 text-[#51607A]/70 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#17143F] mb-1.5">
                GitHub Profile
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={personalInfo.github || ""}
                  onChange={(e) => onChange({ github: e.target.value })}
                  placeholder="github.com/username"
                  className="w-full h-11 pl-10 pr-3.5 text-sm rounded-xl bg-white border border-[#E9E2FF] focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/15 text-[#17143F] outline-none transition-all placeholder:text-[#51607A]/50 font-medium shadow-2xs"
                />
                <GithubIcon size={16} className="absolute left-3.5 top-3 text-[#51607A]/70 pointer-events-none" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

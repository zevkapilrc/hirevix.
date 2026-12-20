"use client";

import React from "react";
import Link from "next/link";
import { User, Shield, ChevronRight } from "lucide-react";

export type WorkspaceType = "USER" | "ADMIN";

interface MasterWorkspaceSelectorProps {
  onSelect: (workspace: WorkspaceType) => void;
}

const workspaces = [
  {
    type: "USER" as WorkspaceType,
    icon: User,
    title: "Personal Account",
    badge: "Candidate",
    description:
      "Resume studio, 28-point ATS diagnostics, job matching, and career planning",
    isDarkIcon: false,
  },
  {
    type: "ADMIN" as WorkspaceType,
    icon: Shield,
    title: "Administrator",
    badge: "Platform Ops",
    description:
      "System health, UPI payment verification, and platform security controls",
    isDarkIcon: true,
  },
];

export const MasterWorkspaceSelector: React.FC<MasterWorkspaceSelectorProps> = ({
  onSelect,
}) => {
  return (
    <div className="w-full bg-[#FFFFFF] rounded-[24px] shadow-sm border border-[#E6E1EC] p-7 sm:p-9 text-left">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#28252D] m-0 leading-tight">
            Sign in to Hirevix.
          </h1>
          <p className="text-xs sm:text-sm text-[#575163] m-0">
            Choose the workspace you want to access
          </p>
        </div>

        {/* Workspace Cards */}
        <div className="space-y-3">
          {workspaces.map((ws) => {
            const Icon = ws.icon;
            return (
              <button
                key={ws.type}
                type="button"
                onClick={() => onSelect(ws.type)}
                className="w-full text-left p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] hover:bg-[#F7F5F2] shadow-2xs hover:shadow-sm transition-all duration-150 group cursor-pointer"
              >
                <div className="flex items-center justify-between gap-3.5">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                        ws.isDarkIcon
                          ? "bg-[#5F4A8B] text-white"
                          : "bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B]"
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-sm font-bold text-[#28252D] tracking-tight m-0">
                          {ws.title}
                        </h2>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            ws.isDarkIcon
                              ? "bg-[#5F4A8B] text-white"
                              : "bg-[#E8DFF0] text-[#5F4A8B]"
                          }`}
                        >
                          {ws.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#575163] leading-snug mt-0.5 m-0">
                        {ws.description}
                      </p>
                    </div>
                  </div>

                  <div className="w-7 h-7 rounded-lg bg-[#FFFFFF] group-hover:bg-[#392A59] flex items-center justify-center text-[#575163] group-hover:text-white transition-colors shrink-0">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer Registration Link */}
        <div className="text-center pt-2 border-t border-[#E8DFF0]">
          <p className="text-xs text-[#575163] m-0">
            New to Hirevix.?{" "}
            <Link
              href="/signup"
              className="text-[#5F4A8B] font-semibold hover:underline no-underline"
            >
              Create a free account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default MasterWorkspaceSelector;

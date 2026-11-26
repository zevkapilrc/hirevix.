"use client";

import React from "react";
import Link from "next/link";
import { User, Building2, Shield, ChevronRight } from "lucide-react";

export type WorkspaceType = "USER" | "ENTERPRISE" | "ADMIN";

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
    type: "ENTERPRISE" as WorkspaceType,
    icon: Building2,
    title: "Enterprise Workspace",
    badge: "Teams & Orgs",
    description:
      "Hiring intelligence, team seat administration, and organization analytics",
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
    <div className="w-full bg-white rounded-[24px] shadow-sm border border-[#E9E2FF] p-7 sm:p-9 text-left">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#17143F] m-0 leading-tight">
            Sign in to Hyrevix
          </h1>
          <p className="text-xs sm:text-sm text-[#51607A] m-0">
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
                className="w-full text-left p-4 rounded-2xl bg-white border border-[#E9E2FF] hover:border-[#6941F5] hover:bg-[#FAF8FF] shadow-2xs hover:shadow-sm transition-all duration-150 group cursor-pointer"
              >
                <div className="flex items-center justify-between gap-3.5">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                        ws.isDarkIcon
                          ? "bg-[#17143F] text-white"
                          : "bg-[#FAF8FF] border border-[#E9E2FF] text-[#6941F5]"
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-sm font-bold text-[#17143F] tracking-tight m-0">
                          {ws.title}
                        </h2>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            ws.isDarkIcon
                              ? "bg-[#17143F] text-white"
                              : "bg-[#F0ECFF] text-[#6941F5]"
                          }`}
                        >
                          {ws.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#51607A] leading-snug mt-0.5 m-0">
                        {ws.description}
                      </p>
                    </div>
                  </div>

                  <div className="w-7 h-7 rounded-lg bg-[#FAF8FF] group-hover:bg-[#6941F5] flex items-center justify-center text-[#51607A] group-hover:text-white transition-colors shrink-0">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer Registration Link */}
        <div className="text-center pt-2 border-t border-[#F0ECFF]">
          <p className="text-xs text-[#51607A] m-0">
            New to Hyrevix?{" "}
            <Link
              href="/signup"
              className="text-[#6941F5] font-semibold hover:underline no-underline"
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

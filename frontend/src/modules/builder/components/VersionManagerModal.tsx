"use client";

import React, { useState, useRef } from "react";
import { useModalScrollLock } from "../hooks/useModalScrollLock";
import {
  X,
  Copy,
  Plus,
  Trash2,
  Edit2,
  Check,
  Calendar,
  Layers,
  ArrowRight,
  ShieldAlert,
  Briefcase
} from "lucide-react";
import { ResumeVersion } from "../useResumeVersions";
import { Checkbox } from "@/src/components/ui/Checkbox";

interface VersionManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  versions: ResumeVersion[];
  activeVersionId: string | null;
  onSwitchVersion: (id: string) => void;
  onCreateVersion: (title: string, targetRole: string, copyFromCurrent: boolean) => void;
  onDuplicateVersion: (id: string) => void;
  onRenameVersion: (id: string, newTitle: string, newRole?: string) => void;
  onDeleteVersion: (id: string) => boolean;
}

export function VersionManagerModal({
  isOpen,
  onClose,
  versions,
  activeVersionId,
  onSwitchVersion,
  onCreateVersion,
  onDuplicateVersion,
  onRenameVersion,
  onDeleteVersion,
}: VersionManagerModalProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newRole, setNewRole] = useState("");
  const [copyFromCurrent, setCopyFromCurrent] = useState(true);

  // Renaming state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editRole, setEditRole] = useState("");
  const overlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  if (!isOpen) return null;

  const handleStartCreate = () => {
    setIsCreating(true);
    setNewTitle(`Resume Version ${versions.length + 1}`);
    setNewRole("Software Engineer");
  };

  const handleSaveCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onCreateVersion(newTitle, newRole, copyFromCurrent);
    setIsCreating(false);
  };

  const handleStartRename = (v: ResumeVersion) => {
    setEditingId(v.id);
    setEditTitle(v.title);
    setEditRole(v.targetRole);
  };

  const handleSaveRename = (id: string) => {
    if (editTitle.trim()) {
      onRenameVersion(id, editTitle, editRole);
    }
    setEditingId(null);
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="version-manager-title"
      data-lenis-prevent="true"
      onClick={onClose}
      className="fixed inset-0 bg-[#0E0C22]/50  z-[70] flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200 overscroll-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FFFFFF] rounded-2xl max-w-xl w-full border border-[#E6E1EC] shadow-2xl overflow-hidden flex flex-col max-h-[85vh] select-none"
      >
        {/* ── Modal Header ── */}
        <div className="p-5 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] flex items-center justify-center text-white shadow-xs">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 id="version-manager-title" className="text-sm font-bold text-[#28252D]">
                Resume Version Manager
              </h2>
              <p className="text-xs text-[#575163]">
                Maintain tailored resumes for specific job targets & domains
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#E6E1EC]/60 transition-colors border-none bg-transparent cursor-pointer"
            aria-label="Close version manager"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Top Action / Create Form ── */}
        <div className="p-5 border-b border-[#E6E1EC] bg-[#FFFFFF]">
          {!isCreating ? (
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#28252D]">
                  Saved Versions ({versions.length})
                </span>
                <p className="text-[11px] text-[#575163]">
                  Each version has its own content, templates, and targeted keywords.
                </p>
              </div>

              <button
                type="button"
                onClick={handleStartCreate}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition-all shadow-xs cursor-pointer border-none"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Version</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSaveCreate} className="space-y-3 bg-[#FFFFFF] p-4 rounded-xl border border-[#E6E1EC]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#28252D]">Create Tailored Version</span>
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="text-xs text-[#575163] hover:text-[#28252D] cursor-pointer border-none bg-transparent"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold uppercase text-[#575163] block mb-1">
                    Version Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Senior Tech Lead Resume"
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:ring-1 focus:ring-[#5F4A8B]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase text-[#575163] block mb-1">
                    Target Role
                  </label>
                  <input
                    type="text"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    placeholder="e.g. Full Stack Engineer"
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:ring-1 focus:ring-[#5F4A8B]"
                  />
                </div>
              </div>

              <div className="pt-1">
                <Checkbox
                  id="copyCurrentCheck"
                  checked={copyFromCurrent}
                  onChange={(e) => setCopyFromCurrent(e.target.checked)}
                  label={
                    <span className="text-xs font-normal text-[#575163]">
                      Clone current resume content &amp; experiences
                    </span>
                  }
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition-all cursor-pointer border-none shadow-xs"
                >
                  Create Version
                </button>
              </div>
            </form>
          )}
        </div>

        {/* ── Version List ── */}
        <div data-lenis-prevent="true" className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-3">
          {versions.map((ver) => {
            const isActive = ver.id === activeVersionId;
            const isEditingThis = editingId === ver.id;
            const formattedDate = new Date(ver.lastModified).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            });

            return (
              <div
                key={ver.id}
                className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isActive
                    ? "bg-[#E8DFF0]/30 border-[#5F4A8B] ring-1 ring-[#5F4A8B]/20 shadow-xs"
                    : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                }`}
              >
                {/* Details / Inline Edit */}
                <div className="min-w-0 flex-1">
                  {isEditingThis ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="px-2 py-1 text-xs rounded border border-[#5F4A8B] bg-[#FFFFFF] font-bold text-[#28252D]"
                      />
                      <input
                        type="text"
                        value={editRole}
                        onChange={(e) => setEditRole(e.target.value)}
                        placeholder="Target Role"
                        className="px-2 py-1 text-xs rounded border border-[#E6E1EC] bg-[#FFFFFF] text-[#575163]"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveRename(ver.id)}
                        className="p-1.5 rounded-md bg-[#5F4A8B] text-white hover:bg-[#49376F] cursor-pointer border-none"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-[#28252D] truncate">{ver.title}</h4>
                        {isActive && (
                          <span className="px-2 py-0.5 rounded-full bg-[#5F4A8B] text-white text-[9px] font-bold">
                            Current Active
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2.5 mt-1 text-[11px] text-[#575163]">
                        <span className="flex items-center gap-1 font-medium text-[#5F4A8B]">
                          <Briefcase className="w-3 h-3" />
                          <span>{ver.targetRole || "General"}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>Edited {formattedDate}</span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                  {!isActive && (
                    <button
                      type="button"
                      onClick={() => {
                        onSwitchVersion(ver.id);
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#E8DFF0] text-[#5F4A8B] border border-[#5F4A8B]/30 text-xs font-bold transition-all cursor-pointer"
                    >
                      Switch
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onDuplicateVersion(ver.id)}
                    className="p-1.5 rounded-lg text-[#7E778B] hover:text-[#28252D] hover:bg-[#FFFFFF] border border-transparent hover:border-[#E6E1EC] transition-all cursor-pointer bg-transparent"
                    title="Duplicate version"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleStartRename(ver)}
                    className="p-1.5 rounded-lg text-[#7E778B] hover:text-[#28252D] hover:bg-[#FFFFFF] border border-transparent hover:border-[#E6E1EC] transition-all cursor-pointer bg-transparent"
                    title="Rename version"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>

                  {versions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteVersion(ver.id)}
                      className="p-1.5 rounded-lg text-[#7E778B] hover:text-[#B74747] hover:bg-[#FDF0F0] border border-transparent hover:border-[#F2D2D2]/50 transition-all cursor-pointer bg-transparent"
                      title="Delete version"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Footer ── */}
        <div className="p-4 border-t border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between text-xs text-[#575163]">
          <span>Changes to active version are saved automatically.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] font-bold hover:bg-[#FFFFFF] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

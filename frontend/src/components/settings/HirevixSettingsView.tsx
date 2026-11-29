"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  User,
  Lock,
  Shield,
  Download,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Mail,
  KeyRound,
  LogOut,
  Sliders,
  Bell,
  CreditCard,
  Activity,
  Save,
} from "lucide-react";
import { HirevixAppShell } from "@/src/components/layout/HirevixAppShell";
import { AccountHubNav } from "@/src/components/account/AccountHubNav";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { useCookieConsent } from "@/src/context/ConsentContext";
import toast from "react-hot-toast";

type SettingsSection = "general" | "security" | "privacy";

function formatProviderName(providerId: string): string {
  switch (providerId) {
    case "google.com":
      return "Google Workspace / Gmail";
    case "github.com":
      return "GitHub";
    case "microsoft.com":
      return "Microsoft";
    case "password":
      return "Email & Password";
    case "phone":
      return "Phone OTP";
    default:
      return providerId;
  }
}

export function HirevixSettingsView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlTab = searchParams?.get("tab");

  const { user, sendResetEmail, signOut } = useFirebaseAuth();
  const { openPreferences, categories, policyConfig, consent } = useCookieConsent();
  const profile = useCareerProfileStore((s) => s.profile);
  const updateProfileSection = useCareerProfileStore((s) => s.updateProfileSection);
  const resetForNewResume = useCareerProfileStore((s) => s.resetForNewResume);
  const savedJobs = useSavedJobsStore((s) => s.savedJobs);
  const clearAllSavedJobs = useSavedJobsStore((s) => s.clearAllSavedJobs);
  const learningState = useLearningStore();

  const [activeSection, setActiveSection] = useState<SettingsSection>("general");

  // Bridge legacy ?tab= links cleanly into dedicated modules
  useEffect(() => {
    if (urlTab === "notifications") {
      router.replace("/notifications");
    } else if (urlTab === "goals" || urlTab === "preferences") {
      router.replace("/preferences");
    } else if (urlTab === "subscription" || urlTab === "billing") {
      router.replace("/billing");
    } else if (urlTab === "security") {
      setActiveSection("security");
    } else if (urlTab === "privacy") {
      setActiveSection("privacy");
    }
  }, [urlTab, router]);

  const initialName =
    user?.displayName ||
    (profile?.personalInfo?.name && profile.personalInfo.name !== "Candidate Profile"
      ? profile.personalInfo.name
      : "");

  const [displayName, setDisplayName] = useState(initialName);
  const [phone, setPhone] = useState(profile?.personalInfo?.phone || "");
  const [savingGeneral, setSavingGeneral] = useState(false);

  const [sendingReset, setSendingReset] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const userEmail = user?.email || profile?.personalInfo?.email || "";
  const linkedProviders = user?.providerData || [];

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      toast.error("Display name cannot be empty.");
      return;
    }
    try {
      setSavingGeneral(true);
      updateProfileSection("personal", {
        personalInfo: {
          ...profile.personalInfo,
          name: displayName.trim(),
          email: userEmail,
          phone: phone.trim(),
        },
      });
      toast.success("Account contact details updated");
    } catch (err: any) {
      toast.error(err?.message || "Failed to update account details");
    } finally {
      setSavingGeneral(false);
    }
  };

  const handleSendPasswordReset = async () => {
    if (!userEmail) {
      toast.error("No email address associated with this session.");
      return;
    }
    try {
      setSendingReset(true);
      await sendResetEmail(userEmail);
      setResetSent(true);
      toast.success(`Password reset link sent to ${userEmail}`);
    } catch (err: any) {
      toast.error(err?.message || "Could not dispatch password reset email.");
    } finally {
      setSendingReset(false);
    }
  };

  const handleExportData = () => {
    try {
      const exportPayload = {
        exportedAt: new Date().toISOString(),
        account: {
          uid: user?.uid || null,
          email: userEmail || null,
          emailVerified: Boolean(user?.emailVerified),
          providers: linkedProviders.map((p) => p.providerId),
        },
        careerProfile: profile,
        savedJobs,
        learningProgress: {
          activePathId: learningState.activePathId,
          enrolledPathIds: learningState.enrolledPathIds,
          completedModuleIds: learningState.completedModuleIds,
          savedResourceIds: learningState.savedResourceIds,
        },
      };
      const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hirevix-candidate-export-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Candidate data archive downloaded");
    } catch {
      toast.error("Failed to generate export file");
    }
  };

  const handleConfirmClearWorkspace = () => {
    try {
      resetForNewResume();
      clearAllSavedJobs();
      setConfirmClearOpen(false);
      toast.success("Local browser caches and saved drafts cleared");
    } catch {
      toast.error("Failed to clear workspace data");
    }
  };

  const sections = [
    { id: "general" as const, label: "General Account", icon: User },
    { id: "security" as const, label: "Login & Security", icon: Lock },
    { id: "privacy" as const, label: "Privacy & Data Control", icon: Shield },
  ];

  return (
    <HirevixAppShell showNextBestAction={false}>
      <div className="max-w-7xl mx-auto pb-20 text-left">
        <AccountHubNav activeTab="settings" />

        <div className="space-y-8">
          {/* Header */}
          <div className="pb-4 border-b border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#17143F] tracking-tight m-0">
                Account Settings
              </h1>
              <p className="text-xs sm:text-sm text-[#51607A] mt-1 m-0 max-w-2xl">
                Manage general account information, connected login methods, password recovery, and personal data exports.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar Navigation (3 cols) */}
            <aside className="lg:col-span-3 space-y-4">
              <div className="bg-white rounded-[20px] border border-[#E9E2FF] p-3 shadow-2xs space-y-1">
                {sections.map((sec) => {
                  const Icon = sec.icon;
                  const active = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setActiveSection(sec.id)}
                      className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer border-none ${
                        active
                          ? "bg-[#6941F5] text-white shadow-xs"
                          : "bg-transparent text-[#51607A] hover:bg-[#FAF8FF] hover:text-[#17143F]"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${active ? "text-white" : "text-[#6941F5]"}`} />
                      <span>{sec.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dedicated Companion Account Links */}
              <div className="p-4 rounded-[20px] bg-[#FAF8FF] border border-[#E9E2FF] space-y-2 text-xs">
                <span className="font-bold text-[#17143F] block pb-1">
                  Related Account Modules
                </span>
                {[
                  { label: "Work & Career Preferences", href: "/preferences", icon: Sliders },
                  { label: "Notifications & Channels", href: "/notifications", icon: Bell },
                  { label: "Subscription & Billing", href: "/billing", icon: CreditCard },
                  { label: "Usage & Daily Quotas", href: "/usage", icon: Activity },
                ].map((link) => {
                  const LIcon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-2 p-2 rounded-xl bg-white border border-[#E9E2FF] hover:border-[#6941F5]/40 text-[#17143F] hover:text-[#6941F5] font-medium no-underline transition-colors"
                    >
                      <LIcon className="w-3.5 h-3.5 text-[#6941F5]" />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
              </div>
            </aside>

            {/* Right Active Panel (9 cols) */}
            <div className="lg:col-span-9 bg-white rounded-[20px] border border-[#E9E2FF] p-6 sm:p-8 shadow-2xs space-y-6 text-xs">
              {/* 1. GENERAL ACCOUNT */}
              {activeSection === "general" && (
                <form onSubmit={handleSaveGeneral} className="space-y-6">
                  <div className="pb-3 border-b border-[#F0ECFF]">
                    <h2 className="text-lg font-bold text-[#17143F] m-0">
                      General Account Information
                    </h2>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">
                      Primary contact identity associated with your Hyrevix session.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#17143F]">
                        Account Display Name
                      </label>
                      <input
                        type="text"
                        required
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#17143F]">
                        Primary Contact Phone
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Optional contact number"
                        className="w-full p-2.5 rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#17143F]">
                        Account Email Address
                      </label>
                      <div className="flex items-center gap-2 p-2.5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] text-[#51607A]">
                        <Mail className="w-3.5 h-3.5 text-[#6941F5] shrink-0" />
                        <span className="truncate flex-1">
                          {userEmail || "Not signed in"}
                        </span>
                        {user?.emailVerified && (
                          <span className="px-2 py-0.2 rounded-full bg-[#FAF8FF] text-[#10B981] text-[10px] font-bold shrink-0">
                            Verified
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#17143F]">
                        Account Identifier
                      </label>
                      <div className="p-2.5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] font-mono text-[11px] text-[#51607A] truncate">
                        {user?.uid || "Local guest session"}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end border-t border-[#F0ECFF]">
                    <button
                      type="submit"
                      disabled={savingGeneral}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white font-semibold shadow-xs cursor-pointer border-none disabled:opacity-50"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{savingGeneral ? "Saving..." : "Save Account Info"}</span>
                    </button>
                  </div>
                </form>
              )}

              {/* 2. LOGIN & SECURITY */}
              {activeSection === "security" && (
                <div className="space-y-6">
                  <div className="pb-3 border-b border-[#F0ECFF]">
                    <h2 className="text-lg font-bold text-[#17143F] m-0">
                      Login, Authentication &amp; Password
                    </h2>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">
                      Connected identity providers and password recovery backed by Firebase Authentication.
                    </p>
                  </div>

                  {/* Connected Auth Providers */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-[#17143F] uppercase tracking-wider font-mono m-0">
                      Connected Sign-In Methods
                    </h3>

                    {linkedProviders.length > 0 ? (
                      <div className="space-y-2">
                        {linkedProviders.map((provider, idx) => (
                          <div
                            key={`${provider.providerId}-${idx}`}
                            className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between gap-3"
                          >
                            <div>
                              <div className="font-bold text-[#17143F]">
                                {formatProviderName(provider.providerId)}
                              </div>
                              <div className="text-[11px] text-[#51607A]">
                                {provider.email || userEmail || "Connected account"}
                              </div>
                            </div>
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF8FF] text-[#10B981] text-[10px] font-bold">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Connected</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between gap-3">
                        <div>
                          <div className="font-bold text-[#17143F]">
                            No active authenticated provider detected
                          </div>
                          <div className="text-[11px] text-[#51607A]">
                            Sign in to link Google, GitHub, Microsoft, or Email credentials.
                          </div>
                        </div>
                        <Link
                          href="/login"
                          className="px-4 py-1.5 rounded-full bg-[#6941F5] text-white font-semibold no-underline"
                        >
                          Sign In
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Password Recovery */}
                  <div className="p-4 rounded-xl bg-white border border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <div className="font-bold text-[#17143F] flex items-center gap-1.5">
                        <KeyRound className="w-3.5 h-3.5 text-[#6941F5]" />
                        <span>Password Reset &amp; Recovery</span>
                      </div>
                      <p className="text-[11px] text-[#51607A] m-0">
                        {userEmail
                          ? `Send an encrypted password reset link to ${userEmail}.`
                          : "Sign in with an email account to request password resets."}
                      </p>
                      {resetSent && (
                        <p className="text-[11px] text-[#10B981] font-semibold m-0 pt-1">
                          Reset link dispatched. Check your inbox and spam folder.
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={!userEmail || sendingReset}
                      onClick={handleSendPasswordReset}
                      className="px-4 py-2 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] font-semibold cursor-pointer shrink-0 disabled:opacity-50"
                    >
                      {sendingReset ? "Sending..." : "Send Reset Email"}
                    </button>
                  </div>

                  {/* Session Sign Out */}
                  <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="font-bold text-[#17143F]">Current Session</div>
                      <div className="text-[11px] text-[#51607A]">
                        Sign out of this browser and clear active client tokens.
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await signOut?.();
                        router.push("/");
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FEF2F2] border border-[#E9E2FF] hover:border-[#DC2626]/30 text-[#DC2626] font-semibold cursor-pointer shrink-0"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}

              {/* 3. PRIVACY & DATA CONTROL */}
              {activeSection === "privacy" && (
                <div className="space-y-6">
                  <div className="pb-3 border-b border-[#F0ECFF]">
                    <h2 className="text-lg font-bold text-[#17143F] m-0">
                      Privacy &amp; Data Ownership
                    </h2>
                    <p className="text-xs text-[#51607A] m-0 mt-0.5">
                      Control passport visibility, export candidate records, or reset local workspace state.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#10B981]/25 space-y-1">
                    <div className="font-bold text-[#10B981] flex items-center gap-1.5">
                      <Shield className="w-4 h-4" />
                      <span>Data Protection Standard</span>
                    </div>
                    <p className="text-[11px] text-[#17143F] m-0 leading-relaxed">
                      Uploaded resumes and profile attributes are used solely for ATS scoring, job alignment, and career roadmap calculations. Your records are never sold to third-party data brokers.
                    </p>
                  </div>

                  {/* Skill Passport Visibility */}
                  <div className="p-4 rounded-xl bg-white border border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="font-bold text-[#17143F]">
                        Skill Passport Public Visibility
                      </div>
                      <div className="text-[11px] text-[#51607A] mt-0.5">
                        Manage which projects, credentials, and verified skills appear on your shareable link.
                      </div>
                    </div>
                    <Link
                      href="/career/skill-passport"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white font-semibold no-underline shrink-0"
                    >
                      <span>Manage Passport</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Cookie & Telemetry Consent Preferences */}
                  <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#0F172A]">
                          Cookie &amp; Telemetry Preferences
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[10px] font-mono text-[#475569]">
                          Policy v{policyConfig.policyVersion}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#51607A]">
                        Status:{" "}
                        <strong className="text-[#0F172A] capitalize">
                          {consent?.status ? consent.status.replace(/_/g, " ") : "Essential Only"}
                        </strong>{" "}
                        &middot; Functional: {categories.functional ? "On" : "Off"} &middot; Analytics:{" "}
                        {categories.analytics ? "On" : "Off"} &middot; Performance:{" "}
                        {categories.performance ? "On" : "Off"} &middot; Marketing:{" "}
                        {categories.marketing ? "On" : "Off"}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Link
                        href="/cookies"
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] font-semibold no-underline"
                      >
                        <span>Policy</span>
                      </Link>
                      <button
                        type="button"
                        onClick={openPreferences}
                        data-testid="settings-manage-cookies"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white font-semibold cursor-pointer border-none"
                      >
                        <Sliders className="w-3.5 h-3.5" />
                        <span>Manage Cookies</span>
                      </button>
                    </div>
                  </div>

                  {/* Export JSON */}
                  <div className="p-4 rounded-xl bg-white border border-[#E9E2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="font-bold text-[#17143F]">
                        Export Candidate Workspace Archive
                      </div>
                      <div className="text-[11px] text-[#51607A] mt-0.5">
                        Download your career profile, saved jobs, and learning progress as structured JSON.
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleExportData}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] font-semibold cursor-pointer shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download JSON</span>
                    </button>
                  </div>

                  {/* Clear Local Data with Explicit Confirmation */}
                  <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="font-bold text-[#DC2626]">
                          Clear Local Workspace Caches
                        </div>
                        <div className="text-[11px] text-[#51607A] mt-0.5">
                          Clears saved resume drafts, local analysis caches, and saved jobs stored in this browser.
                        </div>
                      </div>
                      {!confirmClearOpen && (
                        <button
                          type="button"
                          onClick={() => setConfirmClearOpen(true)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#DC2626] hover:bg-rose-700 text-white font-semibold cursor-pointer border-none shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Clear Data</span>
                        </button>
                      )}
                    </div>

                    {confirmClearOpen && (
                      <div className="p-3.5 rounded-xl bg-white border border-[#DC2626]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-2 text-[#17143F]">
                          <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                          <span>
                            Confirm clearing local browser drafts and saved jobs? This cannot be undone locally.
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setConfirmClearOpen(false)}
                            className="px-3.5 py-1.5 rounded-full bg-white border border-[#E9E2FF] text-[#51607A] font-semibold cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={handleConfirmClearWorkspace}
                            className="px-4 py-1.5 rounded-full bg-[#DC2626] text-white font-semibold cursor-pointer border-none"
                          >
                            Yes, Clear Now
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </HirevixAppShell>
  );
}

export default HirevixSettingsView;

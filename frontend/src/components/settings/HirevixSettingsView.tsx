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
          <div className="pb-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-ink-950 tracking-tight m-0">
                Account Settings
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 mt-1 m-0 max-w-2xl">
                Manage general account information, connected login methods, password recovery, and personal data exports.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar Navigation (3 cols) */}
            <aside className="lg:col-span-3 space-y-4">
              <div className="bg-surface rounded-[20px] border border-line p-3 shadow-2xs space-y-1">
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
                          ? "bg-primary-600 text-white shadow-xs"
                          : "bg-transparent text-ink-600 hover:bg-subtle hover:text-ink-950"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${active ? "text-white" : "text-primary-600"}`} />
                      <span>{sec.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dedicated Companion Account Links */}
              <div className="p-4 rounded-[20px] bg-subtle border border-line space-y-2 text-xs">
                <span className="font-bold text-ink-950 block pb-1">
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
                      className="flex items-center gap-2 p-2 rounded-xl bg-surface border border-line hover:border-primary-400 text-ink-950 hover:text-primary-600 font-medium no-underline transition-colors"
                    >
                      <LIcon className="w-3.5 h-3.5 text-primary-600" />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
              </div>
            </aside>

            {/* Right Active Panel (9 cols) */}
            <div className="lg:col-span-9 bg-surface rounded-[20px] border border-line p-6 sm:p-8 shadow-level-1 space-y-6 text-xs">
              {/* 1. GENERAL ACCOUNT */}
              {activeSection === "general" && (
                <form onSubmit={handleSaveGeneral} className="space-y-6">
                  <div className="pb-3 border-b border-[#E8DFF0]">
                    <h2 className="text-lg font-bold text-[#28252D] m-0">
                      General Account Information
                    </h2>
                    <p className="text-xs text-[#575163] m-0 mt-0.5">
                      Primary contact identity associated with your Hirevix. session.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#28252D]">
                        Account Display Name
                      </label>
                      <input
                        type="text"
                        required
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#28252D]">
                        Primary Contact Phone
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Optional contact number"
                        className="w-full p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#28252D]">
                        Account Email Address
                      </label>
                      <div className="flex items-center gap-2 p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#575163]">
                        <Mail className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
                        <span className="truncate flex-1">
                          {userEmail || "Not signed in"}
                        </span>
                        {user?.emailVerified && (
                          <span className="px-2 py-0.2 rounded-full bg-[#FFFFFF] text-[#10B981] text-[10px] font-bold shrink-0">
                            Verified
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#28252D]">
                        Account Identifier
                      </label>
                      <div className="p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] font-mono text-[11px] text-[#575163] truncate">
                        {user?.uid || "Local guest session"}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end border-t border-[#E8DFF0]">
                    <button
                      type="submit"
                      disabled={savingGeneral}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white font-semibold shadow-xs cursor-pointer border-none disabled:opacity-50"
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
                  <div className="pb-3 border-b border-[#E8DFF0]">
                    <h2 className="text-lg font-bold text-[#28252D] m-0">
                      Login, Authentication &amp; Password
                    </h2>
                    <p className="text-xs text-[#575163] m-0 mt-0.5">
                      Connected identity providers and password recovery backed by Firebase Authentication.
                    </p>
                  </div>

                  {/* Connected Auth Providers */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-[#28252D] uppercase tracking-wider font-mono m-0">
                      Connected Sign-In Methods
                    </h3>

                    {linkedProviders.length > 0 ? (
                      <div className="space-y-2">
                        {linkedProviders.map((provider, idx) => (
                          <div
                            key={`${provider.providerId}-${idx}`}
                            className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between gap-3"
                          >
                            <div>
                              <div className="font-bold text-[#28252D]">
                                {formatProviderName(provider.providerId)}
                              </div>
                              <div className="text-[11px] text-[#575163]">
                                {provider.email || userEmail || "Connected account"}
                              </div>
                            </div>
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFFFFF] text-[#10B981] text-[10px] font-bold">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Connected</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-between gap-3">
                        <div>
                          <div className="font-bold text-[#28252D]">
                            No active authenticated provider detected
                          </div>
                          <div className="text-[11px] text-[#575163]">
                            Sign in to link Google, GitHub, Microsoft, or Email credentials.
                          </div>
                        </div>
                        <Link
                          href="/login"
                          className="px-4 py-1.5 rounded-full bg-[#5F4A8B] text-white font-semibold no-underline"
                        >
                          Sign In
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Password Recovery */}
                  <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <div className="font-bold text-[#28252D] flex items-center gap-1.5">
                        <KeyRound className="w-3.5 h-3.5 text-[#5F4A8B]" />
                        <span>Password Reset &amp; Recovery</span>
                      </div>
                      <p className="text-[11px] text-[#575163] m-0">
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
                      className="px-4 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-semibold cursor-pointer shrink-0 disabled:opacity-50"
                    >
                      {sendingReset ? "Sending..." : "Send Reset Email"}
                    </button>
                  </div>

                  {/* Session Sign Out */}
                  <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="font-bold text-[#28252D]">Current Session</div>
                      <div className="text-[11px] text-[#575163]">
                        Sign out of this browser and clear active client tokens.
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await signOut?.();
                        router.push("/");
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#FEF2F2] border border-[#E6E1EC] hover:border-[#DC2626]/30 text-[#DC2626] font-semibold cursor-pointer shrink-0"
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
                  <div className="pb-3 border-b border-[#E8DFF0]">
                    <h2 className="text-lg font-bold text-[#28252D] m-0">
                      Privacy &amp; Data Ownership
                    </h2>
                    <p className="text-xs text-[#575163] m-0 mt-0.5">
                      Control passport visibility, export candidate records, or reset local workspace state.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#10B981]/25 space-y-1">
                    <div className="font-bold text-[#10B981] flex items-center gap-1.5">
                      <Shield className="w-4 h-4" />
                      <span>Data Protection Standard</span>
                    </div>
                    <p className="text-[11px] text-[#28252D] m-0 leading-relaxed">
                      Uploaded resumes and profile attributes are used solely for ATS scoring, job alignment, and career roadmap calculations. Your records are never sold to third-party data brokers.
                    </p>
                  </div>

                  {/* Skill Passport Visibility */}
                  <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="font-bold text-[#28252D]">
                        Skill Passport Public Visibility
                      </div>
                      <div className="text-[11px] text-[#575163] mt-0.5">
                        Manage which projects, credentials, and verified skills appear on your shareable link.
                      </div>
                    </div>
                    <Link
                      href="/career/skill-passport"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white font-semibold no-underline shrink-0"
                    >
                      <span>Manage Passport</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Cookie & Telemetry Consent Preferences */}
                  <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#28252D]">
                          Cookie &amp; Telemetry Preferences
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[10px] font-mono text-[#575163]">
                          Policy v{policyConfig.policyVersion}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#575163]">
                        Status:{" "}
                        <strong className="text-[#28252D] capitalize">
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
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] font-semibold no-underline"
                      >
                        <span>Policy</span>
                      </Link>
                      <button
                        type="button"
                        onClick={openPreferences}
                        data-testid="settings-manage-cookies"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white font-semibold cursor-pointer border-none"
                      >
                        <Sliders className="w-3.5 h-3.5" />
                        <span>Manage Cookies</span>
                      </button>
                    </div>
                  </div>

                  {/* Export JSON */}
                  <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="font-bold text-[#28252D]">
                        Export Candidate Workspace Archive
                      </div>
                      <div className="text-[11px] text-[#575163] mt-0.5">
                        Download your career profile, saved jobs, and learning progress as structured JSON.
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleExportData}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-semibold cursor-pointer shrink-0"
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
                        <div className="text-[11px] text-[#575163] mt-0.5">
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
                      <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DC2626]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-2 text-[#28252D]">
                          <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                          <span>
                            Confirm clearing local browser drafts and saved jobs? This cannot be undone locally.
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setConfirmClearOpen(false)}
                            className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] font-semibold cursor-pointer"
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

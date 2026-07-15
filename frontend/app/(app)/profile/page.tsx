"use client";
import React, { useState } from "react";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { Progress } from "@/src/components/ui/Progress";
import { Tabs } from "@/src/components/ui/Tabs";

const RESUME_HISTORY = [
  { name: "alex_resume_v3.pdf", date: "Jul 10, 2026", ats: 88, career: 82, version: "v3" },
  { name: "alex_resume_v2.pdf", date: "Jun 28, 2026", ats: 74, career: 70, version: "v2" },
  { name: "alex_resume_v1.pdf", date: "Jun 01, 2026", ats: 61, career: 57, version: "v1" },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("personal");
  const [name, setName] = useState("Alex Rivera");
  const [email, setEmail] = useState("alex@gmail.com");
  const [title, setTitle] = useState("Senior Frontend Engineer");
  const [location, setLocation] = useState("San Francisco, CA");

  const tabs = [
    { id: "personal", label: "Personal" },
    { id: "experience", label: "Experience" },
    { id: "resume", label: "Resume History" },
    { id: "security", label: "Security" },
    { id: "subscription", label: "Subscription" },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Profile Header */}
      <div
        className="rounded-2xl p-8 flex items-center gap-6 border border-border-dark relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at 100% 0%, rgba(107,18,56,0.2) 0%, transparent 60%), var(--bg-surface)",
        }}
      >
        {/* Avatar */}
        <div className="w-20 h-20 rounded-full bg-burgundy flex items-center justify-center text-white font-black text-2xl font-heading flex-shrink-0 border-2 border-burgundy-light shadow-glow">
          AR
        </div>
        <div className="flex-1">
          <h1 className="font-heading text-2xl font-bold text-white">{name}</h1>
          <p className="text-sm text-text-secondary mt-1">{title} · {location}</p>
          <div className="flex gap-2 mt-3">
            <Badge variant="burgundy">Pro Plan</Badge>
            <Badge variant="success">Active</Badge>
          </div>
        </div>
        <div className="flex flex-col gap-2 items-end">
          <div className="text-right">
            <span className="text-[10px] text-text-muted uppercase tracking-widest block">Career Score</span>
            <span className="text-3xl font-bold font-numbers text-white">82</span>
          </div>
          <Button variant="outline" className="text-xs">Upload New Photo</Button>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Resumes Uploaded", value: "3" },
          { label: "Interviews Completed", value: "7" },
          { label: "Jobs Applied", value: "12" },
          { label: "Skills Tracked", value: "24" },
        ].map((s, i) => (
          <Card key={i} className="glass p-4 text-center border-border-dark">
            <span className="text-2xl font-bold font-numbers text-white block">{s.value}</span>
            <span className="text-[10px] text-text-muted uppercase tracking-wider block mt-1">{s.label}</span>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Personal Info */}
      {activeTab === "personal" && (
        <Card className="glass p-6 border-border-dark">
          <h3 className="font-heading font-bold text-base text-white mb-5">Personal Information</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input label="Job Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
            <Input label="LinkedIn URL" placeholder="https://linkedin.com/in/..." />
            <Input label="GitHub URL" placeholder="https://github.com/..." />
          </div>
          <div className="flex justify-end mt-6">
            <Button variant="primary">Save Changes</Button>
          </div>
        </Card>
      )}

      {/* Experience */}
      {activeTab === "experience" && (
        <Card className="glass p-6 border-border-dark">
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-heading font-bold text-base text-white">Experience & Skills</h3>
            <Button variant="outline" className="text-xs">Add Entry</Button>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { company: "Vercel", role: "Senior Frontend Engineer", period: "2024–Present", skills: ["Next.js", "TypeScript", "Vercel Edge"] },
              { company: "Stripe", role: "Frontend Engineer", period: "2022–2024", skills: ["React", "GraphQL", "Tailwind"] },
            ].map((exp, i) => (
              <div key={i} className="p-5 rounded-xl border border-border-dark bg-surface-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-white">{exp.role}</h4>
                    <p className="text-xs text-text-muted">{exp.company} · {exp.period}</p>
                  </div>
                  <Button variant="ghost" className="text-xs py-1 px-3">Edit</Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {exp.skills.map((sk) => (
                    <Badge key={sk} variant="burgundy">{sk}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Resume History */}
      {activeTab === "resume" && (
        <Card className="glass p-6 border-border-dark">
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-heading font-bold text-base text-white">Resume Version History</h3>
            <Badge variant="burgundy">{RESUME_HISTORY.length} versions</Badge>
          </div>
          <div className="flex flex-col gap-3">
            {RESUME_HISTORY.map((r, i) => (
              <div key={i} className="p-5 rounded-xl border border-border-dark bg-surface-1 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{r.name}</h4>
                    {i === 0 && <Badge variant="success">Current</Badge>}
                  </div>
                  <p className="text-xs text-text-muted mt-1">Uploaded {r.date}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <span className="text-xs font-bold font-numbers text-white block">{r.ats}</span>
                    <span className="text-[9px] text-text-muted uppercase tracking-wider">ATS</span>
                  </div>
                  <div className="text-center">
                    <span className="text-xs font-bold font-numbers text-white block">{r.career}</span>
                    <span className="text-[9px] text-text-muted uppercase tracking-wider">Score</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" className="text-xs py-1 px-3">Download</Button>
                    <Button variant="outline" className="text-xs py-1 px-3">Compare</Button>
                    {i !== 0 && (
                      <Button variant="ghost" className="text-xs py-1 px-3 text-error hover:text-error">Delete</Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Security */}
      {activeTab === "security" && (
        <div className="flex flex-col gap-4">
          <Card className="glass p-6 border-border-dark">
            <h3 className="font-heading font-bold text-base text-white mb-5">Security Settings</h3>
            <div className="flex flex-col gap-4">
              <Input label="Current Password" type="password" placeholder="••••••••" />
              <Input label="New Password" type="password" placeholder="••••••••" />
              <Input label="Confirm New Password" type="password" placeholder="••••••••" />
              <Button variant="primary" className="w-fit">Update Password</Button>
            </div>
          </Card>
          <Card className="glass p-6 border-border-dark">
            <h3 className="font-heading font-bold text-sm text-white mb-2">Connected Accounts</h3>
            <p className="text-xs text-text-muted mb-4">Manage your social auth providers</p>
            <div className="flex flex-col gap-2">
              {[
                { name: "Google", connected: true },
                { name: "GitHub", connected: false },
              ].map((acc) => (
                <div key={acc.name} className="flex items-center justify-between p-4 rounded-xl border border-border-dark bg-surface-1">
                  <span className="text-sm font-semibold text-white">{acc.name}</span>
                  <Button variant={acc.connected ? "outline" : "ghost"} className="text-xs py-1 px-3">
                    {acc.connected ? "Disconnect" : "Connect"}
                  </Button>
                </div>
              ))}
            </div>
          </Card>
          <Card className="glass p-6 border-border-dark border-error/30">
            <h3 className="font-heading font-bold text-sm text-error mb-2">Danger Zone</h3>
            <p className="text-xs text-text-muted mb-4">Permanently delete your account and all associated data.</p>
            <Button variant="danger" className="text-xs">Delete Account</Button>
          </Card>
        </div>
      )}

      {/* Subscription */}
      {activeTab === "subscription" && (
        <Card className="glass p-6 border-border-dark">
          <h3 className="font-heading font-bold text-base text-white mb-5">Subscription & Billing</h3>
          <div className="p-5 rounded-xl border border-burgundy-light bg-burgundy-muted flex items-center justify-between mb-6">
            <div>
              <h4 className="font-heading font-bold text-white">Pro Plan</h4>
              <p className="text-xs text-text-secondary mt-0.5">$49/mo · Renews August 10, 2026</p>
            </div>
            <Badge variant="burgundy">Active</Badge>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">Manage Billing</Button>
            <Button variant="ghost" className="text-error">Cancel Plan</Button>
          </div>
        </Card>
      )}
    </div>
  );
}

"use client";
import React, { useState } from "react";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";

export default function SettingsPage() {
  const [dbStatus, setDbStatus] = useState("Connected");
  const [apiKey, setApiKey] = useState("••••••••••••••••••••••••••••••••");
  const [showKey, setShowKey] = useState(false);

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8 animate-fade-in">
      <div className="flex flex-col gap-2 pb-4 border-b border-white/[0.04]">
        <h1 className="font-heading text-3xl font-bold text-text-primary leading-none mb-1">Workspace Settings</h1>
        <p className="text-sm text-text-secondary">Manage data synchronization settings, AI API tokens, and privacy configurations.</p>
      </div>

      <div className="grid md:grid-cols-12 gap-6">
        {/* Left menu */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <Card className="glass p-6">
            <h3 className="font-heading font-bold text-sm text-text-primary mb-4 uppercase tracking-wider">Settings Menu</h3>
            <div className="flex flex-col gap-2 text-xs font-semibold text-text-secondary">
              <span className="px-3 py-2 bg-surface-3 rounded-lg text-text-primary border border-border-dark cursor-pointer">Ecosystem Sync</span>
              <span className="px-3 py-2 hover:bg-surface-3 hover:text-text-primary rounded-lg cursor-pointer transition-colors">Privacy & Data</span>
              <span className="px-3 py-2 hover:bg-surface-3 hover:text-text-primary rounded-lg cursor-pointer transition-colors">Integrations</span>
            </div>
          </Card>
        </div>

        {/* Configurations pane */}
        <div className="md:col-span-8">
          <Card className="glass p-6 sm:p-8" hoverEffect={false}>
            <h3 className="font-heading text-lg font-bold text-text-primary border-b border-border-dark pb-3 mb-6">
              AI Configuration Details
            </h3>

            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-text-secondary mb-1">Ecosystem Database Status</span>
                <div className="flex justify-between items-center p-3 bg-surface-3 border border-border-dark rounded-xl text-xs font-mono">
                  <span>SQLite Core Database (career_iq.db)</span>
                  <Badge variant="success">{dbStatus}</Badge>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-text-secondary mb-1">Google Gemini API Key</span>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <Input
                      value={showKey ? "AQ.Ab8RN6Kj5IQJkJCSz3rSVvHbaFdn6wK6bTn1Wu-rrgc547N0-Q" : apiKey}
                      readOnly
                      type={showKey ? "text" : "password"}
                    />
                  </div>
                  <Button variant="outline" onClick={() => setShowKey(!showKey)}>
                    {showKey ? "Hide" : "Show"}
                  </Button>
                </div>
              </div>

              <div className="divider-gradient my-4" />

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setDbStatus("Reconnecting...")}>Reconnect DB</Button>
                <Button variant="primary">Save Configuration</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

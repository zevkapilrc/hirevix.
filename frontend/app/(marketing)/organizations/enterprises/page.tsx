"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  ShieldCheck,
  Search,
  SlidersHorizontal,
  Briefcase,
  Clock,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import {
  Button,
  Card,
  Input,
  Select,
  SectionHeader,
  Tag,
  Badge,
} from "@/components/ui";

export default function EnterprisesPage() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#120D2B] font-sans selection:bg-[#FAF8FF] selection:text-[#6941F5]">
      <MarketingNavbar />

      <main id="main-content" className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 text-left">
        <section className="relative isolate overflow-hidden rounded-[28px] bg-white border border-[#E9E2FF] p-6 sm:p-10 shadow-xs mb-16">
          <HomeHeroBackdrop />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono uppercase tracking-wider text-[#10B981] font-semibold">
                Talent Acquisition &amp; Workforce Intelligence
              </span>
              <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#120D2B] mt-2 tracking-tight leading-[1.15]">
                Deterministic resume screening for <span className="text-[#17143F] italic">engineering talent.</span>
              </h1>
              <p className="text-base text-[#6B6585] mt-4 max-w-xl leading-relaxed">
                Cut through candidate keyword stuffing with evidence-grounded resume audits. Benchmark candidate STAR achievements directly against your production requisitions.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                <Badge variant="success">Zero Hallucination</Badge>
                <Badge variant="neutral">Workday &amp; Greenhouse Integration</Badge>
                <Badge variant="wine">28 Deterministic Checks</Badge>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card padding="lg" className="bg-white border-[#E5EAF1] shadow-md">
                <h3 className="font-display font-bold text-xl text-[#120D2B] mb-1">
                  Enterprise Talent Screening
                </h3>
                <p className="text-xs text-[#6B6585] mb-6">
                  Request an enterprise sandbox demo.
                </p>

                {submitted ? (
                  <div className="p-6 bg-[#F0FAF4] rounded-card border border-[#D0F0DE] text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-[#1F8A5B] mx-auto" />
                    <h4 className="font-bold text-sm text-[#120D2B]">Inquiry Sent</h4>
                    <p className="text-xs text-[#6B6585]">
                      Our enterprise engineering team will connect with {email} within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      label="Work Email"
                      placeholder="recruiting@company.com"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <Input
                      label="Company Name"
                      placeholder="e.g. Swiggy, PhonePe, Razorpay"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                    <Select
                      label="Monthly Candidate Volume"
                      options={[
                        { value: "under-100", label: "Under 100 Candidates / mo" },
                        { value: "100-500", label: "100 – 500 Candidates / mo" },
                        { value: "500+", label: "500+ Candidates / mo" },
                      ]}
                    />
                    <Button variant="primary" size="lg" type="submit" className="w-full mt-2">
                      Request enterprise sandbox
                    </Button>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </section>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-16">
          <Card padding="lg">
            <Search className="w-6 h-6 text-[#10B981] mb-3" />
            <h3 className="font-display font-bold text-lg text-[#120D2B]">Requisition Matching</h3>
            <p className="text-xs text-[#6B6585] mt-1 leading-relaxed">
              Direct semantic and keyword alignment against active job requisitions without relying on opaque ranking algorithms.
            </p>
          </Card>

          <Card padding="lg">
            <SlidersHorizontal className="w-6 h-6 text-[#6941F5] mb-3" />
            <h3 className="font-display font-bold text-lg text-[#120D2B]">STAR Evidence Extraction</h3>
            <p className="text-xs text-[#6B6585] mt-1 leading-relaxed">
              Isolates active metrics, verifiable project links, and duty statement ratios with complete candidate transparency.
            </p>
          </Card>

          <Card padding="lg" className="relative border-dashed border-[#E5EAF1]">
            <div className="absolute top-4 right-4">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FDF9F0] text-[#C98A1B] border border-[#FCEECF] font-semibold">
                Coming soon
              </span>
            </div>
            <Clock className="w-6 h-6 text-[#6B6585] mb-3" />
            <h3 className="font-display font-bold text-lg text-[#120D2B]">Workforce Skill Insights</h3>
            <p className="text-xs text-[#6B6585] mt-1 leading-relaxed">
              Internal mobility matching and organizational competency gap tracking. In active engineering development.
            </p>
          </Card>
        </div>
      </main>

      <HirevixFooter />
    </div>
  );
}

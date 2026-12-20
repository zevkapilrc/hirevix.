"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Button,
  Card,
  Input,
  Badge,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Accordion,
  Dialog,
  Drawer,
  FileDropzone,
  Skeleton,
  Tooltip,
  Surface,
  Eyebrow,
  MonogramTile,
  AvatarTile,
  ResumeSheet,
  KanbanCard,
  ChatBubble,
  TestimonialCard,
  PricingCard,
  ScoreRing,
  ScoreBar,
  EmptyState,
} from "@/components/ui";
import { Toast, ToastContainer, ToastProps } from "@/components/ui/Toast";
import {
  ArrowRight,
  ShieldCheck,
  Check,
  AlertCircle,
  FileText,
  SlidersHorizontal,
  Info,
  Sparkles,
  Download,
  Layers,
  Lock,
  Search,
  ExternalLink,
  Bot,
  User,
  Zap,
  Briefcase,
  BookOpen,
  Mic,
  Compass,
} from "lucide-react";

export default function DesignSystemPage() {
  const [activeTab, setActiveTab] = useState("tokens");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastProps[]>([]);
  const [interactiveScore, setInteractiveScore] = useState(84);
  const [isScanningResume, setIsScanningResume] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [sampleFile, setSampleFile] = useState<{ name: string; size: string; rawSize: number } | null>(null);

  const addToast = (type: "success" | "error" | "info" | "warning") => {
    const id = Date.now().toString();
    const newToast: ToastProps = {
      id,
      type,
      title:
        type === "success"
          ? "Resume parsed with 94% precision"
          : type === "error"
          ? "File exceeds 5 MB limit"
          : type === "warning"
          ? "2 ATS token gaps detected in Experience"
          : "Next Best Action generated",
      message:
        type === "success"
          ? "Extracted 12 verifiable bullet points from your PDF."
          : type === "error"
          ? "Please compress your document or export as clean PDF."
          : "Add metrics to bullet #3 to improve recruiter score.",
      duration: 4000,
      onDismiss: (tId) => setToasts((prev) => prev.filter((t) => t.id !== tId)),
    };
    setToasts((prev) => [...prev, newToast]);
  };

  return (
    <Surface variant="canvas" className="py-10 px-4 sm:px-8 lg:px-12">
      {/* Toast Notification Mount */}
      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Navigation & Living Specimen Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E7E3F5]">
          <div>
            <Eyebrow dotColor="bg-[#5B3FD9]">AI CAREER OPERATING SYSTEM</Eyebrow>
            <h1 className="type-page-heading font-heading text-3xl sm:text-4xl lg:text-5xl text-[#575163] tracking-tight leading-[1.1] mt-3">
              Design System &amp; <span className="text-[#5F4A8B]">Living</span> Specimen
            </h1>
            <p className="text-xs sm:text-sm text-[#7E778B] mt-2 max-w-2xl leading-relaxed">
              Hand-crafted visual tokens, textures, depth layers, and accessible primitives built by hand.
              No generic UI templates, no fake clipart, 100% WCAG AA compliant.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link href="/">
              <Button variant="secondary" size="sm">
                Back to Home
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="primary" size="sm">
                Open Dashboard
              </Button>
            </Link>
          </div>
        </header>

        {/* Master Navigation Tabs */}
        <div className="flex justify-start sm:justify-center">
          <Tabs
            variant="pill"
            value={activeTab}
            onChange={setActiveTab}
            tabs={[
              { id: "tokens", label: "01 Tokens & Typography" },
              { id: "surfaces", label: "02 Textures & Depth" },
              { id: "primitives", label: "03 Core Primitives" },
              { id: "cards", label: "04 Specialized Cards" },
            ]}
          />
        </div>

        {/* ═══════════════════════════════════════════════════════════════
           SECTION 1: TOKENS & TYPOGRAPHY
           ═══════════════════════════════════════════════════════════════ */}
        {activeTab === "tokens" && (
          <div className="space-y-12 animate-fade-in">
            {/* Color Palette Grid */}
            <section className="space-y-4 text-left">
              <div className="flex items-center justify-between border-b border-[#E7E3F5] pb-3">
                <div>
                  <h2 className="font-display font-bold text-xl text-[#575163]">
                    1. Brand &amp; Neutral Color Tokens
                  </h2>
                  <p className="text-xs text-[#7E778B]">
                    80% neutral/lavender canvas, 15% violet primary, 5% feature accents.
                  </p>
                </div>
                <span className="text-[10px] font-mono text-[#7E778B] uppercase">
                  Section 4 Tokens
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
                {/* Primary Violet 600 */}
                <div className="card-crafted p-4 space-y-2">
                  <div className="h-14 rounded-xl bg-[#5B3FD9] shadow-xs" />
                  <div className="text-xs font-bold text-[#575163]">Violet 600 (Primary)</div>
                  <div className="text-[10px] font-mono text-[#7E778B]">#5B3FD9</div>
                </div>

                {/* Primary Violet 500 */}
                <div className="card-crafted p-4 space-y-2">
                  <div className="h-14 rounded-xl bg-[#7355EA] shadow-xs" />
                  <div className="text-xs font-bold text-[#575163]">Violet 500</div>
                  <div className="text-[10px] font-mono text-[#7E778B]">#7355EA</div>
                </div>

                {/* Primary Violet 700 */}
                <div className="card-crafted p-4 space-y-2">
                  <div className="h-14 rounded-xl bg-[#392A59] shadow-xs" />
                  <div className="text-xs font-bold text-[#575163]">Violet 700 (Hover)</div>
                  <div className="text-[10px] font-mono text-[#7E778B]">#392A59</div>
                </div>

                {/* Ink 950 */}
                <div className="card-crafted p-4 space-y-2">
                  <div className="h-14 rounded-xl bg-[#5F4A8B] shadow-xs" />
                  <div className="text-xs font-bold text-[#575163]">Ink 950 (Dark Canvas)</div>
                  <div className="text-[10px] font-mono text-[#7E778B]">#28252D</div>
                </div>

                {/* Ink 900 */}
                <div className="card-crafted p-4 space-y-2">
                  <div className="h-14 rounded-xl bg-[#28252D] shadow-xs" />
                  <div className="text-xs font-bold text-[#575163]">Ink 900 (Headings)</div>
                  <div className="text-[10px] font-mono text-[#7E778B]">#28252D</div>
                </div>

                {/* Lavender 50 */}
                <div className="card-crafted p-4 space-y-2">
                  <div className="h-14 rounded-xl bg-[#FFFFFF] border border-[#E7E3F5] shadow-xs" />
                  <div className="text-xs font-bold text-[#575163]">Lavender 50 (Canvas)</div>
                  <div className="text-[10px] font-mono text-[#7E778B]">#FAF8FF</div>
                </div>

                {/* Lavender 100 */}
                <div className="card-crafted p-4 space-y-2">
                  <div className="h-14 rounded-xl bg-[#F3EFFF] border border-[#E8DFF0] shadow-xs" />
                  <div className="text-xs font-bold text-[#575163]">Lavender 100 (Tints)</div>
                  <div className="text-[10px] font-mono text-[#7E778B]">#F3EFFF</div>
                </div>

                {/* Lavender 200 */}
                <div className="card-crafted p-4 space-y-2">
                  <div className="h-14 rounded-xl bg-[#E8DFF0] shadow-xs" />
                  <div className="text-xs font-bold text-[#575163]">Lavender 200 (Borders)</div>
                  <div className="text-[10px] font-mono text-[#7E778B]">#E8DFF0</div>
                </div>

                {/* Border Light */}
                <div className="card-crafted p-4 space-y-2">
                  <div className="h-14 rounded-xl bg-[#E7E3F5] shadow-xs" />
                  <div className="text-xs font-bold text-[#575163]">Hairline Light</div>
                  <div className="text-[10px] font-mono text-[#7E778B]">#E7E3F5 (1px)</div>
                </div>

                {/* Status Success */}
                <div className="card-crafted p-4 space-y-2">
                  <div className="h-14 rounded-xl bg-[#16A34A] shadow-xs" />
                  <div className="text-xs font-bold text-[#575163]">Status Success</div>
                  <div className="text-[10px] font-mono text-[#7E778B]">#16A34A</div>
                </div>

                {/* Status Warning */}
                <div className="card-crafted p-4 space-y-2">
                  <div className="h-14 rounded-xl bg-[#F59E0B] shadow-xs" />
                  <div className="text-xs font-bold text-[#575163]">Status Warning</div>
                  <div className="text-[10px] font-mono text-[#7E778B]">#F59E0B</div>
                </div>

                {/* Warm Peach Highlight */}
                <div className="card-crafted p-4 space-y-2">
                  <div className="h-14 rounded-xl bg-[#FFB88A] shadow-xs" />
                  <div className="text-xs font-bold text-[#575163]">Warm Peach (Accent)</div>
                  <div className="text-[10px] font-mono text-[#7E778B]">#FFB88A (max 1/page)</div>
                </div>
              </div>
            </section>

            {/* Feature Accents (Tiny Doses) */}
            <section className="space-y-4 text-left">
              <div className="border-b border-[#E7E3F5] pb-3">
                <h2 className="font-display font-bold text-xl text-[#575163]">
                  2. Feature Accent Tokens (Tiny Doses Only)
                </h2>
                <p className="text-xs text-[#7E778B]">
                  Used exclusively for icon tiles, chart series, and tags. Never as giant background washes.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="card-crafted p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F3EFFF] text-[#7355EA] border border-[#E8DFF0] flex items-center justify-center font-bold">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#575163]">Resume</div>
                    <div className="text-[10px] font-mono text-[#7355EA]">#7355EA Violet</div>
                  </div>
                </div>

                <div className="card-crafted p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] border border-[#E0E7FF] flex items-center justify-center font-bold">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#575163]">Career</div>
                    <div className="text-[10px] font-mono text-[#5F4A8B]">#5F4A8B Indigo</div>
                  </div>
                </div>

                <div className="card-crafted p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FDF0F0] text-[#E5457B] border border-[#FFE4E6] flex items-center justify-center font-bold">
                    <Mic className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#575163]">Interview</div>
                    <div className="text-[10px] font-mono text-[#E5457B]">#E5457B Rose</div>
                  </div>
                </div>

                <div className="card-crafted p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#ECF5F0] text-[#0D9488] border border-[#CBE3D6] flex items-center justify-center font-bold">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#575163]">Jobs</div>
                    <div className="text-[10px] font-mono text-[#0D9488]">#0D9488 Teal</div>
                  </div>
                </div>

                <div className="card-crafted p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] text-[#F59E0B] border border-[#FEF3C7] flex items-center justify-center font-bold">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#575163]">Learning</div>
                    <div className="text-[10px] font-mono text-[#F59E0B]">#F59E0B Amber</div>
                  </div>
                </div>

                <div className="card-crafted p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F0F9FF] text-[#0EA5E9] border border-[#E0F2FE] flex items-center justify-center font-bold">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#575163]">Tools</div>
                    <div className="text-[10px] font-mono text-[#0EA5E9]">#0EA5E9 Sky</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Typography Specimen */}
            <section className="space-y-6 text-left">
              <div className="border-b border-[#E7E3F5] pb-3">
                <h2 className="type-section-heading font-heading text-xl text-[#575163]">
                  3. Typography System
                </h2>
                <p className="text-xs text-[#7E778B]">
                  Manrope (Hero 750, Page Headings 700, Section Headings 600), Inter (Body 400, Navigation 500, Buttons 600, Dashboard Numbers 600), Geist Mono (Technical Labels 400).
                </p>
              </div>

              <div className="card-crafted p-8 space-y-6">
                <div>
                  <span className="text-[10px] font-mono text-[#7E778B] uppercase tracking-wider block mb-1">
                    Hero Heading (Manrope 750)
                  </span>
                  <h1 data-typography-role="hero" className="type-hero font-hero text-3xl sm:text-5xl lg:text-6xl text-[#575163] tracking-tight leading-[1.08]">
                    Land the job you <span className="text-[#5F4A8B]">actually</span> want.
                  </h1>
                </div>

                <div className="border-t border-[#E7E3F5] pt-4">
                  <span className="text-[10px] font-mono text-[#7E778B] uppercase tracking-wider block mb-1">
                    Section Heading (Manrope 600)
                  </span>
                  <h2 className="type-section-heading font-heading text-2xl sm:text-3xl text-[#575163] tracking-tight">
                    Deterministic ATS scoring with <span className="text-[#5F4A8B]">zero</span> hallucinations.
                  </h2>
                </div>

                <div className="border-t border-[#E7E3F5] pt-4">
                  <span className="text-[10px] font-mono text-[#7E778B] uppercase tracking-wider block mb-1">
                    Body Typography (Inter 400 / Leading 1.6)
                  </span>
                  <p className="type-body font-sans text-sm sm:text-base text-[#3B3558] leading-relaxed max-w-3xl">
                    Every year, engineering candidates upload their resumes into automated OCR parsers.
                    Arbitrary column formatting flaws discard qualified applicants before a human recruiter
                    even opens the file. Hirevix. translates diagnosis into executable Next Best Actions so
                    you know exactly what to fix and how to verify it.
                  </p>
                </div>

                <div className="border-t border-[#E7E3F5] pt-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <span className="text-[10px] font-mono text-[#7E778B] uppercase tracking-wider block mb-1">
                      Dashboard Numbers (Inter 600)
                    </span>
                    <div data-numeric="true" className="type-dashboard-number font-sans text-3xl text-[#575163] tabular-nums">
                      ₹99 / mo
                    </div>
                    <span className="text-xs text-[#7E778B] font-mono">100% aligned digits</span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-[#7E778B] uppercase tracking-wider block mb-1">
                      Geist Mono (400)
                    </span>
                    <div className="type-tech-label font-mono text-xl text-[#5F4A8B]">
                      28_POINT_SCAN_OK
                    </div>
                    <span className="text-xs text-[#7E778B] font-mono">Deterministic code tokens</span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-[#7E778B] uppercase tracking-wider block mb-1">
                      Eyebrow Label
                    </span>
                    <div className="mt-1">
                      <Eyebrow>NEXT BEST ACTION</Eyebrow>
                    </div>
                    <span className="text-xs text-[#7E778B] font-mono block mt-1">12px uppercase tracking .12em</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════
           SECTION 2: TEXTURES & DEPTH
           ═══════════════════════════════════════════════════════════════ */}
        {activeTab === "surfaces" && (
          <div className="space-y-12 animate-fade-in text-left">
            <div className="border-b border-[#E7E3F5] pb-3">
              <h2 className="font-display font-bold text-xl text-[#575163]">
                Master Visual Language: 8 Surface Variants
              </h2>
              <p className="text-xs text-[#7E778B]">
                Paper feel noise grain, 24px dot grid, blueprint column lines, mesh blobs, and cursor spotlight.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Dot Grid Surface */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#7E778B]">
                  Variant: &quot;dot-grid&quot; (Hero, Tools, Builder)
                </span>
                <Surface variant="dot-grid" className="p-8 rounded-2xl border border-[#E7E3F5] h-64 flex flex-col justify-between">
                  <div>
                    <Eyebrow>DOT GRID SPEC</Eyebrow>
                    <h3 className="font-display font-bold text-lg text-[#575163] mt-2">
                      1px dots · 24px spacing · 12% violet
                    </h3>
                    <p className="text-xs text-[#7E778B] mt-1">
                      Radial-mask fade towards edges prevents flat digital appearance.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E7E3F5] text-[10px] font-mono text-[#5B3FD9]">
                      mask: radial-gradient(ellipse)
                    </span>
                  </div>
                </Surface>
              </div>

              {/* Blueprint Lines Surface */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#7E778B]">
                  Variant: &quot;blueprint&quot; (Column Guides)
                </span>
                <Surface variant="blueprint" className="p-8 rounded-2xl border border-[#E7E3F5] h-64 flex flex-col justify-between">
                  <div>
                    <Eyebrow>BLUEPRINT SPEC</Eyebrow>
                    <h3 className="font-display font-bold text-lg text-[#575163] mt-2">
                      1px vertical column guides
                    </h3>
                    <p className="text-xs text-[#7E778B] mt-1">
                      Subtle rgba(18,13,43,.04) lines creating architectural layout rhythm.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E7E3F5] text-[10px] font-mono text-[#5B3FD9]">
                      100px column repeat
                    </span>
                  </div>
                </Surface>
              </div>

              {/* Spotlight Card Surface */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#7E778B]">
                  Variant: &quot;spotlight-card&quot; (Move Cursor Inside)
                </span>
                <Surface variant="spotlight-card" className="h-64 flex flex-col justify-between cursor-pointer">
                  <div>
                    <Eyebrow>SPOTLIGHT SPEC</Eyebrow>
                    <h3 className="font-display font-bold text-lg text-[#575163] mt-2">
                      Dynamic cursor-following radial glow
                    </h3>
                    <p className="text-xs text-[#7E778B] mt-1">
                      Tracks pointer coordinates (--mx, --my) with 12% violet ambient spotlight.
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#7E778B] pt-2 border-t border-[#E7E3F5]">
                    <span>Hover to observe spotlight</span>
                    <ArrowRight className="w-4 h-4 text-[#5B3FD9]" />
                  </div>
                </Surface>
              </div>

              {/* Mesh Blobs Surface */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#7E778B]">
                  Variant: &quot;mesh-blobs&quot; (Auth, Pricing, Ambient)
                </span>
                <Surface variant="mesh-blobs" className="p-8 rounded-2xl border border-[#E7E3F5] h-64 flex flex-col justify-between">
                  <div>
                    <Eyebrow>MESH BLOBS SPEC</Eyebrow>
                    <h3 className="font-display font-bold text-lg text-[#575163] mt-2">
                      3 Blurred Radial Blobs (35s slow drift)
                    </h3>
                    <p className="text-xs text-[#7E778B] mt-1">
                      Violet, peach, and sky blobs blurred to 90px with translation-only motion.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E7E3F5] text-[10px] font-mono text-[#5B3FD9]">
                      blur(90px) · opacity 0.35
                    </span>
                  </div>
                </Surface>
              </div>
            </div>

            {/* Dark Hero Panel Section */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#7E778B]">
                Variant: &quot;dark-hero&quot; (Inside-page Rounded 32px Panel)
              </span>
              <Surface variant="dark-hero" className="p-8 sm:p-12">
                <div className="max-w-2xl space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white border border-white/15 text-xs font-mono font-bold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFB88A]" />
                    <span>DARK HERO PANEL SPEC</span>
                  </div>
                  <h3 className="type-section-heading font-heading text-2xl sm:text-4xl text-white tracking-tight leading-tight">
                    Diagonal ink-950 to violet-800 with <span className="text-[#FFB88A]">subtle</span> grid lines.
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-xl">
                    Rounded 32px panel placed *inside* the layout (not edge-to-edge), with a 1px top highlight hairline,
                    ambient violet spotlight in the top-right, and 4% white grid.
                  </p>
                  <div className="pt-2 flex items-center gap-3">
                    <Button variant="primary" size="md">
                      Interactive Action
                    </Button>
                    <Surface variant="glass" className="text-white text-xs font-mono">
                      1px white/60 border · blur 16px
                    </Surface>
                  </div>
                </div>
              </Surface>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════
           SECTION 3: CORE PRIMITIVES
           ═══════════════════════════════════════════════════════════════ */}
        {activeTab === "primitives" && (
          <div className="space-y-12 animate-fade-in text-left">
            {/* Buttons Showcase */}
            <section className="space-y-4">
              <div className="border-b border-[#E7E3F5] pb-3">
                <h2 className="font-display font-bold text-xl text-[#575163]">
                  1. Buttons (Primary Sheen, Secondary, Ghost, Danger, Icon)
                </h2>
                <p className="text-xs text-[#7E778B]">
                  Radius 12px, hover sheen sweep on primary, active scale 0.98, loading states.
                </p>
              </div>

              <div className="card-crafted p-6 space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="primary" size="md">
                    Primary Sheen
                  </Button>
                  <Button variant="secondary" size="md">
                    Secondary White
                  </Button>
                  <Button variant="ghost" size="md">
                    Ghost Transparent
                  </Button>
                  <Button variant="outline" size="md">
                    Outline Violet
                  </Button>
                  <Button variant="danger" size="md">
                    Danger Action
                  </Button>
                  <Button variant="primary" size="md" loading>
                    Loading State
                  </Button>
                </div>

                <div className="border-t border-[#E7E3F5] pt-4 flex flex-wrap items-center gap-4">
                  <span className="text-xs font-mono text-[#7E778B] uppercase">Sizes:</span>
                  <Button variant="primary" size="sm">
                    Small (32px)
                  </Button>
                  <Button variant="primary" size="md">
                    Medium (40px)
                  </Button>
                  <Button variant="primary" size="lg">
                    Large (48px Hero)
                  </Button>
                </div>
              </div>
            </section>

            {/* Form Inputs Showcase */}
            <section className="space-y-4">
              <div className="border-b border-[#E7E3F5] pb-3">
                <h2 className="font-display font-bold text-xl text-[#575163]">
                  2. Form Inputs &amp; Controls
                </h2>
                <p className="text-xs text-[#7E778B]">
                  Radius 8px, 2px violet-500 focus ring with 2px offset, inline validation.
                </p>
              </div>

              <div className="card-crafted p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <Input
                  label="Target Job Title"
                  placeholder="e.g. Distributed Systems Engineer"
                  hint="Required for ATS match"
                  leftIcon={<Search className="w-4 h-4" />}
                />

                <Input
                  label="Verified Email"
                  defaultValue="arjun.venkat@annauniv.edu"
                  success="Domain verified against partner university roster"
                />

                <Input
                  label="CGPA or Grade"
                  defaultValue="14.2"
                  error="CGPA must be between 0.0 and 10.0"
                />
              </div>
            </section>

            {/* Score Ring & Category Score Bars */}
            <section className="space-y-4">
              <div className="border-b border-[#E7E3F5] pb-3">
                <h2 className="font-display font-bold text-xl text-[#575163]">
                  3. Score Rings &amp; Animated Category Bars
                </h2>
                <p className="text-xs text-[#7E778B]">
                  1.4s ease-out SVG arc, color bands: &lt;50 danger, 50-74 amber, 75+ green.
                </p>
              </div>

              <div className="card-crafted p-8 space-y-8">
                {/* Score Slider Controller */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#FFFFFF] border border-[#E7E3F5]">
                  <div>
                    <span className="text-xs font-bold text-[#575163]">Interactive Score Slider:</span>
                    <p className="text-[11px] text-[#7E778B]">
                      Slide to watch the ring and category bars smoothly transition across color bands.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={interactiveScore}
                      onChange={(e) => setInteractiveScore(Number(e.target.value))}
                      className="w-48 accent-[#5B3FD9] cursor-pointer"
                    />
                    <span className="font-mono font-extrabold text-sm text-[#5B3FD9] w-12 text-right">
                      {interactiveScore}%
                    </span>
                  </div>
                </div>

                {/* Score Rings Comparison */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center justify-items-center">
                  <ScoreRing score={interactiveScore} size="lg" label="Overall ATS Match" showBandLabel />
                  <ScoreRing score={88} size="md" label="Parseability" showBandLabel />
                  <ScoreRing score={62} size="md" label="Keyword Density" showBandLabel />
                  <ScoreRing score={42} size="md" label="Metric Rigor" showBandLabel />
                </div>

                {/* Category Score Bars */}
                <div className="space-y-4 pt-4 border-t border-[#E7E3F5]">
                  <h4 className="text-xs font-bold font-mono uppercase text-[#7E778B]">
                    Deterministic Category Metrics
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ScoreBar label="STAR Bullet Structure" score={interactiveScore} subtext="Action verbs, measurable impact, and verified engineering metrics" />
                    <ScoreBar label="OCR & Tokenizer Hygiene" score={92} subtext="Single-column executive layout safe for Workday & Greenhouse" />
                    <ScoreBar label="Job Description Keyword Match" score={68} subtext="Matched 14 of 21 target technical competencies" />
                    <ScoreBar label="Seniority Level Alignment" score={45} subtext="Targeting L4 Senior with 2 years verified production history" />
                  </div>
                </div>
              </div>
            </section>

            {/* Toasts & Accordion Showcase */}
            <section className="space-y-4">
              <div className="border-b border-[#E7E3F5] pb-3">
                <h2 className="font-display font-bold text-xl text-[#575163]">
                  4. Toasts &amp; Accordion (Plus Rotates 45° to Cross)
                </h2>
                <p className="text-xs text-[#7E778B]">
                  Spring slide-in bottom-right, 4s auto-dismiss with progress hairline.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Toast Triggers */}
                <div className="card-crafted p-6 space-y-4">
                  <h3 className="font-display font-bold text-base text-[#575163]">
                    Toast Notification Triggers
                  </h3>
                  <p className="text-xs text-[#7E778B]">
                    Click any button to trigger a bottom-right toast with animated countdown hairline.
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <Button variant="secondary" size="sm" onClick={() => addToast("success")}>
                      Trigger Success Toast
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => addToast("warning")}>
                      Trigger Warning Toast
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => addToast("error")}>
                      Trigger Error Toast
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => addToast("info")}>
                      Trigger Info Toast
                    </Button>
                  </div>
                </div>

                {/* FAQ Accordion */}
                <div className="card-crafted p-6 space-y-4">
                  <h3 className="font-display font-bold text-base text-[#575163]">
                    Frequently Answered Verification Questions
                  </h3>
                  <Accordion
                    items={[
                      {
                        id: "q1",
                        title: "Why does Hirevix. refuse to hallucinate resume metrics?",
                        content:
                          "Generic AI tools write fabricated lines like 'Led team improving latency by 300%' for twenty-year-old interns. In technical interviews, interviewers probe those claims and trust collapses. We help you clarify your real engineering scope instead.",
                      },
                      {
                        id: "q2",
                        title: "How does the manual UPI QR verification operate?",
                        content:
                          "Indian students frequently face overseas credit card declines. Hirevix. allows instant manual UPI QR scan with any Indian payment app (GPay/PhonePe/Paytm). The UTR transaction reference is audited and unlocked within minutes.",
                      },
                      {
                        id: "q3",
                        title: "Can college placement cells license batch cohorts?",
                        content:
                          "Yes. Training and Placement officers get a centralized batch console with cohort-wide ATS pass/fail readiness matrices, CGPA radar cutoffs, and exportable audit ledgers.",
                      },
                    ]}
                  />
                </div>
              </div>
            </section>

            {/* File Dropzone & Empty State Showcase */}
            <section className="space-y-4">
              <div className="border-b border-[#E7E3F5] pb-3">
                <h2 className="font-display font-bold text-xl text-[#575163]">
                  5. File Dropzone &amp; Empty State
                </h2>
                <p className="text-xs text-[#7E778B]">
                  Radius 28 dashed dropzone, format chips, collapsible JD, and clean product-UI motif empty state.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                <div className="space-y-3">
                  <span className="text-xs font-mono font-bold uppercase text-[#7E778B]">
                    FileDropzone (Radius 28)
                  </span>
                  <FileDropzone
                    onFileSelect={(f) => setSampleFile({ name: f.name, size: `${(f.size / (1024 * 1024)).toFixed(2)} MB`, rawSize: f.size })}
                    selectedFile={sampleFile}
                    onRemoveFile={() => setSampleFile(null)}
                    sampleAction={() => setSampleFile({ name: "Arjun_Venkat_Systems_Resume.pdf", size: "1.42 MB", rawSize: 1488000 })}
                  />
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-mono font-bold uppercase text-[#7E778B]">
                    EmptyState (Product-UI Motif)
                  </span>
                  <EmptyState
                    title="No Job Applications Tracked Yet"
                    description="When you save jobs from search or apply through our tailored diff engine, your applications will organize automatically on your Kanban tracker."
                    actionLabel="Find Matching Jobs"
                    actionHref="/jobs"
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════
           SECTION 4: SPECIALIZED CARDS
           ═══════════════════════════════════════════════════════════════ */}
        {activeTab === "cards" && (
          <div className="space-y-12 animate-fade-in text-left">
            <div className="border-b border-[#E7E3F5] pb-3">
              <h2 className="font-display font-bold text-xl text-[#575163]">
                Specialized Cards &amp; In-Code Product Mockups
              </h2>
              <p className="text-xs text-[#7E778B]">
                A4 ResumeSheet preview, KanbanCard, ChatBubble, TestimonialCard, and PricingCard.
              </p>
            </div>

            {/* A4 Resume Sheet & Scan Beam Showcase */}
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-base text-[#575163]">
                    In-Code A4 ResumeSheet Preview (Zero Stock Imagery)
                  </h3>
                  <p className="text-xs text-[#7E778B]">
                    Rendered purely in React/CSS with paper shadow, executive typography, and optional scan beam.
                  </p>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setIsScanningResume(!isScanningResume)}
                >
                  {isScanningResume ? "Stop Scan Beam" : "Simulate Violet Scan Beam"}
                </Button>
              </div>

              <div className="p-8 rounded-2xl bg-[#F6F4FC] border border-[#E7E3F5] flex justify-center items-center overflow-x-auto">
                <ResumeSheet
                  isScanning={isScanningResume}
                  score={interactiveScore}
                  tilt={false}
                />
              </div>
            </section>

            {/* Kanban Card, Testimonial Card & Chat Bubble */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              {/* Kanban Card */}
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase text-[#7E778B]">
                  KanbanCard (Job Application Tracker)
                </span>
                <KanbanCard
                  company="Stripe"
                  role="Backend Infrastructure Engineer"
                  location="Bengaluru / Hybrid"
                  salary="₹28 - ₹34 LPA"
                  stage="Interview"
                  matchScore={94}
                  nextStep="System Design Screen"
                  date="Tomorrow, 3:30 PM"
                />
                <KanbanCard
                  company="Razorpay"
                  role="Senior Frontend Architect"
                  location="Bengaluru"
                  salary="₹32 - ₹40 LPA"
                  stage="Screening"
                  matchScore={88}
                  nextStep="Resume review by hiring manager"
                  date="Applied 2d ago"
                />
              </div>

              {/* Chat Bubble (Mock Drills & Copilot) */}
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase text-[#7E778B]">
                  ChatBubble (Interview Room &amp; Copilot)
                </span>
                <div className="card-crafted p-4 space-y-2">
                  <ChatBubble
                    role="assistant"
                    senderName="Interviewer (L5 Systems)"
                    timestamp="10:14 AM"
                    content="In bullet point #2, you mention handling 12,000 events/sec in Redis. How did you handle backpressure when consumers fell behind?"
                  />
                  <ChatBubble
                    role="user"
                    senderName="Arjun V."
                    timestamp="10:15 AM"
                    content="We implemented a token-bucket rate limiter combined with a dead-letter queue in Kafka, buffering up to 50,000 spikes without dropping telemetry."
                  />
                </div>
              </div>

              {/* Testimonial Card */}
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase text-[#7E778B]">
                  TestimonialCard (Student Outcome)
                </span>
                <TestimonialCard
                  name="Pooja Sundaram"
                  role="Placed as SDE-1"
                  institutionOrCompany="College of Engineering, Guindy"
                  verifiedResult="Placed at Cisco"
                  quote="Other tools added fake buzzwords to my bullets that I couldn't explain. Hirevix. asked me for my actual Redis numbers, anchored the citation, and my recruiter commended the clarity."
                />
              </div>
            </section>

            {/* Pricing Cards (Free vs Pro) */}
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-base text-[#575163]">
                    Pricing Cards: Student Free vs Hirevix. Pro
                  </h3>
                  <p className="text-xs text-[#7E778B]">
                    Pro card features top-edge gradient hairline (#7355EA → #5B3FD9 → #FFB88A) and placement badge.
                  </p>
                </div>

                {/* Monthly / Annual Toggle */}
                <div className="inline-flex items-center p-1 rounded-xl bg-[#FFFFFF] border border-[#E7E3F5] shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setBillingCycle("monthly")}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors border-none cursor-pointer ${
                      billingCycle === "monthly"
                        ? "bg-[#5B3FD9] text-white"
                        : "bg-transparent text-[#7E778B] hover:text-[#575163]"
                    }`}
                  >
                    Monthly (₹99)
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingCycle("annual")}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors border-none cursor-pointer ${
                      billingCycle === "annual"
                        ? "bg-[#5B3FD9] text-white"
                        : "bg-transparent text-[#7E778B] hover:text-[#575163]"
                    }`}
                  >
                    Annual (₹199 · Save 25%)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto pt-2">
                <PricingCard
                  planId="FREE"
                  name="Student Free"
                  tagline="Essential ATS verification before submitting applications."
                  priceFormatted="₹0"
                  billingPeriod="/ month (free forever)"
                  features={[
                    "3 full 28-point deterministic ATS scans / month",
                    "Top 3 verifiable evidence chips with line citations",
                    "Executive single-column A4 ATS-clean templates",
                    "5 STAR bullet point rewrite recommendations",
                    "Full privacy with instant 1-click file deletion",
                  ]}
                  ctaText="Start Free — No Card Needed"
                  ctaHref="/signup"
                />

                <PricingCard
                  planId="PRO"
                  name="Hirevix. Pro"
                  tagline="Full career operating system for active campus placement drives."
                  priceFormatted={billingCycle === "annual" ? "₹199" : "₹99"}
                  billingPeriod={billingCycle === "annual" ? "/ year (billed ₹199)" : "/ month (billed ₹99)"}
                  features={[
                    "Unlimited 28-point deterministic ATS parser scans",
                    "Unlimited STAR bullet point rewrites with metrics",
                    "Annotated manuscript margin notes on every line",
                    "Live speech-to-text interview defense drills",
                    "1-Click job description auto-tailor diff view",
                    "Campus placement cutoffs & CGPA radar tiering",
                    "Full Helix career copilot assistance",
                  ]}
                  isPopular
                  ctaText="Upgrade to Pro with UPI"
                  ctaHref="/pricing"
                />
              </div>
            </section>
          </div>
        )}

        {/* Footer info */}
        <footer className="pt-12 border-t border-[#E7E3F5] text-center text-xs text-[#7E778B] space-y-2">
          <p>
            Hirevix. Living Design System · Built for Next.js 14 App Router, TypeScript, and Tailwind CSS.
          </p>
          <p className="font-mono text-[11px] text-[#B7B2CC]">
            All systems verified. Zero remote images. 100% in-code SVGs &amp; components.
          </p>
        </footer>
      </div>
    </Surface>
  );
}

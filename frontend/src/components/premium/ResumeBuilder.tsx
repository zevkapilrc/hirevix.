"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, Eye, Download, Save, Undo, Redo, 
  Settings, Layout, Type, Palette, Sparkles,
  ZoomIn, ZoomOut, Maximize2, ChevronRight,
  Briefcase, BookOpen, Zap, Target
} from "lucide-react";
import { PremiumCard } from "./Card";
import { PremiumButton } from "./Button";
import { PremiumBadge } from "./Badge";
import { ScrollReveal } from "./ScrollReveal";
import { fadeInUp, scaleUp } from "@/src/lib/animations/framer-variants";

const templates = [
  { id: 1, name: "Modern Professional", category: "Professional", preview: "bg-gradient-to-br from-burgundy-500 to-cyan-500" },
  { id: 2, name: "Creative Bold", category: "Creative", preview: "bg-gradient-to-br from-purple-500 to-pink-500" },
  { id: 3, name: "Minimal Clean", category: "Minimal", preview: "bg-gradient-to-br from-gray-500 to-gray-600" },
  { id: 4, name: "Executive", category: "Professional", preview: "bg-gradient-to-br from-amber-500 to-orange-500" },
  { id: 5, name: "Tech Startup", category: "Creative", preview: "bg-gradient-to-br from-green-500 to-emerald-500" },
  { id: 6, name: "Academic", category: "Academic", preview: "bg-gradient-to-br from-indigo-500 to-violet-500" },
];

const sections = [
  { id: "header", label: "Header", icon: Layout },
  { id: "summary", label: "Summary", icon: FileText },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: BookOpen },
  { id: "skills", label: "Skills", icon: Zap },
  { id: "projects", label: "Projects", icon: Target },
];

export function PremiumResumeBuilder() {
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [showPreview, setShowPreview] = useState(true);
  const [activeSection, setActiveSection] = useState("header");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [suggestionApplied, setSuggestionApplied] = useState(false);
  const [linkedinUrl, setLinkedinUrl] = useState("");

  return (
    <div className="min-h-screen bg-[var(--color-black)]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--color-black)]/80 backdrop-blur-[var(--glass-blur-strong)] border-b border-[var(--glass-border)]">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-[var(--color-white)]"
            >
              <Sparkles className="w-5 h-5 text-[var(--color-burgundy)]" />
              <span className="text-lg font-bold font-display">Resume Builder</span>
            </motion.button>
            <PremiumBadge variant="success">Auto-saved</PremiumBadge>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Undo/Redo */}
            <div className="flex items-center gap-1">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)] transition-colors"
              >
                <Undo className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)] transition-colors"
              >
                <Redo className="w-4 h-4" />
              </motion.button>
            </div>
            
            {/* Zoom Controls */}
            <div className="flex items-center gap-1">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setZoom(Math.max(50, zoom - 10))}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)] transition-colors"
              >
                <ZoomOut className="w-4 h-4" />
              </motion.button>
              <span className="w-12 text-center text-sm font-medium text-[var(--color-white)]">{zoom}%</span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setZoom(Math.min(150, zoom + 10))}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)] transition-colors"
              >
                <ZoomIn className="w-4 h-4" />
              </motion.button>
            </div>
            
            {/* Preview Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowPreview(!showPreview)}
              className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
                showPreview 
                  ? "bg-[var(--color-burgundy)] text-white" 
                  : "bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)]"
              }`}
            >
              <Eye className="w-4 h-4" />
            </motion.button>
            
            {/* Actions */}
            <PremiumButton size="sm" icon={<Download className="w-4 h-4" />}>
              Export
            </PremiumButton>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Left Sidebar - Templates */}
        <aside className="w-72 border-r border-[var(--glass-border)] p-6 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-white)] mb-4">Templates</h3>
            <div className="space-y-3">
              {templates.map((template) => (
                <motion.button
                  key={template.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`
                    w-full p-4 rounded-xl border transition-all
                    ${selectedTemplate === template.id 
                      ? "border-[var(--color-burgundy)] bg-[var(--color-burgundy)]/10" 
                      : "border-[var(--glass-border)] hover:border-[var(--glass-border)]/50"
                    }
                  `}
                >
                  <div className={`h-24 rounded-lg ${template.preview} mb-3`} />
                  <p className="text-sm font-medium text-[var(--color-white)]">{template.name}</p>
                  <p className="text-xs text-[var(--color-white-muted)]">{template.category}</p>
                </motion.button>
              ))}
            </div>
          </div>
          
          <div className="pt-6 border-t border-[var(--glass-border)]">
            <PremiumButton variant="outline" size="sm" fullWidth icon={<Settings className="w-4 h-4" />}>
              Customize Template
            </PremiumButton>
          </div>
        </aside>

        {/* Main Editor Area */}
        <main className="flex-1 flex">
          {/* Editor Panel */}
          <div className="flex-1 p-8 overflow-y-auto">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto space-y-6">
                {/* Section Navigation */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {sections.map((section) => (
                    <motion.button
                      key={section.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setActiveSection(section.id)}
                      className={`
                        flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all
                        ${activeSection === section.id 
                          ? "bg-[var(--color-burgundy)] text-white" 
                          : "bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)]"
                        }
                      `}
                    >
                      <section.icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{section.label}</span>
                    </motion.button>
                  ))}
                </div>

                {/* Editor Content */}
                <PremiumCard variant="glass" className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold text-[var(--color-white)] font-display">
                        {sections.find(s => s.id === activeSection)?.label}
                      </h3>
                      <PremiumBadge variant="info">AI Suggestions Available</PremiumBadge>
                    </div>
                    
                    {/* Form Fields */}
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--color-white-muted)]">Full Name</label>
                        <input
                          type="text"
                          defaultValue="John Doe"
                          className="w-full px-4 py-3 bg-[var(--color-black-soft)] border border-[var(--glass-border)] rounded-xl text-[var(--color-white)] focus:outline-none focus:border-[var(--color-burgundy)] transition-colors"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--color-white-muted)]">Professional Title</label>
                        <input
                          type="text"
                          defaultValue="Senior Software Engineer"
                          className="w-full px-4 py-3 bg-[var(--color-black-soft)] border border-[var(--glass-border)] rounded-xl text-[var(--color-white)] focus:outline-none focus:border-[var(--color-burgundy)] transition-colors"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--color-white-muted)]">Email</label>
                        <input
                          type="email"
                          defaultValue="john@example.com"
                          className="w-full px-4 py-3 bg-[var(--color-black-soft)] border border-[var(--glass-border)] rounded-xl text-[var(--color-white)] focus:outline-none focus:border-[var(--color-burgundy)] transition-colors"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--color-white-muted)]">Phone</label>
                        <input
                          type="tel"
                          defaultValue="+1 555 123 4567"
                          className="w-full px-4 py-3 bg-[var(--color-black-soft)] border border-[var(--glass-border)] rounded-xl text-[var(--color-white)] focus:outline-none focus:border-[var(--color-burgundy)] transition-colors"
                        />
                      </div>

                      {suggestionApplied && (
                        <div className="space-y-2 animate-in fade-in duration-200">
                          <label className="text-sm font-medium text-emerald-400">LinkedIn Profile (Added via AI)</label>
                          <input
                            type="url"
                            value={linkedinUrl}
                            onChange={(e) => setLinkedinUrl(e.target.value)}
                            className="w-full px-4 py-3 bg-[var(--color-black-soft)] border border-emerald-500/40 rounded-xl text-[var(--color-white)] focus:outline-none focus:border-emerald-500 transition-colors"
                          />
                        </div>
                      )}
                    </div>
                    
                    {/* AI Suggestion */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-[var(--color-burgundy)]/10 border border-[var(--color-burgundy)]/20"
                    >
                      <div className="flex items-start gap-3">
                        <Sparkles className="w-5 h-5 text-[var(--color-burgundy)] flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[var(--color-white)] mb-1">AI Suggestion</p>
                          <p className="text-xs text-[var(--color-white-muted)]">
                            Consider adding a LinkedIn profile URL to increase your visibility to recruiters.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSuggestionApplied(true);
                            setLinkedinUrl("https://linkedin.com/in/johndoe");
                          }}
                          className="text-xs text-[var(--color-burgundy)] hover:underline font-medium cursor-pointer bg-transparent border-none"
                        >
                          {suggestionApplied ? "Applied ✓" : "Apply"}
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </PremiumCard>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Panel - Live Preview */}
          <AnimatePresence>
            {showPreview && (
              <motion.aside
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 450, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border-l border-[var(--glass-border)] bg-[var(--color-black-elevated)] overflow-hidden"
              >
                <div className="h-full flex flex-col">
                  {/* Preview Header */}
                  <div className="flex items-center justify-between p-4 border-b border-[var(--glass-border)]">
                    <h3 className="text-sm font-semibold text-[var(--color-white)]">Live Preview</h3>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsFullscreen(!isFullscreen)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)] transition-colors"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                  
                  {/* Preview Content */}
                  <div className="flex-1 p-8 overflow-y-auto">
                    <motion.div
                      style={{ transform: `scale(${zoom / 100})` }}
                      className="origin-top"
                    >
                      <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
                        {/* Resume Preview */}
                        <div className="p-8 space-y-6">
                          <div className="text-center border-b-2 border-gray-200 pb-6">
                            <h1 className="text-2xl font-bold text-gray-900">John Doe</h1>
                            <p className="text-lg text-gray-600">Senior Software Engineer</p>
                            <div className="flex justify-center gap-4 mt-2 text-sm text-gray-500">
                              <span>john@example.com</span>
                              <span>+1 555 123 4567</span>
                            </div>
                          </div>
                          
                          <div>
                            <h2 className="text-lg font-bold text-gray-900 mb-3">Professional Summary</h2>
                            <p className="text-sm text-gray-600 leading-relaxed">
                              Experienced software engineer with a passion for building scalable applications and leading high-performing teams.
                            </p>
                          </div>
                          
                          <div>
                            <h2 className="text-lg font-bold text-gray-900 mb-3">Experience</h2>
                            <div className="space-y-4">
                              <div>
                                <h3 className="text-base font-semibold text-gray-900">Senior Developer</h3>
                                <p className="text-sm text-gray-600">TechCorp • 2020 - Present</p>
                                <p className="text-sm text-gray-500 mt-1">Led development of core platform features</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

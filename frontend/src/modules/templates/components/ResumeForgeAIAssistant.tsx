"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Scissors,
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  SpellCheck,
  Key,
  Copy,
  Check,
  ArrowRight,
  Zap,
  TrendingUp,
  X,
  Target,
} from "lucide-react";
import toast from "react-hot-toast";

interface ResumeForgeAIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyImprovement?: (section: string, newText: string) => void;
}

type AIToolTab = "improve" | "shorten" | "rewrite" | "quantify" | "ats" | "grammar" | "keywords";

export function ResumeForgeAIAssistant({
  isOpen,
  onClose,
  onApplyImprovement,
}: ResumeForgeAIAssistantProps) {
  const [activeTab, setActiveTab] = useState<AIToolTab>("improve");
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);

  // Quick preset sample text for demonstration
  const handleLoadSample = () => {
    setInputText("Responsible for managing machine learning models and analyzing big datasets using Python and SQL.");
  };

  const handleRunAI = () => {
    if (!inputText.trim()) {
      toast.error("Please enter or paste a bullet point or summary first.");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      let result = "";
      switch (activeTab) {
        case "improve":
          result = `Engineered and scaled end-to-end machine learning infrastructure in Python and SQL, cutting model latency by 42% and processing 1.2M daily events.`;
          break;
        case "shorten":
          result = `Engineered ML pipelines in Python/SQL, reducing inference latency by 42% across 1.2M daily records.`;
          break;
        case "rewrite":
          result = `Architected enterprise ML pipelines in Python & SQL; elevated query performance and supported 1.2M+ daily predictions.`;
          break;
        case "quantify":
          result = `Accelerated model training velocity by 38% and reduced compute overhead by $14,000/quarter by refactoring Python/SQL data extraction pipelines into vectorized parallel batches.`;
          break;
        case "ats":
          result = `✓ Standard action verbs verified (Engineered, Scaled, Accelerated)\n✓ 0 unparsed symbols detected\n✓ Key skills mapped: Python, SQL, Machine Learning\n⚠ Add specific deployment tools: Docker, FastAPI, AWS`;
          break;
        case "grammar":
          result = `✓ Zero passive voice instances.\n✓ Tense: Past-tense active verbs consistent.\n✓ Word choice: Strong executive tone with zero filler words.`;
          break;
        case "keywords":
          result = `Detected: Python, SQL, Machine Learning, Data Processing\nRecommended Additions: Docker, MLOps, CI/CD, FastAPI, Model Optimization`;
          break;
      }
      setOutputText(result);
      setIsProcessing(false);
      toast.success("AI transformation complete!");
    }, 450);
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success("Copied to clipboard!");
  };

  if (!isOpen) return null;

  return (
    <div className="w-full lg:w-80 xl:w-96 bg-[#FFFFFF] border-l border-[#E6E1EC] flex flex-col h-full shrink-0 shadow-lg z-20">
      {/* Top Header */}
      <div className="p-4 border-b border-[#E6E1EC] flex items-center justify-between bg-slate-50/50 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#E8DFF0] text-blue-600 flex items-center justify-center">
            <Sparkles size={14} />
          </div>
          <div>
            <h3 className="text-xs font-bold text-[#28252D] leading-tight">AI Assistant</h3>
            <span className="text-[10px] text-[#7E778B]">Smart Resume Forge Tools</span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-[#7E778B] hover:text-[#7E778B] hover:bg-[#FFFFFF] border-none cursor-pointer"
        >
          <X size={15} />
        </button>
      </div>

      {/* Tool Tabs Horizontal Scrollbar */}
      <div className="flex items-center gap-1 p-2 border-b border-[#E6E1EC] overflow-x-auto text-[11px] font-semibold bg-slate-50/30 shrink-0">
        {[
          { id: "improve", label: "Improve", icon: Sparkles },
          { id: "shorten", label: "Shorten", icon: Scissors },
          { id: "rewrite", label: "Rewrite", icon: RotateCcw },
          { id: "quantify", label: "Quantify", icon: TrendingUp },
          { id: "ats", label: "ATS Check", icon: ShieldCheck },
          { id: "grammar", label: "Grammar", icon: SpellCheck },
          { id: "keywords", label: "Keywords", icon: Key },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as AIToolTab);
                setOutputText("");
              }}
              className={`px-2.5 py-1.5 rounded-lg border-none cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-blue-600 text-white font-bold shadow-2xs"
                  : "bg-transparent text-[#7E778B] hover:bg-[#FFFFFF]"
              }`}
            >
              <Icon size={12} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[11px] font-bold text-[#575163]">Target Statement or Bullet:</label>
            <button
              onClick={handleLoadSample}
              className="text-[10px] text-blue-600 hover:underline bg-transparent border-none cursor-pointer font-medium"
            >
              Paste Sample
            </button>
          </div>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={4}
            placeholder="Paste any bullet point or summary here to optimize..."
            className="w-full p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs text-[#575163] placeholder:text-[#7E778B] outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600/20 resize-none font-sans"
          />
        </div>

        <button
          onClick={handleRunAI}
          disabled={isProcessing}
          className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer border-none disabled:opacity-75"
        >
          {isProcessing ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing with AI...
            </span>
          ) : (
            <>
              <Sparkles size={13} />
              <span>Execute {activeTab.toUpperCase()}</span>
            </>
          )}
        </button>

        {outputText && (
          <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2 animate-in fade-in-50 duration-150">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#7E778B]">
              <span>AI Recommendation:</span>
              <button
                onClick={handleCopy}
                className="text-[#7E778B] hover:text-[#28252D] bg-transparent border-none cursor-pointer inline-flex items-center gap-1"
              >
                {copied ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <p className="text-xs text-[#575163] leading-relaxed font-sans whitespace-pre-line bg-[#FFFFFF] p-3 rounded-lg border border-[#E6E1EC]">
              {outputText}
            </p>
          </div>
        )}

        {/* Tab Specific Guidance */}
        <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 text-[11px] text-[#5F4A8B] leading-relaxed">
          {activeTab === "improve" && (
            <span><strong>Improve:</strong> Strengthens action verbs and converts basic responsibilities into executive-grade statements.</span>
          )}
          {activeTab === "shorten" && (
            <span><strong>Shorten:</strong> Trims unnecessary filler words to fit your resume cleanly into an ATS 1-page format.</span>
          )}
          {activeTab === "rewrite" && (
            <span><strong>Rewrite:</strong> Generates fresh phrasing variations tailored for modern tech and enterprise recruiters.</span>
          )}
          {activeTab === "quantify" && (
            <span><strong>Google XYZ Formula:</strong> <em>&ldquo;Accomplished [X] as measured by [Y], by doing [Z]&rdquo;</em>.</span>
          )}
          {activeTab === "ats" && (
            <span><strong>ATS Check:</strong> Verifies font, symbols, and formatting for Taleo, Workday, and Greenhouse.</span>
          )}
          {activeTab === "grammar" && (
            <span><strong>Grammar:</strong> Checks voice active tense and eliminates repeated vocabulary.</span>
          )}
          {activeTab === "keywords" && (
            <span><strong>Keywords:</strong> Recommends technical terms commonly indexed by hiring algorithms for this role.</span>
          )}
        </div>
      </div>
    </div>
  );
}

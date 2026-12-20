"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bookmark, Send, ClipboardList, Video, Trophy, CheckCircle2,
  Plus, MoreHorizontal, Calendar, User, MessageSquare, Bell,
  Trash2, GripVertical, ExternalLink, Clock, X
} from "lucide-react";
import { Dialog } from "@/src/components/ui/Dialog";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { Select } from "@/src/components/ui/Select";

interface AppCard {
  id: string;
  company: string;
  role: string;
  logo: string;
  appliedDate: string;
  salary: string;
  status: Column;
  recruiter?: string;
  note?: string;
  nextAction?: string;
}

type Column = "saved" | "applied" | "assessment" | "interview" | "offer" | "accepted";

const COLUMNS: { id: Column; label: string; icon: React.ElementType; color: string; bg: string }[] = [
  { id: "saved",      label: "Saved",       icon: Bookmark,      color: "#818CF8", bg: "#5F4A8B" },
  { id: "applied",    label: "Applied",     icon: Send,          color: "#38BDF8", bg: "#0891B2" },
  { id: "assessment", label: "Assessment",  icon: ClipboardList, color: "#FBBF24", bg: "#D97706" },
  { id: "interview",  label: "Interview",   icon: Video,         color: "#34D399", bg: "#10B981" },
  { id: "offer",      label: "Offer",       icon: Trophy,        color: "#F472B6", bg: "#5F4A8B" },
  { id: "accepted",   label: "Accepted",    icon: CheckCircle2,  color: "#86EFAC", bg: "#16A34A" },
];

const INITIAL_CARDS: AppCard[] = [
  { id: "1", company: "Stripe",    role: "Senior Full Stack Engineer", logo: "linear-gradient(135deg,#635BFF,#9B8AFB)", appliedDate: "Jul 14", salary: "$160k-$210k", status: "applied",    recruiter: "Sarah M.",   nextAction: "Technical screen in 2 days" },
  { id: "2", company: "Vercel",    role: "Backend Engineer - Platform", logo: "linear-gradient(135deg,#1a1a1a,#404040)", appliedDate: "Jul 12", salary: "$130k-$175k", status: "interview",  recruiter: "Alex K.",    nextAction: "System design round tomorrow" },
  { id: "3", company: "Linear",    role: "Product Engineer",            logo: "linear-gradient(135deg,#5E6AD2,#3E4EB8)", appliedDate: "Jul 10", salary: "$140k-$180k", status: "assessment", nextAction: "Complete take-home by Jul 18" },
  { id: "4", company: "Anthropic", role: "AI/ML Engineer",              logo: "linear-gradient(135deg,#D97706,#F59E0B)", appliedDate: "Jul 8",  salary: "$200k-$280k", status: "saved",      nextAction: "Tailor resume for ML roles" },
  { id: "5", company: "Google",    role: "Software Engineer II",        logo: "linear-gradient(135deg,#5F4A8B,#10B981)", appliedDate: "Jul 6",  salary: "₹32L-₹55L",  status: "applied",    nextAction: "Waiting for recruiter response" },
];

export function ApplicationTracker() {
  const [cards, setCards] = useState<AppCard[]>(INITIAL_CARDS);
  const [dragCard, setDragCard] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<Column | null>(null);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  
  // New application form modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState("");
  const [status, setStatus] = useState<Column>("applied");
  const [nextAction, setNextAction] = useState("");
  const [formError, setFormError] = useState("");

  // Sync from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("hirevix_tracked_applications");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCards(parsed);
        }
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // Save to localStorage
  const saveCards = (newCards: AppCard[]) => {
    setCards(newCards);
    try {
      localStorage.setItem("hirevix_tracked_applications", JSON.stringify(newCards));
    } catch (e) {
      // ignore
    }
  };

  const getCards = (col: Column) => cards.filter(c => c.status === col);

  const moveCard = (cardId: string, toCol: Column) => {
    const updated = cards.map(c => c.id === cardId ? { ...c, status: toCol } : c);
    saveCards(updated);
    setDragCard(null);
    setDragOver(null);
  };

  const handleDeleteCard = (e: React.MouseEvent, cardId: string) => {
    e.stopPropagation();
    const updated = cards.filter(c => c.id !== cardId);
    saveCards(updated);
    if (expandedCard === cardId) setExpandedCard(null);
  };

  const handleCreateApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) {
      setFormError("Company name and role are required.");
      return;
    }

    const gradients = [
      "linear-gradient(135deg,#5F4A8B,#8B70F8)",
      "linear-gradient(135deg,#0891B2,#06B6D4)",
      "linear-gradient(135deg,#16A34A,#22C55E)",
      "linear-gradient(135deg,#D97706,#F59E0B)",
      "linear-gradient(135deg,#5F4A8B,#5F4A8B)",
    ];
    const randomGrad = gradients[Math.floor(Math.random() * gradients.length)];

    const newApp: AppCard = {
      id: Date.now().toString(),
      company: company.trim(),
      role: role.trim(),
      logo: randomGrad,
      appliedDate: "Just now",
      salary: salary.trim() || "Competitive",
      status: status,
      nextAction: nextAction.trim() || undefined,
    };

    saveCards([newApp, ...cards]);
    setCompany("");
    setRole("");
    setSalary("");
    setNextAction("");
    setFormError("");
    setIsAddModalOpen(false);
  };

  return (
    <div className="p-6">
      {/* Stats bar */}
      <div className="grid grid-cols-6 gap-3 mb-6">
        {COLUMNS.map(col => {
          const count = getCards(col.id).length;
          const Icon = col.icon;
          return (
            <div key={col.id} className="rounded-xl bg-white/[0.02] border border-white/[0.05] p-3 text-center">
              <Icon size={14} style={{ color: col.color }} className="mx-auto mb-1" />
              <div className="text-[18px] font-black" style={{ color: col.color }}>{count}</div>
              <div className="text-[9px] text-white/30 font-medium uppercase tracking-wider">{col.label}</div>
            </div>
          );
        })}
      </div>

      {/* Kanban board */}
      <div className="grid grid-cols-6 gap-3 min-h-[480px]">
        {COLUMNS.map(col => {
          const colCards = getCards(col.id);
          const isOver = dragOver === col.id;
          const Icon = col.icon;

          return (
            <div
              key={col.id}
              onDragOver={e => { e.preventDefault(); setDragOver(col.id); }}
              onDragLeave={() => setDragOver(null)}
              onDrop={() => dragCard && moveCard(dragCard, col.id)}
              className={`rounded-2xl border flex flex-col transition-all duration-200 ${
                isOver
                  ? "border-white/20 bg-white/[0.04] shadow-lg"
                  : "border-white/[0.05] bg-white/[0.01]"
              }`}
            >
              {/* Column header */}
              <div className="px-3 py-3 border-b border-white/[0.04] flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center"
                  style={{ background: `${col.bg}25`, border: `1px solid ${col.color}30` }}
                >
                  <Icon size={11} style={{ color: col.color }} />
                </div>
                <span className="text-[10px] font-bold text-white/60 flex-1 truncate">{col.label}</span>
                <span
                  className="text-[9px] font-black rounded-full px-1.5 py-0.5"
                  style={{ color: col.color, background: `${col.bg}20` }}
                >
                  {colCards.length}
                </span>
              </div>

              {/* Cards */}
              <div className="flex-1 p-2 space-y-2 overflow-y-auto">
                <AnimatePresence>
                  {colCards.map(card => (
                    <motion.div
                      key={card.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      draggable
                      onDragStart={() => setDragCard(card.id)}
                      onDragEnd={() => { setDragCard(null); setDragOver(null); }}
                      onClick={() => setExpandedCard(expandedCard === card.id ? null : card.id)}
                      className={`rounded-xl border cursor-grab active:cursor-grabbing transition-all ${
                        dragCard === card.id
                          ? "opacity-40 scale-95"
                          : "bg-[#0C0C14] border-white/[0.07] hover:border-white/[0.13] hover:shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
                      }`}
                    >
                      <div className="p-3">
                        {/* Company */}
                        <div className="flex items-center gap-2 mb-2">
                          <div
                            className="w-6 h-6 rounded-md flex items-center justify-center text-white text-[8px] font-black shrink-0"
                            style={{ background: card.logo }}
                          >
                            {card.company[0]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-bold text-white/80 truncate">{card.company}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={(e) => handleDeleteCard(e, card.id)}
                              className="p-1 text-white/20 hover:text-red-400 rounded transition-colors"
                              title="Delete application"
                            >
                              <Trash2 size={10} />
                            </button>
                            <GripVertical size={10} className="text-white/15 shrink-0" />
                          </div>
                        </div>

                        <p className="text-[10px] text-white/45 leading-snug mb-2 truncate">{card.role}</p>

                        {/* Date + Salary */}
                        <div className="flex items-center justify-between text-[9px] text-white/25">
                          <div className="flex items-center gap-1">
                            <Calendar size={8} />
                            {card.appliedDate}
                          </div>
                          <span className="font-mono">{card.salary}</span>
                        </div>

                        {/* Next action */}
                        {card.nextAction && (
                          <div className="mt-2 pt-2 border-t border-white/[0.04]">
                            <p className="text-[9px] text-white/35 leading-snug" style={{ color: col.color }}>
                              → {card.nextAction}
                            </p>
                          </div>
                        )}

                        {/* Recruiter */}
                        {card.recruiter && (
                          <div className="mt-1.5 flex items-center gap-1 text-[9px] text-white/25">
                            <User size={8} />
                            {card.recruiter}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Drop zone hint */}
                {colCards.length === 0 && (
                  <div className={`h-20 rounded-xl border-2 border-dashed flex items-center justify-center transition-all ${
                    isOver ? "border-white/20 bg-white/[0.02]" : "border-white/[0.04]"
                  }`}>
                    <p className="text-[9px] text-white/20 text-center">Drop here</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add new application button */}
      <div className="mt-4 flex justify-center">
        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] text-[11px] font-semibold text-white/40 hover:text-white hover:bg-white/[0.05] transition-all cursor-pointer"
        >
          <Plus size={12} />
          Track new application
        </button>
      </div>

      {/* Modal for adding new application */}
      <Dialog
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Track New Application"
        description="Add a company and role to your career pipeline to monitor interview stages and follow-ups."
      >
        <form onSubmit={handleCreateApplication} className="space-y-4 pt-2">
          {formError && (
            <p className="text-xs text-red-500 font-medium">{formError}</p>
          )}

          <div>
            <label className="text-xs font-semibold text-[#28252D] block mb-1">Company Name *</label>
            <input
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Microsoft, Razorpay, Swiggy"
              className="w-full h-10 px-3.5 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#28252D] block mb-1">Role Title *</label>
            <input
              type="text"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Senior Software Engineer"
              className="w-full h-10 px-3.5 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-[#28252D] block mb-1">Salary / Compensation</label>
              <input
                type="text"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="e.g. ₹24L-₹32L or $150k"
                className="w-full h-10 px-3.5 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#28252D] block mb-1">Pipeline Stage</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as Column)}
                className="w-full h-10 px-3 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B] bg-[#FFFFFF] cursor-pointer"
              >
                {COLUMNS.map(col => (
                  <option key={col.id} value={col.id}>{col.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#28252D] block mb-1">Next Action / Milestone</label>
            <input
              type="text"
              value={nextAction}
              onChange={(e) => setNextAction(e.target.value)}
              placeholder="e.g. Follow up with recruiter on Thursday"
              className="w-full h-10 px-3.5 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E6E1EC]">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setIsAddModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
            >
              Add to Pipeline
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}

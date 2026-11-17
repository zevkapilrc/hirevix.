"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import {
  Bookmark, Send, ClipboardList, Video, Trophy, CheckCircle2,
  Plus, MoreHorizontal, Calendar, User, MessageSquare, Bell,
  Trash2, GripVertical, ExternalLink, Clock
} from "lucide-react";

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
  { id: "saved",      label: "Saved",       icon: Bookmark,      color: "#818CF8", bg: "#4F46E5" },
  { id: "applied",    label: "Applied",     icon: Send,          color: "#38BDF8", bg: "#0891B2" },
  { id: "assessment", label: "Assessment",  icon: ClipboardList, color: "#FBBF24", bg: "#D97706" },
  { id: "interview",  label: "Interview",   icon: Video,         color: "#34D399", bg: "#10B981" },
  { id: "offer",      label: "Offer",       icon: Trophy,        color: "#F472B6", bg: "#3D66A8" },
  { id: "accepted",   label: "Accepted",    icon: CheckCircle2,  color: "#86EFAC", bg: "#16A34A" },
];

const INITIAL_CARDS: AppCard[] = [
  { id: "1", company: "Stripe",    role: "Senior Full Stack Engineer", logo: "linear-gradient(135deg,#635BFF,#9B8AFB)", appliedDate: "Jul 14", salary: "$160k-$210k", status: "applied",    recruiter: "Sarah M.",   nextAction: "Technical screen in 2 days" },
  { id: "2", company: "Vercel",    role: "Backend Engineer - Platform", logo: "linear-gradient(135deg,#1a1a1a,#404040)", appliedDate: "Jul 12", salary: "$130k-$175k", status: "interview",  recruiter: "Alex K.",    nextAction: "System design round tomorrow" },
  { id: "3", company: "Linear",    role: "Product Engineer",            logo: "linear-gradient(135deg,#5E6AD2,#3E4EB8)", appliedDate: "Jul 10", salary: "$140k-$180k", status: "assessment", nextAction: "Complete take-home by Jul 18" },
  { id: "4", company: "Anthropic", role: "AI/ML Engineer",              logo: "linear-gradient(135deg,#D97706,#F59E0B)", appliedDate: "Jul 8",  salary: "$200k-$280k", status: "saved",      nextAction: "Tailor resume for ML roles" },
  { id: "5", company: "Google",    role: "Software Engineer II",        logo: "linear-gradient(135deg,#6941F5,#10B981)", appliedDate: "Jul 6",  salary: "₹32L-₹55L",  status: "applied",    nextAction: "Waiting for recruiter response" },
];

export function ApplicationTracker() {
  const [cards, setCards] = useState<AppCard[]>(INITIAL_CARDS);
  const [dragCard, setDragCard] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<Column | null>(null);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const getCards = (col: Column) => cards.filter(c => c.status === col);

  const moveCard = (cardId: string, toCol: Column) => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, status: toCol } : c));
    setDragCard(null);
    setDragOver(null);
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
                          <GripVertical size={10} className="text-white/15 shrink-0" />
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
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] text-[11px] font-semibold text-white/40 hover:text-white hover:bg-white/[0.05] transition-all cursor-pointer">
          <Plus size={12} />
          Track new application
        </button>
      </div>
    </div>
  );
}

"use client";
import { motion } from "framer-motion";
import { Users, Building2, Video, MessageSquare, BarChart3, Zap } from "lucide-react";

export default function TeamPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <span className="text-[9px] font-black uppercase tracking-widest text-burgundy-light border border-burgundy/20 bg-burgundy/10 px-3 py-1 rounded-full">Enterprise</span>
        <h1 className="font-display font-black text-3xl text-white mt-3 mb-2">Team Workspace</h1>
        <p className="text-text-muted text-sm">Collaborate with mentors, recruiters, and teammates on career development.</p>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-white/[0.06] bg-white/[0.02] p-16 flex flex-col items-center text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/20 flex items-center justify-center mb-6">
          <Building2 size={28} className="text-purple-400" />
        </div>
        <h2 className="font-display font-bold text-xl text-white mb-3">Team Workspace</h2>
        <p className="text-text-muted text-sm max-w-md mb-8 leading-relaxed">
          Invite mentors, get recruiter reviews, share progress, and collaborate on career goals with your team.
        </p>
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-8">
          {[
            { icon: Users, label: "Mentor Reviews" },
            { icon: Video, label: "Video Feedback" },
            { icon: MessageSquare, label: "Comment Threads" },
            { icon: BarChart3, label: "Team Analytics" },
          ].map((f) => (
            <div key={f.label} className="p-4 rounded-xl border border-white/[0.05] bg-white/[0.02] flex flex-col items-center gap-2">
              <f.icon size={18} className="text-purple-400" />
              <span className="text-[11px] font-semibold text-text-muted">{f.label}</span>
            </div>
          ))}
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-bold">
          <Zap size={14} />
          Coming in Enterprise Plan
        </div>
      </motion.div>
    </div>
  );
}

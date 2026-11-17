"use client";

import React from "react";
import { ArrowUpRight, TrendingUp, Clock } from "lucide-react";

export interface SessionRow {
  id: string;
  type: string;
  previousScore: number;
  score: number;
  date: string;
  duration: string;
}

interface Props {
  sessions?: SessionRow[];
  onViewFeedback: (sessionId: string) => void;
  onViewAllHistory: () => void;
}

export function RecentPracticeList({
  sessions = [
    {
      id: "ses-1",
      type: "Technical mock",
      previousScore: 74,
      score: 82,
      date: "Today",
      duration: "15 min",
    },
    {
      id: "ses-2",
      type: "Behavioral",
      previousScore: 68,
      score: 74,
      date: "Yesterday",
      duration: "20 min",
    },
    {
      id: "ses-3",
      type: "System design",
      previousScore: 58,
      score: 64,
      date: "3 days ago",
      duration: "30 min",
    },
  ],
  onViewFeedback,
  onViewAllHistory,
}: Props) {
  return (
    <div className="w-full bg-white dark:bg-[#141416] rounded-xl border border-[#E5E7EB] dark:border-neutral-800 p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-[#111827] dark:text-white m-0">
            Recent practice
          </h3>
          <button
            onClick={onViewAllHistory}
            className="text-[12px] font-medium text-[#17143F] dark:text-[#F39EB0] hover:underline bg-transparent border-none p-0 cursor-pointer"
          >
            View history
          </button>
        </div>

        <div className="divide-y divide-[#E5E7EB] dark:divide-neutral-800">
          {sessions.map((session) => {
            const delta = session.score - session.previousScore;
            return (
              <div
                key={session.id}
                onClick={() => onViewFeedback(session.id)}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 group cursor-pointer"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-medium text-[#111827] dark:text-neutral-200 group-hover:text-[#6941F5] dark:group-hover:text-[#F39EB0] transition-colors truncate">
                      {session.type}
                    </span>
                    <span className="text-[11px] text-[#6B7280] dark:text-neutral-500 flex items-center gap-1 shrink-0">
                      <span>·</span>
                      <span>{session.date}</span>
                      <span>({session.duration})</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-0.5 text-[12px] text-[#6B7280] dark:text-neutral-400">
                    <span>
                      {session.previousScore} →{" "}
                      <strong className="text-[#111827] dark:text-white font-semibold">
                        {session.score}
                      </strong>
                    </span>
                    {delta > 0 && (
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#16805C] dark:text-emerald-400">
                        <TrendingUp size={11} />
                        <span>+{delta}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-[12px] font-medium text-[#6B7280] dark:text-neutral-400 group-hover:text-[#6941F5] dark:group-hover:text-[#F39EB0] transition-colors flex items-center gap-0.5 shrink-0">
                  <span>Feedback</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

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
    <div className="w-full bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-[#28252D] m-0">
            Recent practice
          </h3>
          <button
            onClick={onViewAllHistory}
            className="text-[12px] font-medium text-[#28252D] hover:underline bg-transparent border-none p-0 cursor-pointer"
          >
            View history
          </button>
        </div>

        <div className="divide-y divide-[#E5E7EB]">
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
                    <span className="text-[14px] font-medium text-[#28252D] group-hover:text-[#5F4A8B] transition-colors truncate">
                      {session.type}
                    </span>
                    <span className="text-[11px] text-[#7E778B] flex items-center gap-1 shrink-0">
                      <span>·</span>
                      <span>{session.date}</span>
                      <span>({session.duration})</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-0.5 text-[12px] text-[#7E778B]">
                    <span>
                      {session.previousScore} →{" "}
                      <strong className="text-[#28252D] font-semibold">
                        {session.score}
                      </strong>
                    </span>
                    {delta > 0 && (
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#16805C]">
                        <TrendingUp size={11} />
                        <span>+{delta}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-[12px] font-medium text-[#7E778B] group-hover:text-[#5F4A8B] transition-colors flex items-center gap-0.5 shrink-0">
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

"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface OverallScoreRingProps {
  score: number;
  grade: string;
  size?: number;
}

export const OverallScoreRing: React.FC<OverallScoreRingProps> = ({
  score,
  grade,
  size = 180,
}) => {
  const [currentScore, setCurrentScore] = useState(0);

  useEffect(() => {
    const duration = 1200; // 1.2s animation
    const steps = 40;
    const stepTime = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += score / steps;
      if (current >= score) {
        setCurrentScore(score);
        clearInterval(timer);
      } else {
        setCurrentScore(Math.round(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [score]);

  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (currentScore / 100) * circumference;

  const getGradeColor = (g: string) => {
    if (g.startsWith("A")) return "bg-[#16A34A] text-white";
    if (g.startsWith("B")) return "bg-[#6941F5] text-white";
    if (g.startsWith("C")) return "bg-[#D97706] text-white";
    return "bg-[#DC2626] text-white";
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E6E4E0"
          strokeWidth={strokeWidth}
          fill="transparent"
        />

        {/* Progress Ring */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#scoreGradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#102844" />
            <stop offset="100%" stopColor="#1B1535" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.span
          className="text-4xl sm:text-5xl font-black text-[#181818] tracking-tight font-mono"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {currentScore}
        </motion.span>
        <span className="text-[10px] uppercase tracking-wider font-bold text-[#858585] font-mono mt-0.5">
          Overall Score
        </span>
        <span
          className={`mt-1.5 px-2.5 py-0.5 rounded-full text-xs font-black ${getGradeColor(
            grade
          )} shadow-xs`}
        >
          Grade {grade}
        </span>
      </div>
    </div>
  );
};

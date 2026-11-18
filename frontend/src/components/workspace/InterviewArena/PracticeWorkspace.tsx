"use client";

import React, { useState } from "react";
import {
  Code2,
  MessageSquare,
  Server,
  UserCheck,
  FileText,
  Building2,
  Trophy,
  HelpCircle,
  Mic,
  ArrowRight,
  Sparkles,
  RotateCcw
} from "lucide-react";
import { PracticeSelector, PracticeType, PracticeMode } from "./components/PracticeSelector";
import { QuickQuestionCard } from "./components/QuickQuestionCard";
import { MockSetupModal } from "./components/MockSetupModal";
import { InterviewViewId } from "./InterviewNavHeader";

interface Props {
  targetRole?: string;
  candidateName?: string;
  onLaunchArena: (view: InterviewViewId) => void;
}

export function PracticeWorkspace({
  targetRole = "Machine Learning / AI Engineer",
  candidateName = "Candidate",
  onLaunchArena,
}: Props) {
  const [selectedType, setSelectedType] = useState<PracticeType>("system_design");
  const [activeMode, setActiveMode] = useState<PracticeMode>("questions");
  const [isMockModalOpen, setIsMockModalOpen] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(4);

  const QUESTIONS_DATA = [
    {
      id: "q-1",
      topic: "System Design",
      difficulty: "Intermediate",
      text: "How would you design a scalable real-time notification service handling 100k events/sec?",
      hint: "Use pub/sub event brokers (Kafka/RabbitMQ) with horizontally scaled WebSocket connection managers.",
    },
    {
      id: "q-2",
      topic: "System Design",
      difficulty: "Intermediate",
      text: "How would you design a scalable recommendation system with real-time candidate retrieval?",
      hint: "Decompose into two stages: lightweight candidate generation (approximate nearest neighbor embeddings) and deep neural ranking.",
    },
    {
      id: "q-3",
      topic: "Technical (Python/ML)",
      difficulty: "Advanced",
      text: "Explain gradient descent convergence subtleties and how learning rate schedules prevent oscillations.",
      hint: "Contrast SGD with Adam/cosine annealing and explain how adaptive second moments stabilize ill-conditioned loss surfaces.",
    },
    {
      id: "q-4",
      topic: "Behavioral (STAR)",
      difficulty: "Intermediate",
      text: "Describe a project where technical trade-offs forced you to compromise between velocity and architecture.",
      hint: "Use STAR: Detail the Situation, your specific Task, the Action taken with team buy-in, and measurable business Results.",
    },
  ];

  const currentQ = QUESTIONS_DATA[(questionIndex - 1) % QUESTIONS_DATA.length];

  const handleStartPractice = (type: PracticeType, mode: PracticeMode) => {
    setSelectedType(type);
    setActiveMode(mode);

    if (mode === "mock") {
      setIsMockModalOpen(true);
    } else if (mode === "live") {
      onLaunchArena("live");
    } else if (type === "system_design" && mode !== "questions") {
      onLaunchArena("system_design");
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 sm:gap-8 max-w-4xl mx-auto text-[#111827] dark:text-white">
      {/* Introduction */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#111827] dark:text-white leading-tight m-0">
          Focused Practice
        </h1>
        <p className="text-[14px] text-[#6B7280] dark:text-neutral-400 font-normal m-0">
          Prepare for {targetRole} interviews through progressive drills and interactive evaluations.
        </p>
      </div>

      {/* Practice Configuration Bar */}
      <PracticeSelector
        targetRole={targetRole}
        hasResume={true}
        hasJobTarget={true}
        onStartPractice={handleStartPractice}
        onBrowseQuestions={(type) => onLaunchArena("questions")}
      />

      {/* Interactive Practice Questions Panel (Active when 'questions' mode is selected) */}
      {activeMode === "questions" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-[#6B7280] dark:text-neutral-400">
              Interactive question drill
            </span>
            <span className="text-[12px] text-[#17143F] dark:text-[#E7E3F5] font-medium">
              Instant AI evaluation enabled
            </span>
          </div>

          <QuickQuestionCard
            questionNumber={questionIndex}
            totalQuestions={10}
            questionText={currentQ.text}
            topic={currentQ.topic}
            difficulty={currentQ.difficulty}
            hintText={currentQ.hint}
            onNextQuestion={() => setQuestionIndex((prev) => (prev % 10) + 1)}
          />
        </div>
      )}

      {/* Mock Setup Modal */}
      <MockSetupModal
        isOpen={isMockModalOpen}
        onClose={() => setIsMockModalOpen(false)}
        targetRole={targetRole}
        initialType={
          selectedType === "system_design"
            ? "System Design"
            : selectedType === "behavioral"
            ? "Behavioral"
            : selectedType === "hr"
            ? "HR & Culture"
            : "Technical"
        }
        onStart={(config) => {
          setIsMockModalOpen(false);
          onLaunchArena("mock");
        }}
      />
    </div>
  );
}

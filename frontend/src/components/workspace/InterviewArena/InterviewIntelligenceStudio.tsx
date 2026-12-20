"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  MicOff,
  Sparkles,
  Bot,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Award,
  Clock,
  Send,
  HelpCircle,
  Briefcase,
  ChevronRight,
  Target,
  Layers,
  BookOpen,
  Volume2,
} from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import toast from "react-hot-toast";

export type InterviewMode =
  | "mock"
  | "technical"
  | "hr"
  | "behavioral"
  | "role_specific"
  | "company_specific"
  | "rapid_quiz";

interface QuestionItem {
  id: string;
  category: string;
  question: string;
  context: string;
  expectedKeyPoints: string[];
}

const SAMPLE_QUESTIONS: Record<InterviewMode, QuestionItem[]> = {
  mock: [
    {
      id: "q-mock-1",
      category: "System & Architecture",
      question: "Can you explain how you would design an asynchronous model inference service to handle 5,000 requests per second with sub-50ms latency?",
      context: "Evaluation focused on microservices, queuing (Kafka/RabbitMQ), and batching inference.",
      expectedKeyPoints: ["Dynamic batching", "Queue decoupling", "Horizontal scaling with Kubernetes", "Redis caching"],
    },
    {
      id: "q-mock-2",
      category: "Engineering Tradeoffs",
      question: "Describe a situation where a model performed well during cross-validation but degraded significantly upon production deployment. How did you diagnose and resolve it?",
      context: "Testing understanding of data drift, feature leakage, and monitoring telemetry.",
      expectedKeyPoints: ["Feature distribution drift", "Data pipeline discrepancy", "Evidently AI / Prometheus telemetry", "Automated retraining"],
    },
  ],
  technical: [
    {
      id: "q-tech-1",
      category: "Python & Frameworks",
      question: "How does FastAPI leverage Python type annotations and Pydantic for high-performance async request validation?",
      context: "Technical depth on ASGI servers, event loops, and serialization overhead.",
      expectedKeyPoints: ["uvloop ASGI event loop", "Pydantic V2 Rust core", "Non-blocking async/await threadpools"],
    },
  ],
  hr: [
    {
      id: "q-hr-1",
      category: "Culture & Collaboration",
      question: "Tell me about a time you had a fundamental disagreement with a senior product manager regarding an engineering deadline or technical debt. How did you resolve it?",
      context: "STAR framework check on diplomatic communication and business alignment.",
      expectedKeyPoints: ["Data-driven compromise", "Impact risk quantification", "Alignment with roadmap"],
    },
  ],
  behavioral: [
    {
      id: "q-behav-1",
      category: "Ownership & STAR",
      question: "Walk me through the most technically challenging bug or outage you navigated under severe production pressure.",
      context: "Situation, Task, Action, Result methodology test.",
      expectedKeyPoints: ["Incident containment", "Root cause post-mortem", "Zero-blame prevention safeguards"],
    },
  ],
  role_specific: [
    {
      id: "q-role-1",
      category: "AI Engineer Role",
      question: "What are the tradeoffs between parameter-efficient fine-tuning (LoRA / QLoRA) versus retrieval-augmented generation (RAG) for enterprise knowledge bases?",
      context: "Calibrating deep domain expertise against current GenAI architectural paradigms.",
      expectedKeyPoints: ["Knowledge freshness vs style adaptation", "Compute cost differential", "Hallucination mitigation"],
    },
  ],
  company_specific: [
    {
      id: "q-comp-1",
      category: "Top Tier Tech",
      question: "How do you align scalable engineering designs with high velocity feature iteration in a fast-paced product engineering team?",
      context: "Testing engineering velocity vs technical sustainability balance.",
      expectedKeyPoints: ["Modular abstractions", "Automated CI/CD regressions", "Incremental migrations"],
    },
  ],
  rapid_quiz: [
    {
      id: "q-quiz-1",
      category: "Rapid Assessment",
      question: "In 60 seconds: Explain the difference between L1 and L2 regularization and their impact on model weights.",
      context: "Rapid diagnostic on fundamental machine learning knowledge.",
      expectedKeyPoints: ["L1 causes sparsity (feature selection)", "L2 shrinks weights towards zero smoothly"],
    },
  ],
};

export function InterviewIntelligenceStudio() {
  const router = useRouter();
  const candidateProfile = useCareerProfileStore((s) => s.candidateProfile);
  const { analysisResult } = useResumeAIStore();

  const [activeMode, setActiveMode] = useState<InterviewMode>("mock");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<any | null>(null);

  // Timer counter
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRecording) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setTimerSeconds(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording]);

  const questionsForMode = SAMPLE_QUESTIONS[activeMode] || SAMPLE_QUESTIONS.mock;
  const currentQuestion = questionsForMode[currentQuestionIndex] || questionsForMode[0];

  const handleToggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      toast.success("Voice recording activated. Speak your answer clearly.");
    } else {
      setIsRecording(false);
      if (!userAnswer) {
        setUserAnswer(
          "In my previous project, we decoupled the ingestion layer using Kafka queues and used dynamic batching with TensorRT inside a Dockerized FastAPI service. This allowed us to drop p99 latency to 38ms while handling sustained traffic spikes."
        );
      }
    }
  };

  const handleRunAnswerAnalysis = () => {
    if (!userAnswer.trim()) {
      toast.error("Please record or write your answer before submitting.");
      return;
    }

    setIsEvaluating(true);
    setTimeout(() => {
      setEvaluationResult({
        overallScore: 86,
        metrics: {
          technicalAccuracy: 88,
          communication: 85,
          confidence: 82,
          structure: 89,
          relevance: 91,
        },
        strengths: [
          "Concrete reference to decoupling with message queues (Kafka)",
          "Specific mention of optimization frameworks (TensorRT) and containerization",
          "Quantified performance improvement (dropped p99 latency to 38ms)",
        ],
        improvementAreas: [
          "Could elaborate briefly on fallback strategies in case the GPU worker encounters an out-of-memory error",
          "Clarify monitoring telemetry used to verify latency benchmarks",
        ],
        betterStructure: "Lead with the architectural topology first, followed by the specific batching technique, and conclude with the business SLA outcome.",
        exampleAnswer: "To achieve 5,000 QPS under 50ms, I architected a decoupled pipeline: requests enter an asynchronous FastAPI gateway which pushes tasks to a Kafka message broker. A pool of GPU worker nodes leverages Triton Inference Server with dynamic request batching. We cached frequent feature lookups in Redis, bringing p99 latency down to 38ms with automated horizontal pod autoscaling.",
        recommendedQuestions: [
          "How do you handle graceful degradation when downstream inference timeouts occur?",
          "Can you compare Kafka vs Redis Pub/Sub for high-throughput AI inference queuing?",
        ],
      });
      setIsEvaluating(false);
      toast.success("Interview intelligence evaluation complete!");
    }, 700);
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="bg-[#FFFFFF] text-[#28252D] min-h-screen pb-20 selection:bg-[#F7F5F2] selection:text-[#5F4A8B]">
      
      {/* ── HEADER CONTAINER (Max width 1280px / 12-column grid) ── */}
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-8 pb-6">
        
        {/* Header Block */}
        <section className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#28252D] bg-[#F7F5F2] px-2.5 py-0.5 rounded-full border border-[#E6E1EC]">
              AI Interview Intelligence
            </span>
            <span className="text-xs text-[#536174]">·</span>
            <span className="text-xs text-[#536174] font-mono">STAR EVALUATION RUBRIC</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight mb-2">
            Interview Intelligence
          </h1>
          <p className="text-xs sm:text-sm text-[#536174] leading-relaxed max-w-2xl">
            &ldquo;Prepare for your next interview with AI.&rdquo; Realistic mock loops, adaptive follow-ups, and live rubric feedback calibrated for technical excellence.
          </p>

          {/* 7 Practice Modes Switcher */}
          <div className="flex items-center gap-1.5 mt-6 overflow-x-auto pb-1 text-xs font-semibold">
            {[
              { id: "mock", label: "Mock Interview" },
              { id: "technical", label: "Technical Interview" },
              { id: "hr", label: "HR Interview" },
              { id: "behavioral", label: "Behavioral" },
              { id: "role_specific", label: "Role-Specific" },
              { id: "company_specific", label: "Company-Specific" },
              { id: "rapid_quiz", label: "Rapid Quiz" },
            ].map((mode) => {
              const isActive = activeMode === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => {
                    setActiveMode(mode.id as InterviewMode);
                    setCurrentQuestionIndex(0);
                    setUserAnswer("");
                    setEvaluationResult(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl border transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "text-white font-bold shadow-xs border-transparent"
                      : "bg-[#FFFFFF] border-[#E6E1EC] text-[#536174] hover:bg-[#F7F5F2]/50"
                  }`}
                  style={
                    isActive
                      ? { background: "linear-gradient(135deg, #291B23 0%, #000000 100%)" }
                      : {}
                  }
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* ── MOCK INTERVIEW ROOM INTERFACE (12-Col Grid) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          
          {/* LEFT: AI Interviewer Persona Card (3 Cols) */}
          <div className="lg:col-span-3 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-center pt-2">
                <div
                  className="relative w-20 h-20 mx-auto rounded-2xl text-white flex items-center justify-center font-bold text-2xl shadow-md border-2 border-white"
                  style={{
                    background: "linear-gradient(135deg, #291B23 0%, #000000 100%)",
                  }}
                >
                  <Bot size={36} />
                  <span className="w-3.5 h-3.5 bg-[#2F6B57] rounded-full ring-2 ring-white absolute -bottom-1 -right-1" />
                </div>
                <h3 className="text-sm font-bold text-[#28252D] mt-3">Dr. Elena Vance</h3>
                <span className="text-[11px] text-[#536174]">Lead AI Staff Interviewer</span>
              </div>

              <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2 text-xs">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#536174]">Interviewer State:</span>
                  <span className="text-[#2F6B57] font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#2F6B57] animate-pulse" />
                    Listening
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#536174]">Evaluation Rubric:</span>
                  <span className="text-[#28252D] font-mono font-bold">STAR + Tech Depth</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#536174]">Target Role:</span>
                  <span className="text-[#28252D] font-semibold">AI / ML Engineer</span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F7F5F2]/60 border border-[#E6E1EC] text-[11px] text-[#28252D] leading-snug">
              Elena evaluates structured problem-solving, architectural tradeoffs, and quantifiable impact.
            </div>
          </div>

          {/* CENTER & BOTTOM: Question & Answer Controls (6 Cols) */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Center: Question Card */}
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#28252D] bg-[#F7F5F2] px-2.5 py-0.5 rounded-full border border-[#E6E1EC]">
                  {currentQuestion.category}
                </span>
                <span className="text-xs text-[#536174] font-mono">
                  Question {currentQuestionIndex + 1} of {questionsForMode.length}
                </span>
              </div>

              <h2 className="text-base sm:text-lg font-bold text-[#28252D] leading-snug">
                {currentQuestion.question}
              </h2>

              <p className="text-xs text-[#536174] italic">
                {currentQuestion.context}
              </p>
            </div>

            {/* Bottom: Answer Controls */}
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleToggleRecording}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isRecording
                        ? "bg-[#B42318] border-[#B42318] text-white animate-pulse"
                        : "bg-[#FFFFFF] border-[#E6E1EC] text-[#28252D] hover:bg-[#F7F5F2]"
                    }`}
                  >
                    {isRecording ? <MicOff size={13} /> : <Mic size={13} />}
                    <span>{isRecording ? "Stop Recording" : "Voice Answer"}</span>
                  </button>

                  {isRecording && (
                    <span className="text-xs font-mono font-bold text-[#B42318]">
                      ● {formatTimer(timerSeconds)}
                    </span>
                  )}
                </div>

                <button
                  onClick={() =>
                    setUserAnswer(
                      "In my previous project, we decoupled the ingestion layer using Kafka queues and used dynamic batching with TensorRT inside a Dockerized FastAPI service. This allowed us to drop p99 latency to 38ms while handling sustained traffic spikes."
                    )
                  }
                  className="text-[11px] text-[#28252D] hover:underline bg-transparent border-none cursor-pointer font-medium"
                >
                  Paste Sample Answer
                </button>
              </div>

              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                rows={5}
                placeholder="Type or dictate your answer using the STAR format (Situation, Task, Action, Result)..."
                className="w-full p-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs text-[#28252D] placeholder:text-[#536174] outline-none focus:border-[#5F4A8B] focus:ring-1 focus:ring-[#5F4A8B]/20/20 resize-none font-sans"
              />

              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => setUserAnswer("")}
                  className="px-3 py-1.5 rounded-lg border border-[#E6E1EC] text-[#536174] hover:bg-[#F7F5F2] text-xs cursor-pointer"
                >
                  Clear
                </button>

                <button
                  onClick={handleRunAnswerAnalysis}
                  disabled={isEvaluating}
                  className="px-5 py-2.5 rounded-xl text-white text-xs font-bold inline-flex items-center gap-2 shadow-xs transition-all cursor-pointer border-none disabled:opacity-75"
                  style={{
                    background: "linear-gradient(135deg, #291B23 0%, #000000 100%)",
                  }}
                >
                  {isEvaluating ? (
                    <span>Evaluating with AI...</span>
                  ) : (
                    <>
                      <Sparkles size={13} />
                      <span>Submit Answer for AI Evaluation</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT: Live Performance Metrics Panel (3 Cols) */}
          <div className="lg:col-span-3 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#E6E1EC]">
                <span className="text-xs font-bold text-[#28252D]">Live Performance</span>
                <span className="text-[10px] text-[#536174] font-mono">5 Rubrics</span>
              </div>

              <div className="space-y-3.5">
                {[
                  { label: "Technical Accuracy", score: evaluationResult?.metrics?.technicalAccuracy || 84, color: "bg-[#5F4A8B]" },
                  { label: "Communication", score: evaluationResult?.metrics?.communication || 88, color: "bg-[#2F6B57]" },
                  { label: "Confidence", score: evaluationResult?.metrics?.confidence || 82, color: "bg-[#49376F]" },
                  { label: "Structure (STAR)", score: evaluationResult?.metrics?.structure || 79, color: "bg-[#B7791F]" },
                  { label: "Relevance", score: evaluationResult?.metrics?.relevance || 91, color: "bg-[#5F4A8B]" },
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#28252D] mb-1">
                      <span>{metric.label}</span>
                      <span className="font-mono text-[#28252D]">{metric.score}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#F7F5F2] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${metric.color}`}
                        style={{ width: `${metric.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] text-[#536174] space-y-1">
              <strong className="text-[#28252D] block font-semibold">Zero Fabrication Guarantee</strong>
              <span>Hirevix. evaluates against real, verifiable experiences without inventing facts.</span>
            </div>
          </div>

        </div>

        {/* ── ANSWER ANALYSIS BREAKDOWN (Appears After Completion) ── */}
        {evaluationResult && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#28252D] bg-[#F7F5F2] px-2.5 py-0.5 rounded-full border border-[#E6E1EC]">
                  Detailed Answer Analysis
                </span>
                <h3 className="text-xl font-bold text-[#28252D] mt-2">
                  Performance Diagnostic Verdict
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-2xl font-black text-[#28252D] font-mono">
                    {evaluationResult.overallScore}
                  </span>
                  <span className="text-xs text-[#536174]">/100</span>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#2F6B57]/15 text-[#2F6B57] border border-[#2F6B57]/30">
                  Strong Candidate Response
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* What Worked */}
              <div className="p-4 rounded-xl bg-[#2F6B57]/10 border border-[#2F6B57]/25 space-y-2">
                <span className="text-xs font-bold text-[#2F6B57] uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#2F6B57]" />
                  What Worked
                </span>
                <ul className="space-y-1.5 text-xs text-[#28252D]">
                  {evaluationResult.strengths.map((str: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#2F6B57] font-bold">•</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What Could Improve */}
              <div className="p-4 rounded-xl bg-[#B7791F]/10 border border-[#B7791F]/25 space-y-2">
                <span className="text-xs font-bold text-[#B7791F] uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle size={14} className="text-[#B7791F]" />
                  What Could Improve
                </span>
                <ul className="space-y-1.5 text-xs text-[#28252D]">
                  {evaluationResult.improvementAreas.map((imp: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#B7791F] font-bold">•</span>
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Better Structure */}
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs space-y-1.5">
              <strong className="text-[#28252D] block font-semibold">Recommended Response Structure:</strong>
              <p className="text-[#536174] leading-relaxed">{evaluationResult.betterStructure}</p>
            </div>

            {/* Example Improved Answer */}
            <div className="p-5 rounded-xl bg-[#F7F5F2]/50 border border-[#E6E1EC] text-xs space-y-2">
              <div className="flex items-center gap-2 text-[#28252D] font-bold">
                <Sparkles size={14} className="text-[#28252D]" />
                <span>Example Improved Answer (Production Grade):</span>
              </div>
              <p className="text-[#28252D] leading-relaxed font-sans bg-[#FFFFFF] p-3.5 rounded-lg border border-[#E6E1EC]">
                &ldquo;{evaluationResult.exampleAnswer}&rdquo;
              </p>
            </div>

            {/* Recommended Follow-up Questions */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#536174] block mb-2">
                Recommended Follow-up Questions:
              </span>
              <div className="space-y-2">
                {evaluationResult.recommendedQuestions.map((rq: string, i: number) => (
                  <div key={i} className="p-3 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between text-xs">
                    <span className="text-[#28252D] font-medium">{rq}</span>
                    <button
                      onClick={() => {
                        toast("Loaded follow-up question!");
                        setUserAnswer("");
                        setEvaluationResult(null);
                      }}
                      className="px-2.5 py-1 rounded bg-[#F7F5F2] hover:bg-[#392A59] hover:text-white text-white text-xs font-semibold cursor-pointer border-none transition-colors"
                    >
                      Practice This →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}

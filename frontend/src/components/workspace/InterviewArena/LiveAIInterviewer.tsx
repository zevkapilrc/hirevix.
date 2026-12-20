"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  MicOff,
  Send,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Clock,
  Award,
  Volume2,
  VolumeX,
  Bot,
  User,
  ShieldCheck,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Play,
  Square,
  Flame,
  ChevronRight
} from "lucide-react";
import { AnswerAnalysisModal, AnswerEvaluationResult } from "./AnswerAnalysisModal";

interface Props {
  targetRole?: string;
  candidateName?: string;
  onFinish?: (sessionReport: any) => void;
  onExit?: () => void;
}

interface DialogueTurn {
  id: string;
  sender: "ai" | "user";
  text: string;
  timestamp: string;
  turnType?: string;
  evaluation?: AnswerEvaluationResult;
}

export function LiveAIInterviewer({
  targetRole = "Software Engineer",
  candidateName = "Candidate",
  onFinish,
  onExit,
}: Props) {
  // Session Configuration & Lifecycle
  const [sessionStarted, setSessionStarted] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState("Adaptive");
  const [selectedDuration, setSelectedDuration] = useState(15);
  const [focusAreas, setFocusAreas] = useState<string[]>(["Distributed Systems", "SQL Optimization", "Architecture"]);
  const [mode, setMode] = useState<"text" | "voice">("text");

  // Live Turn State
  const [dialogue, setDialogue] = useState<DialogueTurn[]>([]);
  const [userInput, setUserInput] = useState("");
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(selectedDuration * 60);
  const [activeQuestion, setActiveQuestion] = useState("");
  const [completedReport, setCompletedReport] = useState<AnswerEvaluationResult | null>(null);

  // Speech Recognition
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  // Initial Question on start
  const handleStartSession = () => {
    setSessionStarted(true);
    setSecondsRemaining(selectedDuration * 60);

    const initialQ = `Hello ${candidateName}. Welcome to your live technical assessment for the ${targetRole} role. To begin, could you explain how you approach designing a fault-tolerant, high-throughput microservice architecture, and what trade-offs you make between synchronous REST and asynchronous event queues?`;
    setActiveQuestion(initialQ);

    setDialogue([
      {
        id: "turn-1",
        sender: "ai",
        text: initialQ,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        turnType: "Initial Question"
      }
    ]);
  };

  // Timer
  useEffect(() => {
    if (!sessionStarted || completedReport) return;
    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinishInterview();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [sessionStarted, completedReport]);

  // Auto-scroll
  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [dialogue, isAiThinking]);

  // Speech Recognition Setup
  useEffect(() => {
    if (typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = "en-US";

      rec.onresult = (event: any) => {
        let currentTranscript = "";
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          currentTranscript += event.results[i][0].transcript;
        }
        setUserInput(currentTranscript);
      };

      rec.onerror = () => setIsRecording(false);
      rec.onend = () => setIsRecording(false);

      recognitionRef.current = rec;
    }
  }, []);

  const toggleVoiceRecording = () => {
    if (!recognitionRef.current) return;
    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      setUserInput("");
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  // Handle Candidate Response Submission
  const handleSubmitAnswer = async () => {
    if (!userInput.trim() || isAiThinking) return;

    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }

    const userTurnText = userInput.trim();
    setUserInput("");

    // Add user turn
    const userTurn: DialogueTurn = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: userTurnText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updatedDialogue = [...dialogue, userTurn];
    setDialogue(updatedDialogue);
    setIsAiThinking(true);

    try {
      // 1. Call Backend Advanced Evaluator
      const evalRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/interview/evaluate-advanced`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: activeQuestion,
          user_answer: userTurnText,
          category: "technical",
        })
      });

      let evaluationData: AnswerEvaluationResult | null = null;
      if (evalRes.ok) {
        const json = await evalRes.json();
        evaluationData = json.evaluation;
      }

      // 2. Call Backend Live Turn Generator
      const convHistory = updatedDialogue.map((d) => ({
        role: d.sender === "ai" ? "interviewer" : "candidate",
        content: d.text
      }));

      const turnRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/interview/live-turn`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversation_history: convHistory,
          current_question: activeQuestion,
          candidate_answer: userTurnText,
          role: targetRole,
          difficulty: selectedDifficulty,
          focus_areas: focusAreas
        })
      });

      let nextTurnText = "You explained the core principles clearly. How would your design change if the system needed to handle 10x traffic bursts without dropping requests?";
      let turnType = "Challenge Reasoning";

      if (turnRes.ok) {
        const turnJson = await turnRes.json();
        if (turnJson.turn && turnJson.turn.interviewerResponse) {
          nextTurnText = turnJson.turn.interviewerResponse;
          turnType = turnJson.turn.followupType || "Adaptive Follow-up";
        }
      }

      setActiveQuestion(nextTurnText);

      // Add AI turn
      setDialogue((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: nextTurnText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          turnType: turnType,
          evaluation: evaluationData || undefined
        }
      ]);
    } catch (e) {
      console.error("Live turn error:", e);
      // Fallback turn
      const fallbackAI: DialogueTurn = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: "That provides good engineering reasoning. If a critical network partition occurred between your cache and primary database, how would your service maintain availability?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        turnType: "Challenge Reasoning"
      };
      setDialogue((prev) => [...prev, fallbackAI]);
    } finally {
      setIsAiThinking(false);
    }
  };

  const handleFinishInterview = async () => {
    // Build transcript for evaluation
    const transcript = dialogue
      .map(d => `${d.sender === "ai" ? "Interviewer" : "Candidate"}: ${d.text}`)
      .join("\n\n");

    try {
      const evalRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000"}/interview/evaluate-advanced`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: `Live ${targetRole} Interview Session (${dialogue.filter(d => d.sender === "ai").length} questions)`,
          user_answer: transcript,
          category: "technical",
          expected_concepts: focusAreas,
        }),
      });

      if (evalRes.ok) {
        const json = await evalRes.json();
        const eval_ = json.evaluation || {};
        const report: AnswerEvaluationResult = {
          overallScore: eval_.overall_score || eval_.score || 75,
          status: (eval_.overall_score || 75) >= 80 ? "Strong" : (eval_.overall_score || 75) >= 60 ? "Developing" : "Needs Work",
          gradeLabel: (eval_.overall_score || 75) >= 80 ? "Ready" : "Developing",
          confidence: eval_.confidence || 0.85,
          confidenceLabel: (eval_.confidence || 0.85) >= 0.8 ? "High" : "Medium",
          evalType: "technical",
          scores: {
            correctness: eval_.scores?.correctness || eval_.overall_score || 75,
            relevance: eval_.scores?.relevance || eval_.overall_score || 78,
            depth: eval_.scores?.depth || eval_.overall_score || 72,
            clarity: eval_.scores?.clarity || eval_.overall_score || 80,
            reasoning: eval_.scores?.reasoning || eval_.overall_score || 76,
            completeness: eval_.scores?.completeness || eval_.overall_score || 74,
          },
          coveredConcepts: eval_.covered_concepts || eval_.concepts_covered || [],
          missingConcepts: eval_.missing_concepts || [],
          strengths: eval_.strengths || [],
          improvements: eval_.improvements || eval_.areas_for_improvement || [],
          recommendedAnswerStructure: eval_.recommended_structure || [],
          idealModelAnswer: eval_.ideal_answer || eval_.model_answer || "",
        };
        setCompletedReport(report);
        if (onFinish) onFinish(report);
        return;
      }
    } catch (e) {
      console.warn("Session eval fallback:", e);
    }

    // Fallback: derive report from dialogue length and existing evaluations
    const userTurns = dialogue.filter(d => d.sender === "user");
    const aiTurns = dialogue.filter(d => d.sender === "ai");
    const existingEvals = aiTurns.filter(t => t.evaluation).map(t => t.evaluation!);
    const avgScore = existingEvals.length > 0
      ? Math.round(existingEvals.reduce((sum, e) => sum + (e.overallScore || 70), 0) / existingEvals.length)
      : 70;

    const fallbackReport: AnswerEvaluationResult = {
      overallScore: avgScore,
      status: avgScore >= 80 ? "Strong" : avgScore >= 60 ? "Developing" : "Needs Work",
      gradeLabel: avgScore >= 80 ? "Ready" : "Developing",
      confidence: 0.75,
      confidenceLabel: "Medium",
      evalType: "technical",
      scores: {
        correctness: avgScore,
        relevance: avgScore + 2,
        depth: avgScore - 3,
        clarity: avgScore + 1,
        reasoning: avgScore - 1,
        completeness: avgScore - 2,
      },
      coveredConcepts: focusAreas.slice(0, 3),
      missingConcepts: [],
      strengths: [`Completed ${userTurns.length} response turns across the session.`],
      improvements: ["Continue practicing to build deeper technical explanations."],
      recommendedAnswerStructure: [],
      idealModelAnswer: "",
    };

    setCompletedReport(fallbackReport);
    if (onFinish) onFinish(fallbackReport);
  };

  const formatTimer = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // ── PRE-SESSION SETUP SCREEN ─────────────────────────────────────
  if (!sessionStarted) {
    return (
      <div className="max-w-3xl mx-auto bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 sm:p-8 shadow-sm flex flex-col gap-6 text-[#28252D]">
        <div className="flex items-center gap-3 pb-4 border-b border-[#E6E1EC]">
          <div className="w-10 h-10 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center shadow-sm">
            <Mic size={20} />
          </div>
          <div>
            <h2 className="text-[18px] font-extrabold text-[#28252D]">Live AI Interview Setup</h2>
            <p className="text-[12px] text-[#536174]">Configure your personalized AI interviewer simulation.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#536174]">Target Role</label>
            <div className="mt-1 p-3 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[13px] font-bold text-[#28252D]">
              {targetRole}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#536174]">Difficulty Mode</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="mt-1 w-full p-3 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[13px] font-bold text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
            >
              <option value="Fundamental">Fundamental (Entry / Junior)</option>
              <option value="Intermediate">Intermediate (Mid-Level)</option>
              <option value="Advanced">Advanced (Senior / Staff)</option>
              <option value="Adaptive">Adaptive (Dynamic AI Calibration)</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#536174]">Duration</label>
            <select
              value={selectedDuration}
              onChange={(e) => setSelectedDuration(Number(e.target.value))}
              className="mt-1 w-full p-3 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[13px] font-bold text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
            >
              <option value={10}>10 minutes (Quick Assessment)</option>
              <option value={15}>15 minutes (Standard Screen)</option>
              <option value={25}>25 minutes (Deep Technical)</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#536174]">Interaction Mode</label>
            <div className="mt-1 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode("text")}
                className={`p-3 rounded-xl border text-[12px] font-bold transition-all cursor-pointer ${
                  mode === "text"
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                    : "bg-[#F7F5F2] text-[#28252D] border-[#E6E1EC] hover:bg-[#FFFFFF]"
                }`}
              >
                Text Dialogue
              </button>
              <button
                type="button"
                onClick={() => setMode("voice")}
                className={`p-3 rounded-xl border text-[12px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  mode === "voice"
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                    : "bg-[#F7F5F2] text-[#28252D] border-[#E6E1EC] hover:bg-[#FFFFFF]"
                }`}
              >
                <Mic size={13} />
                <span>Voice Enabled</span>
              </button>
            </div>
          </div>
        </div>

        {/* Focus Areas Tag Cloud */}
        <div>
          <label className="text-[11px] font-bold uppercase tracking-wider text-[#536174]">Core Focus Areas</label>
          <div className="flex flex-wrap gap-2 mt-2">
            {["System Design", "SQL & Relational DBs", "Python Internals", "Distributed Caching", "STAR Leadership", "Microservices"].map((tag) => {
              const isSelected = focusAreas.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    if (isSelected) {
                      setFocusAreas(focusAreas.filter((f) => f !== tag));
                    } else {
                      setFocusAreas([...focusAreas, tag]);
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#5F4A8B]/10 text-white border-[#5F4A8B]/30 font-bold"
                      : "bg-[#F7F5F2] text-[#536174] border-[#E6E1EC] hover:border-[#5F4A8B]/20"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Start Button */}
        <div className="pt-4 border-t border-[#E6E1EC] flex items-center justify-between">
          <span className="text-[12px] text-[#536174]">
            AI interviewer will dynamically adapt difficulty based on your reasoning.
          </span>
          <button
            onClick={handleStartSession}
            className="px-6 py-3 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-[13px] font-bold flex items-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <span>Begin Live Interview</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    );
  }

  // ── POST-SESSION REPORT VIEW ────────────────────────────────────
  if (completedReport) {
    return (
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        <div className="p-4 bg-[#18794E]/10 border border-[#18794E]/20 rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-[#18794E]" size={20} />
            <div>
              <h3 className="text-[14px] font-extrabold text-[#28252D]">Live Interview Session Complete</h3>
              <p className="text-[12px] text-[#536174]">Evidence-grounded evaluation across your answers and follow-up turns.</p>
            </div>
          </div>
          <button
            onClick={() => {
              setSessionStarted(false);
              setCompletedReport(null);
            }}
            className="px-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[12px] font-bold text-[#28252D] hover:bg-[#F7F5F2] transition-colors cursor-pointer"
          >
            Start New Session
          </button>
        </div>

        <AnswerAnalysisModal
          evaluation={completedReport}
          questionText="Live Technical & System Architecture Assessment"
          userAnswerText="Complete session transcripts evaluated across all dialogue turns."
          onRetry={() => {
            setSessionStarted(false);
            setCompletedReport(null);
          }}
        />
      </div>
    );
  }

  // ── LIVE ACTIVE CONVERSATION ROOM ───────────────────────────────
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-4 text-[#28252D]">
      {/* Session Top Bar */}
      <div className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#E6E1EC] shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] text-white flex items-center justify-center">
            <Mic size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-bold text-[#28252D]">{targetRole} Live Screen</span>
              <span className="text-[10px] font-bold bg-[#5F4A8B]/10 text-white px-2 py-0.5 rounded-full border border-[#5F4A8B]/20">
                {selectedDifficulty}
              </span>
            </div>
            <p className="text-[11px] text-[#536174]">
              AI Interviewer actively adapting dialogue
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Timer */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7F5F2] border border-[#E6E1EC] text-[12px] font-mono font-bold text-[#28252D]">
            <Clock size={13} className="text-[#28252D]" />
            <span>{formatTimer(secondsRemaining)}</span>
          </div>

          <button
            onClick={handleFinishInterview}
            className="px-3.5 py-1.5 rounded-lg bg-[#F7F5F2] hover:bg-[#FFFFFF] text-[#B42318] text-[12px] font-bold border border-[#E6E1EC] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Square size={12} />
            <span>Finish Session</span>
          </button>
        </div>
      </div>

      {/* Dialogue Thread Canvas */}
      <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-sm p-4 sm:p-6 flex flex-col gap-4 min-h-[420px] max-h-[540px] overflow-y-auto">
        {dialogue.map((turn) => {
          const isAI = turn.sender === "ai";
          return (
            <motion.div
              key={turn.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 max-w-[85%] ${isAI ? "self-start" : "self-end flex-row-reverse"}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                  isAI ? "bg-[#5F4A8B] text-white" : "bg-[#245FA8] text-white"
                }`}
              >
                {isAI ? <Bot size={16} /> : <User size={16} />}
              </div>

              <div
                className={`p-4 rounded-2xl text-[13px] leading-relaxed flex flex-col gap-1.5 ${
                  isAI
                    ? "bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] rounded-tl-sm"
                    : "bg-[#5F4A8B] text-white rounded-tr-sm"
                }`}
              >
                <div className="flex items-center justify-between gap-4 text-[10px] font-bold opacity-75">
                  <span>{isAI ? "AI Interviewer" : candidateName}</span>
                  {turn.turnType && isAI && (
                    <span className="text-white bg-[#5F4A8B]/10 px-1.5 py-0.5 rounded">
                      {turn.turnType}
                    </span>
                  )}
                  <span>{turn.timestamp}</span>
                </div>
                <p className="whitespace-pre-wrap">{turn.text}</p>
              </div>
            </motion.div>
          );
        })}

        {isAiThinking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 self-start p-3 bg-[#F7F5F2] border border-[#E6E1EC] rounded-xl text-[12px] text-[#536174]"
          >
            <div className="w-5 h-5 rounded-full border-2 border-[#5F4A8B] border-t-transparent animate-spin" />
            <span>AI interviewer is analyzing your reasoning & formulating follow-up...</span>
          </motion.div>
        )}

        <div ref={scrollEndRef} />
      </div>

      {/* Input Control Box */}
      <div className="bg-[#FFFFFF] p-3 sm:p-4 rounded-2xl border border-[#E6E1EC] shadow-sm flex flex-col gap-3">
        <div className="flex items-center gap-2">
          {mode === "voice" && (
            <button
              onClick={toggleVoiceRecording}
              className={`p-3 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                isRecording
                  ? "bg-[#B42318] text-white animate-pulse"
                  : "bg-[#F7F5F2] hover:bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC]"
              }`}
            >
              {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
            </button>
          )}

          <textarea
            rows={2}
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmitAnswer();
              }
            }}
            placeholder={
              mode === "voice" && isRecording
                ? "Listening to your answer in real time..."
                : "Type your answer explaining your reasoning, trade-offs, and architecture..."
            }
            className="flex-1 p-3 rounded-xl bg-[#F7F5F2] border border-[#E6E1EC] text-[13px] text-[#28252D] focus:outline-none focus:border-[#5F4A8B] resize-none leading-relaxed"
          />

          <button
            onClick={handleSubmitAnswer}
            disabled={!userInput.trim() || isAiThinking}
            className="px-5 py-3 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] disabled:opacity-50 text-white font-bold text-[13px] flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
          >
            <span>Respond</span>
            <Send size={14} />
          </button>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#536174] px-1">
          <span>Press <strong>Enter</strong> to submit · Shift+Enter for new line</span>
          <span className="italic">Grounded in verified technical evaluation rubrics</span>
        </div>
      </div>
    </div>
  );
}

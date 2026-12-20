"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
  Play,
  Pause,
  SkipForward,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Lightbulb,
  Clock,
  Send,
  RotateCcw,
  Award,
  ExternalLink,
  MessageSquarePlus,
  Layers,
  ShieldCheck,
  X,
  Loader2,
} from "lucide-react";
import type { InterviewQuestion } from "@/src/modules/interview/types";
import {
  evaluateSimulatedAnswer,
  speakInterviewerPrompt,
  stopInterviewerSpeech,
  type SimulatorEvaluationResult,
} from "@/src/modules/interview/services/onlineQuestionService";

export type SimulatorChannel = "voice" | "video" | "text";

export interface SimulatedRoundRecord {
  questionId: string;
  question: string;
  category: string;
  userAnswer: string;
  evaluation: SimulatorEvaluationResult;
  followUpAnswered?: boolean;
}

interface LiveInterviewSimulatorProps {
  questions: InterviewQuestion[];
  role: string;
  companyStyle: string;
  difficulty: string;
  initialChannel?: SimulatorChannel;
  autoSpeak?: boolean;
  onClose?: () => void;
  onSessionComplete?: (summary: {
    overallScore: number;
    rounds: SimulatedRoundRecord[];
    role: string;
    companyStyle: string;
  }) => void;
}

export function LiveInterviewSimulator({
  questions,
  role,
  companyStyle,
  difficulty,
  initialChannel = "voice",
  autoSpeak = false,
  onClose,
  onSessionComplete,
}: LiveInterviewSimulatorProps) {
  const activeQuestions = questions.slice(0, 5);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [channel, setChannel] = useState<SimulatorChannel>(initialChannel);

  // Interviewer Voice TTS
  const [voiceEnabled, setVoiceEnabled] = useState(autoSpeak);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Follow-up Probe mode
  const [isFollowUpMode, setIsFollowUpMode] = useState(false);
  const [activeFollowUpPrompt, setActiveFollowUpPrompt] = useState<string | null>(null);

  // Hints & Answer UI
  const [showHints, setShowHints] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [currentEval, setCurrentEval] = useState<SimulatorEvaluationResult | null>(null);
  const [completedRounds, setCompletedRounds] = useState<SimulatedRoundRecord[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  // Timers
  const [roundElapsedSec, setRoundElapsedSec] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Camera & Speech Recognition
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [mediaNotice, setMediaNotice] = useState<string | null>(null);
  const [isRecordingMic, setIsRecordingMic] = useState(false);
  const recognitionRef = useRef<any>(null);

  const currentQuestion = activeQuestions[currentIdx];
  const promptText =
    isFollowUpMode && activeFollowUpPrompt
      ? activeFollowUpPrompt
      : currentQuestion?.questionPrompt || currentQuestion?.title || "";

  // Round timer
  useEffect(() => {
    if (isFinished || currentEval || isPaused) return;
    const timer = setInterval(() => {
      setRoundElapsedSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished, currentEval, isPaused]);

  // Speak prompt automatically when question changes & TTS is active
  useEffect(() => {
    if (!voiceEnabled || !promptText || isFinished || currentEval) return;
    setIsSpeaking(true);
    const ok = speakInterviewerPrompt(promptText, () => setIsSpeaking(false));
    if (!ok) setIsSpeaking(false);
    return () => stopInterviewerSpeech();
  }, [voiceEnabled, promptText, currentIdx, isFinished, currentEval]);

  // Attach webcam stream to <video>
  useEffect(() => {
    if (videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream, channel]);

  // Cleanup media & TTS on unmount
  useEffect(() => {
    return () => {
      stopInterviewerSpeech();
      if (cameraStream) {
        cameraStream.getTracks().forEach((t) => t.stop());
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, [cameraStream]);

  const toggleCamera = async () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      setCameraStream(null);
      setChannel("voice");
      return;
    }
    try {
      setMediaNotice(null);
      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        setMediaNotice("Webcam unavailable in this browser context. Using Voice/Written mode.");
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 480 }, height: { ideal: 360 }, facingMode: "user" },
        audio: false,
      });
      setCameraStream(stream);
      setChannel("video");
    } catch {
      setMediaNotice("Camera permission declined or no webcam detected. Continuing in Audio/Text studio.");
    }
  };

  const toggleMicDictation = () => {
    if (isRecordingMic) {
      try {
        recognitionRef.current?.stop();
      } catch {}
      setIsRecordingMic(false);
      return;
    }

    if (typeof window === "undefined") return;
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setMediaNotice("Live speech-to-text requires Chrome/Edge Web Speech API. Type directly below.");
      return;
    }

    try {
      setMediaNotice(null);
      const rec = new SpeechRec();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = "en-US";
      const baseText = userAnswer.trim();

      rec.onresult = (event: any) => {
        let spoken = "";
        for (let i = 0; i < event.results.length; i++) {
          spoken += event.results[i][0].transcript + " ";
        }
        const cleaned = spoken.trim();
        if (cleaned) {
          setUserAnswer(baseText ? `${baseText} ${cleaned}` : cleaned);
        }
      };

      rec.onerror = () => {
        setIsRecordingMic(false);
        setMediaNotice("Microphone capture interrupted. Check browser audio permissions.");
      };
      rec.onend = () => setIsRecordingMic(false);

      recognitionRef.current = rec;
      rec.start();
      setIsRecordingMic(true);
    } catch {
      setMediaNotice("Unable to start voice recognition right now.");
    }
  };

  const handleToggleVoiceReadout = () => {
    if (voiceEnabled) {
      stopInterviewerSpeech();
      setIsSpeaking(false);
      setVoiceEnabled(false);
    } else {
      setVoiceEnabled(true);
      if (promptText) {
        setIsSpeaking(true);
        const ok = speakInterviewerPrompt(promptText, () => setIsSpeaking(false));
        if (!ok) setIsSpeaking(false);
      }
    }
  };

  const insertFramework = (kind: "star" | "system" | "complexity") => {
    const blocks: Record<typeof kind, string> = {
      star: "[Situation]: Team context & system stakes...\n[Task]: My specific ownership...\n[Action]: Key technical steps & trade-offs...\n[Result]: Quantifiable impact (e.g., -42% p99 latency)...",
      system:
        "[Requirements & Scale]: QPS, SLA, data volume...\n[High-Level Architecture]: Gateway -> Queue -> Workers -> Store...\n[Trade-offs & Failure Modes]: Partitioning, caching eviction, retries...",
      complexity:
        "[Baseline Approach]: Brute force complexity & bottleneck...\n[Optimal Strategy]: Data structure / algorithm upgrade...\n[Complexity]: Time O(...) | Space O(...) | Edge cases handled...",
    };
    const snippet = blocks[kind];
    setUserAnswer((prev) => (prev.trim() ? `${prev.trim()}\n\n${snippet}` : snippet));
  };

  const handleEvaluate = async () => {
    if (!userAnswer.trim() || !currentQuestion || isEvaluating) return;
    if (isRecordingMic) {
      try {
        recognitionRef.current?.stop();
      } catch {}
      setIsRecordingMic(false);
    }
    stopInterviewerSpeech();
    setIsSpeaking(false);
    setIsEvaluating(true);

    try {
      const evaluation = await evaluateSimulatedAnswer({
        question: promptText,
        userAnswer: userAnswer.trim(),
        category: currentQuestion.category,
        role,
        company: companyStyle,
        expectedConcepts: currentQuestion.expectedSkills,
        idealAnswer: currentQuestion.approach,
        durationSeconds: roundElapsedSec,
      });

      setCurrentEval(evaluation);
      const record: SimulatedRoundRecord = {
        questionId: currentQuestion.id,
        question: promptText,
        category: currentQuestion.category,
        userAnswer: userAnswer.trim(),
        evaluation,
        followUpAnswered: isFollowUpMode,
      };
      setCompletedRounds((prev) => [...prev, record]);
    } catch {
      setMediaNotice("Evaluation service had a transient issue. Try submitting again.");
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleTriggerFollowUp = () => {
    if (!currentEval?.followUpQuestion) return;
    setActiveFollowUpPrompt(currentEval.followUpQuestion);
    setIsFollowUpMode(true);
    setCurrentEval(null);
    setUserAnswer("");
    setRoundElapsedSec(0);
    setShowHints(false);
  };

  const handleAdvanceRound = () => {
    if (currentIdx < activeQuestions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setCurrentEval(null);
      setUserAnswer("");
      setRoundElapsedSec(0);
      setShowHints(false);
      setIsFollowUpMode(false);
      setActiveFollowUpPrompt(null);
    } else {
      finishSimulation();
    }
  };

  const finishSimulation = (roundsOverride?: SimulatedRoundRecord[]) => {
    stopInterviewerSpeech();
    const allRounds = roundsOverride || completedRounds;
    const avgScore =
      allRounds.length > 0
        ? Math.round(allRounds.reduce((acc, r) => acc + r.evaluation.overallScore, 0) / allRounds.length)
        : 0;
    setIsFinished(true);
    if (onSessionComplete && allRounds.length > 0) {
      onSessionComplete({
        overallScore: avgScore,
        rounds: allRounds,
        role,
        companyStyle,
      });
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const wordCount = userAnswer.trim() ? userAnswer.trim().split(/\s+/).length : 0;

  if (!currentQuestion && !isFinished) {
    return null;
  }

  // Final Simulation Debrief View
  if (isFinished) {
    const avgOverall =
      completedRounds.length > 0
        ? Math.round(
            completedRounds.reduce((sum, r) => sum + r.evaluation.overallScore, 0) / completedRounds.length
          )
        : 0;

    return (
      <div className="rounded-[28px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-md p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6E1EC] pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5F4A8B] to-[#000000] text-white flex items-center justify-center shadow-sm">
              <Award size={24} />
            </div>
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                Simulation Complete · {companyStyle}
              </span>
              <h3 className="text-xl font-extrabold text-[#28252D] m-0">
                {role} Interview Debrief
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] text-center">
              <div className="text-[10px] font-mono uppercase text-[#575163]">Final Score</div>
              <div className="text-2xl font-black text-[#5F4A8B]">
                {avgOverall > 0 ? `${avgOverall}%` : "Skipped"}
              </div>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#2A2563] transition cursor-pointer"
              >
                Back to Hub
              </button>
            )}
          </div>
        </div>

        {completedRounds.length === 0 ? (
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] text-center text-sm text-[#575163]">
            No rounds were submitted in this simulation. Launch a new drill to generate a rubric report.
          </div>
        ) : (
          <div className="space-y-4">
            {completedRounds.map((r, i) => (
              <div
                key={`${r.questionId}-${i}`}
                className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B]">
                      Turn {i + 1} · {r.category}
                    </span>
                    {r.followUpAnswered && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#FEF8D4] text-[#5F4A8B] border border-[#E6E1EC]/35">
                        Follow-up Probe
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-xs font-mono font-extrabold px-3 py-1 rounded-full ${
                      r.evaluation.overallScore >= 80
                        ? "bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]"
                        : "bg-[#FEF8D4] text-[#5F4A8B] border border-[#E6E1EC]/35"
                    }`}
                  >
                    {r.evaluation.overallScore}% · {r.evaluation.status}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#28252D] m-0">{r.question}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#FFFFFF] border border-emerald-200/70">
                    <div className="font-bold text-[#287A55] mb-1">Key Strengths</div>
                    <ul className="m-0 pl-4 space-y-1 text-[#575163]">
                      {r.evaluation.strengths.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FFFFFF] border border-amber-200/70">
                    <div className="font-bold text-[#5F4A8B] mb-1">Targeted Upgrades</div>
                    <ul className="m-0 pl-4 space-y-1 text-[#575163]">
                      {r.evaluation.improvements.map((imp, idx) => (
                        <li key={idx}>{imp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              setCurrentIdx(0);
              setCompletedRounds([]);
              setCurrentEval(null);
              setUserAnswer("");
              setRoundElapsedSec(0);
              setIsFinished(false);
              setIsFollowUpMode(false);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition cursor-pointer"
          >
            <RotateCcw size={14} />
            <span>Restart Simulation</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="live-simulator-cockpit"
      className="scroll-mt-24 rounded-[28px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-lg overflow-hidden"
    >
      {/* Studio Top Bar */}
      <div className="bg-[#5F4A8B] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#5F4A8B] to-[#8F6FFF] text-white font-bold shadow-inner">
            <Sparkles size={18} />
            {isSpeaking && (
              <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#000000] animate-pulse" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold tracking-tight">
                AI Lead Interviewer · {companyStyle}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-[#D8CEFF]">
                Round {currentIdx + 1} / {activeQuestions.length}
              </span>
            </div>
            <div className="text-[11px] text-[#C8C3E8]">
              Evaluating {role} · {difficulty} Calibration
            </div>
          </div>
        </div>

        {/* Cockpit Controls */}
        <div className="flex items-center flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-mono font-bold transition cursor-pointer"
            title={isPaused ? "Resume timer" : "Pause timer"}
          >
            {isPaused ? <Play size={13} /> : <Pause size={13} />}
            <Clock size={12} className="text-[#B8ACFF]" />
            <span>{formatTimer(roundElapsedSec)}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleVoiceReadout}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              voiceEnabled
                ? "bg-[#5F4A8B] text-white"
                : "bg-white/10 text-white/80 hover:bg-white/15"
            }`}
            title="Toggle AI Interviewer voice readout"
          >
            {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span className="hidden sm:inline">{voiceEnabled ? "Voice On" : "Voice Readout"}</span>
          </button>

          <button
            type="button"
            onClick={toggleCamera}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              cameraStream
                ? "bg-emerald-500 text-white"
                : "bg-white/10 text-white/80 hover:bg-white/15"
            }`}
            title="Toggle self-view webcam"
          >
            {cameraStream ? <Video size={14} /> : <VideoOff size={14} />}
            <span className="hidden sm:inline">{cameraStream ? "Cam On" : "Webcam"}</span>
          </button>

          {onClose && (
            <button
              type="button"
              onClick={() => finishSimulation()}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-xs font-bold transition cursor-pointer"
            >
              <X size={14} />
              <span>End</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Split Cockpit */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E1EC]">
        {/* Left: Question & Rubric Context */}
        <div className="lg:col-span-5 p-6 bg-[#FFFFFF]/60 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-[#E8DFF0] text-[#5F4A8B]">
                {currentQuestion.category}
              </span>
              <span
                className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg ${
                  currentQuestion.difficulty === "Easy"
                    ? "bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]"
                    : currentQuestion.difficulty === "Medium"
                    ? "bg-[#FEF8D4] text-[#5F4A8B] border border-[#E6E1EC]/35"
                    : "bg-[#FDF0F0] text-[#B74747] border border-[#F2D2D2]/50"
                }`}
              >
                {currentQuestion.difficulty}
              </span>
              {isFollowUpMode && (
                <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-[#5F4A8B] text-white">
                  Adaptive Follow-Up Probe
                </span>
              )}
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#28252D] leading-snug m-0">
                {promptText}
              </h3>
              <p className="text-xs text-[#575163] mt-2 leading-relaxed m-0">
                {currentQuestion.whyAsked}
              </p>
            </div>

            {/* Online Provenance Badge */}
            {currentQuestion.sourceName && (
              <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] text-[#575163]">
                <span className="truncate font-mono">
                  Source: <strong className="text-[#28252D]">{currentQuestion.sourceName}</strong>
                </span>
                {currentQuestion.sourceUrl && (
                  <a
                    href={currentQuestion.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#5F4A8B] font-bold hover:underline shrink-0"
                  >
                    <span>Ref</span>
                    <ExternalLink size={11} />
                  </a>
                )}
              </div>
            )}

            {/* Expected Rubric Concepts */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#575163]">
                Key Concepts Interviewer Listens For
              </div>
              <div className="flex flex-wrap gap-1.5">
                {currentQuestion.expectedSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Expandable Hints */}
            <div>
              <button
                type="button"
                onClick={() => setShowHints((h) => !h)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5F4A8B] hover:underline cursor-pointer"
              >
                <Lightbulb size={14} />
                <span>{showHints ? "Hide Interviewer Hints" : "Need a Hint? Reveal Structuring Cues"}</span>
              </button>
              {showHints && (
                <div className="mt-2 p-3.5 rounded-xl bg-amber-50/70 border border-[#E6E1EC]/35 space-y-1.5 text-xs text-amber-950">
                  {currentQuestion.hints.map((h, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="font-mono font-bold text-[#5F4A8B]">{i + 1}.</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Optional Self-View Webcam */}
          {cameraStream && (
            <div className="relative rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#E6E1EC] aspect-video">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]"
              />
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Candidate Camera Live
              </span>
            </div>
          )}
        </div>

        {/* Right: Answer Input Studio OR Instant Rubric Evaluation */}
        <div className="lg:col-span-7 p-6 space-y-5 flex flex-col justify-between bg-[#FFFFFF]">
          {mediaNotice && (
            <div className="px-3.5 py-2.5 rounded-xl bg-[#FEF8D4] border border-[#E6E1EC]/35 text-xs text-[#5F4A8B] flex items-center justify-between gap-2">
              <span>{mediaNotice}</span>
              <button
                type="button"
                onClick={() => setMediaNotice(null)}
                className="text-[#5F4A8B] hover:text-[#5F4A8B] cursor-pointer"
              >
                <X size={13} />
              </button>
            </div>
          )}

          {currentEval ? (
            /* Evaluated Turn Feedback */
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E6E1EC]">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                    Instant AI Rubric Feedback
                  </span>
                  <h4 className="text-lg font-extrabold text-[#28252D] m-0">
                    Turn Assessment · {currentEval.status}
                  </h4>
                </div>
                <div className="flex items-center gap-3">
                  {currentEval.estimatedWpm && (
                    <div className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] font-mono text-[#575163]">
                      Pace: <strong className="text-[#28252D]">{currentEval.estimatedWpm} WPM</strong>
                    </div>
                  )}
                  <div className="px-4 py-2 rounded-2xl bg-gradient-to-br from-[#5F4A8B] to-[#000000] text-white text-center shadow-xs">
                    <span className="text-lg font-black">{currentEval.overallScore}%</span>
                  </div>
                </div>
              </div>

              {/* 4 Subscores */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { label: "Correctness", val: currentEval.scores.correctness },
                  { label: "Depth", val: currentEval.scores.depth },
                  { label: "Relevance", val: currentEval.scores.relevance },
                  { label: "Clarity", val: currentEval.scores.clarity },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC]"
                  >
                    <div className="text-[10px] font-mono uppercase text-[#575163]">
                      {metric.label}
                    </div>
                    <div className="text-base font-extrabold text-[#28252D] mt-0.5">
                      {metric.val}%
                    </div>
                    <div className="h-1.5 rounded-full bg-[#E8DFF0] mt-1.5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#5F4A8B]"
                        style={{ width: `${Math.min(100, metric.val)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Concepts Covered vs Missing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-[#CBE3D6] space-y-2">
                  <div className="font-bold text-[#287A55] flex items-center gap-1.5">
                    <CheckCircle2 size={14} />
                    <span>Covered Concepts</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {currentEval.coveredConcepts.map((c, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#CBE3D6] text-[#287A55] font-semibold"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-[#E6E1EC]/35 space-y-2">
                  <div className="font-bold text-[#5F4A8B] flex items-center gap-1.5">
                    <AlertTriangle size={14} />
                    <span>Missing / Next to Add</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {currentEval.missingConcepts.length > 0 ? (
                      currentEval.missingConcepts.map((c, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E6E1EC]/35 text-[#5F4A8B] font-semibold"
                        >
                          {c}
                        </span>
                      ))
                    ) : (
                      <span className="text-[#287A55] font-semibold">
                        All target concepts covered!
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Strengths & Model Structure */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5">
                  <div className="font-bold text-[#28252D]">Strengths & Upgrades</div>
                  <ul className="m-0 pl-4 space-y-1 text-[#575163]">
                    {currentEval.strengths.slice(0, 2).map((s, i) => (
                      <li key={`s-${i}`}>{s}</li>
                    ))}
                    {currentEval.improvements.slice(0, 2).map((imp, i) => (
                      <li key={`i-${i}`} className="text-[#5F4A8B]">
                        {imp}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5">
                  <div className="font-bold text-[#28252D] flex items-center gap-1.5">
                    <Layers size={13} className="text-[#5F4A8B]" />
                    <span>Model Answer Framework</span>
                  </div>
                  <ul className="m-0 pl-4 space-y-1 text-[#575163]">
                    {currentEval.modelStructure.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Adaptive Follow-up Prompt Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#E8DFF0] to-[#FFFFFF] border border-[#D8CEFF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5F4A8B]">
                    Interviewer Adaptive Follow-Up Probe
                  </div>
                  <p className="text-xs font-bold text-[#28252D] m-0">
                    {currentEval.followUpQuestion}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleTriggerFollowUp}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-[#5F4A8B]/30 text-[#5F4A8B] text-xs font-bold hover:bg-[#392A59] hover:text-white transition cursor-pointer"
                >
                  <MessageSquarePlus size={14} />
                  <span>Answer Follow-Up</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[11px] font-mono text-[#575163] flex items-center gap-1">
                  <ShieldCheck size={13} className="text-[#5F4A8B]" />
                  <span>Scored via {currentEval.evaluatedBy}</span>
                </span>
                <button
                  type="button"
                  onClick={handleAdvanceRound}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5F4A8B] text-white text-xs font-bold hover:bg-[#49376F] transition shadow-sm cursor-pointer"
                >
                  <span>
                    {currentIdx < activeQuestions.length - 1
                      ? "Next Interview Round"
                      : "View Complete Debrief"}
                  </span>
                  <SkipForward size={14} />
                </button>
              </div>
            </div>
          ) : (
            /* Live Candidate Response Studio */
            <div className="space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-[#28252D]">Your Simulated Answer</span>
                    <button
                      type="button"
                      onClick={() => insertFramework("star")}
                      className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] hover:bg-[#E8DFF0] transition cursor-pointer"
                    >
                      + STAR
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFramework("system")}
                      className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] hover:bg-[#E8DFF0] transition cursor-pointer"
                    >
                      + Architecture
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFramework("complexity")}
                      className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] hover:bg-[#E8DFF0] transition cursor-pointer"
                    >
                      + Complexity
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={toggleMicDictation}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      isRecordingMic
                        ? "bg-rose-600 text-white animate-pulse"
                        : "bg-[#E8DFF0] text-[#5F4A8B] hover:bg-[#E4DCFF]"
                    }`}
                  >
                    {isRecordingMic ? <MicOff size={14} /> : <Mic size={14} />}
                    <span>{isRecordingMic ? "Listening... Stop" : "Speak Answer"}</span>
                  </button>
                </div>

                <textarea
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  rows={8}
                  placeholder="Speak via microphone or type your structured response here. Mention concrete trade-offs, scalability constraints, or STAR metrics for top rubric scores..."
                  className="w-full rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF]/60 p-4 text-sm text-[#28252D] placeholder:text-[#28252D]/60 focus:outline-none focus:ring-2 focus:ring-[#5F4A8B]/30 focus:border-[#5F4A8B] resize-y leading-relaxed"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="text-[11px] font-mono text-[#575163]">
                  <span>{wordCount} words</span>
                  {wordCount > 0 && roundElapsedSec > 5 && (
                    <span> · ~{Math.round((wordCount / roundElapsedSec) * 60)} WPM</span>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleAdvanceRound}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-[#575163] text-xs font-bold hover:text-[#28252D] hover:bg-[#F7F5F2] transition cursor-pointer"
                  >
                    <span>Skip Question</span>
                    <SkipForward size={13} />
                  </button>

                  <button
                    type="button"
                    disabled={!userAnswer.trim() || isEvaluating}
                    onClick={handleEvaluate}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5F4A8B] to-[#000000] text-white text-xs font-bold hover:opacity-95 disabled:opacity-50 transition shadow-sm cursor-pointer"
                  >
                    {isEvaluating ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Evaluating Rubric...</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Submit & Get Score</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
